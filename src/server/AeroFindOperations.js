var AeroFindOperations = Class.create();
AeroFindOperations.prototype = {
    read: function (params) {
        var view = this._param(params, 'view');
        var body;
        switch (view) {
            case 'overview': body = this._overview(); break;
            case 'found': body = this._inventory(params); break;
            case 'claims': body = this._claims(params); break;
            case 'facets': body = this._facets(); break;
            case 'matches': body = this._matches(params); break;
            case 'detail':
                var id = this._param(params, 'id');
                var match = this._record('match_record');
                if (!/^[a-f0-9]{32}$/.test(id) || !match.get(id)) {
                    return { status: 404, body: { message: 'Match not found.' } };
                }
                body = this._match(match);
                if (body.item) { body.item.photo = this._photos('found_item', [body.item])[body.item.id] || ''; }
                if (body.claim) { body.claim.photo = this._photos('lost_claim', [body.claim])[body.claim.id] || ''; }
                break;
            case 'search': body = this._search(this._param(params, 'q')); break;
            default: return { status: 400, body: { message: 'Select a workspace view.' } };
        }
        return { status: 200, body: body };
    },

    _overview: function () {
        var service = this;
        var cutoff = new GlideDateTime();
        cutoff.addDaysUTC(-30);
        var custody = this._custody.bind(this);
        var recentClaim = function (record) {
            record.addQuery('claim_status', '!=', 'cancelled');
            record.addQuery('sys_created_on', '>=', cutoff.getValue());
        };
        var allRecent = this._count('lost_claim', recentClaim);
        var recovered = this._count('lost_claim', function (record) {
            recentClaim(record);
            record.addQuery('claim_status', 'completed');
        });
        var recent = [];
        [
            ['found_item', 'Found item', 'item_name'],
            ['lost_claim', 'Lost claim', 'item_name'],
            ['release_request', 'Release request', 'found_item'],
            ['shift_handover', 'Shift handover', 'incoming_staff']
        ].forEach(function (source) {
            var record = service._record(source[0]);
            if (source[0] === 'shift_handover') { service._myHandovers(record); }
            record.orderByDesc('sys_updated_on');
            record.setLimit(6);
            record.query();
            while (record.next()) {
                recent.push({
                    table: source[0], type: source[1], id: record.getUniqueValue(),
                    title: service._value(record, source[2], true), number: service._value(record, 'number'),
                    time: service._value(record, 'sys_updated_on', true),
                    sortTime: service._value(record, 'sys_updated_on')
                });
            }
        });
        recent.sort(function (a, b) { return b.sortTime.localeCompare(a.sortTime); });

        var aged = function (record) {
            var date = new GlideDateTime();
            date.addDaysUTC(-60);
            custody(record);
            record.addNotNullQuery('date_time_found');
            record.addQuery('date_time_found', '<=', date.getValue());
        };
        return {
            user: { name: gs.getUserDisplayName(), role: gs.hasRole('x_2317378_aerofind.admin') ? 'Administrator' :
                gs.hasRole('x_2317378_aerofind.supervisor') ? 'Supervisor' : 'Desk staff',
                admin: gs.hasRole('x_2317378_aerofind.admin') },
            metrics: {
                found: this._count('found_item'),
                custody: this._count('found_item', custody),
                activeClaims: this._count('lost_claim', function (r) { r.addQuery('claim_status', 'NOT IN', 'completed,cancelled'); }),
                approvals: this._count('release_request', function (r) { r.addQuery('release_status', 'awaiting_approval'); }),
                returned: this._count('found_item', function (r) { r.addQuery('item_status', 'released'); }),
                handovers: this._count('shift_handover', function (r) {
                    service._myHandovers(r);
                    r.addQuery('handover_status', 'pending');
                }),
                verification: this._count('lost_claim', function (r) { r.addQuery('claim_status', 'under_verification'); }),
                aging: this._count('found_item', aged),
                recentClaimCount: allRecent,
                recovered: recovered
            },
            categories: this._group('found_item', 'category', custody),
            pipeline: this._group('lost_claim', 'claim_status', function (r) {
                r.addQuery('claim_status', 'NOT IN', 'completed,cancelled');
            }),
            locations: this._group('found_item', 'found_location', custody).sort(function (a, b) {
                return b.count - a.count;
            }).slice(0, 6),
            activity: recent.slice(0, 7),
            matches: this._matches({ status: 'pending' }, 4)
        };
    },

    _inventory: function (params) {
        var service = this;
        var q = this._param(params, 'q');
        var terminal = this._param(params, 'terminal');
        var category = this._param(params, 'category');
        var status = this._param(params, 'status');
        var date = this._param(params, 'date');
        var sort = this._param(params, 'sort');
        var field = sort === 'name' ? 'item_name' : 'date_time_found';
        var filter = function (record) {
            service._contains(record, ['item_name', 'number', 'brand', 'found_location', 'storage_location', 'terminal', 'gate_number'], q);
            if (category) { record.addQuery('category', category); }
            if (terminal) {
                if (terminal === '__empty') { record.addNullQuery('terminal'); }
                else { record.addQuery('terminal', terminal); }
            }
            if (status === 'custody') { service._custody(record); }
            else if (status) { record.addQuery('item_status', status); }
            if (['7', '30', '60+'].indexOf(date) !== -1) {
                var cutoff = new GlideDateTime();
                cutoff.addDaysUTC(-parseInt(date, 10));
                if (date === '60+') { record.addNotNullQuery('date_time_found'); }
                record.addQuery('date_time_found', date === '60+' ? '<=' : '>=', cutoff.getValue());
            }
        };

        var page = this._page('found_item', params, filter, field, sort !== 'oldest' && field !== 'item_name',
            function (record) { return service._item(record, false); }, 10);
        if (this._param(params, 'export') !== '1') {
            var photos = this._photos('found_item', page.rows);
            page.rows.forEach(function (item) { item.photo = photos[item.id] || ''; });
        }
        return page;
    },

    _facets: function () {
        return {
            categories: this._group('found_item', 'category'),
            terminals: this._group('found_item', 'terminal'),
            statuses: this._group('found_item', 'item_status')
        };
    },

    _claims: function (params) {
        var service = this;
        var q = this._param(params, 'q');
        var status = this._param(params, 'status');
        var sort = this._param(params, 'sort');
        var page = this._page('lost_claim', params, function (record) {
            service._contains(record, ['number', 'item_name', 'passenger_name', 'flight_number', 'terminal'], q);
            if (status === 'open') { record.addQuery('claim_status', 'NOT IN', 'completed,cancelled'); }
            else if (status) { record.addQuery('claim_status', status); }
        }, sort === 'updated' ? 'sys_updated_on' : 'date_time_lost', sort !== 'oldest',
        function (record) {
            return {
                id: record.getUniqueValue(),
                number: service._value(record, 'number'),
                name: service._value(record, 'item_name'),
                passenger: service._value(record, 'passenger_name'),
                category: service._value(record, 'category', true),
                location: service._value(record, 'lost_location', true),
                terminal: service._value(record, 'terminal'),
                gate: service._value(record, 'gate_number'),
                flight: service._value(record, 'flight_number'),
                date: service._value(record, 'date_time_lost', true),
                status: service._value(record, 'claim_status', true),
                statusKey: service._value(record, 'claim_status')
            };
        }, 10);
        page.statuses = this._group('lost_claim', 'claim_status');
        return page;
    },

    _matches: function (params, limit) {
        var service = this;
        var q = this._param(params, 'q');
        var status = this._param(params, 'status');
        var score = this._param(params, 'score');
        var sort = this._param(params, 'sort');
        var statusFilter = function (record) {
            if (status) { record.addQuery('review_status', status); }
        };
        var result = this._page('match_record', params, function (record) {
            service._contains(record, ['number', 'found_item.item_name', 'lost_claim.item_name', 'lost_claim.passenger_name', 'lost_claim.number', 'found_item.number'], q);
            statusFilter(record);
            service._score(record, score);
        }, sort === 'newest' ? 'sys_created_on' : 'similarity_score', sort !== 'lowest',
        function (record) { return service._match(record); }, limit || 8);
        var photos = this._photos('found_item', result.rows.map(function (m) { return m.item; }).filter(Boolean));
        var claimPhotos = this._photos('lost_claim', result.rows.map(function (m) { return m.claim; }).filter(Boolean));
        result.rows.forEach(function (match) {
            if (match.item) { match.item.photo = photos[match.item.id] || ''; }
            if (match.claim) { match.claim.photo = claimPhotos[match.claim.id] || ''; }
        });
        if (limit || this._param(params, 'summary') === '1') {
            result.statuses = this._group('match_record', 'review_status');
            result.bands = {};
            ['strong', 'possible', 'low'].forEach(function (band) {
                result.bands[band] = service._count('match_record', function (record) {
                    record.addQuery('review_status', 'pending');
                    service._score(record, band);
                });
            });
        }
        return result;
    },

    _search: function (q) {
        if (!q) { return []; }
        var service = this;
        var results = [];
        [
            ['found_item', ['number', 'item_name', 'brand', 'storage_location', 'terminal', 'found_location']],
            ['lost_claim', ['number', 'item_name', 'passenger_name', 'flight_number']],
            ['match_record', ['number', 'lost_claim.number', 'found_item.number', 'found_item.item_name']]
        ].forEach(function (source) {
            var record = service._record(source[0]);
            service._contains(record, source[1], q);
            record.orderByDesc('sys_updated_on');
            record.setLimit(4);
            record.query();
            while (record.next()) {
                results.push({
                    table: source[0], id: record.getUniqueValue(), number: service._value(record, 'number'),
                    title: service._value(record, source[0] === 'match_record' ? 'found_item' : 'item_name', true)
                });
            }
        });
        return results;
    },

    _page: function (table, params, filter, field, descending, serialize, defaultSize) {
        var size = parseInt(this._param(params, 'size'), 10);
        if ([5, 8, 10, 20, 25, 100].indexOf(size) === -1) { size = defaultSize; }
        var total = this._count(table, filter);
        var page = Math.min(Math.max(1, Math.ceil(total / size)), Math.max(1, parseInt(this._param(params, 'page'), 10) || 1));
        var record = this._record(table);
        filter(record);
        if (descending) { record.orderByDesc(field); }
        else { record.orderBy(field); }
        record.orderBy('sys_id');
        record.chooseWindow((page - 1) * size, page * size, false);
        record.query();
        var rows = [];
        while (record.next()) { rows.push(serialize(record)); }
        return { rows: rows, total: total, page: page, size: size };
    },

    _item: function (record, claim) {
        var when = claim ? 'date_time_lost' : 'date_time_found';
        var age = this._value(record, when);
        return {
            id: record.getUniqueValue(),
            number: this._value(record, 'number'),
            name: this._value(record, 'item_name'),
            description: this._value(record, claim ? 'item_description' : 'description'),
            category: this._value(record, 'category', true),
            brand: this._value(record, 'brand'),
            color: this._value(record, 'color'),
            location: this._value(record, claim ? 'lost_location' : 'found_location', true),
            terminal: this._value(record, 'terminal'),
            gate: this._value(record, 'gate_number'),
            date: this._value(record, when, true),
            age: age && !claim ? Math.max(0, Math.floor((new GlideDateTime().getNumericValue() -
                new GlideDateTime(age).getNumericValue()) / 86400000)) : null,
            storage: claim ? '' : this._value(record, 'storage_location'),
            passenger: claim ? this._value(record, 'passenger_name') : '',
            flight: claim ? this._value(record, 'flight_number') : '',
            status: this._value(record, claim ? 'claim_status' : 'item_status', true),
            statusKey: this._value(record, claim ? 'claim_status' : 'item_status')
        };
    },

    _match: function (record) {
        var item = this._record('found_item');
        var claim = this._record('lost_claim');
        var claimData = claim.get(record.getValue('lost_claim')) ? this._item(claim, true) : null;
        if (claimData) { claimData.additional = this._value(claim, 'additional_information'); }
        var release;
        if (record.getValue('review_status') === 'accepted') {
            release = this._record('release_request');
            release.addQuery('match_record', record.getUniqueValue());
            release.addQuery('release_status', 'NOT IN', 'cancelled,rejected');
            release.setLimit(1);
            release.query();
            if (!release.next()) { release = null; }
        }
        return {
            id: record.getUniqueValue(),
            number: this._value(record, 'number'),
            score: Math.max(0, Math.min(100, Number(this._value(record, 'similarity_score')) || 0)),
            status: this._value(record, 'review_status', true),
            statusKey: this._value(record, 'review_status'),
            method: this._value(record, 'match_method', true),
            matching: this._value(record, 'matching_characteristics'),
            differences: this._value(record, 'differences'),
            explanation: this._value(record, 'match_reason'),
            request: this._value(record, 'information_request'),
            item: item.get(record.getValue('found_item')) ? this._item(item, false) : null,
            claim: claimData,
            releaseId: release ? release.getUniqueValue() : ''
        };
    },

    _photos: function (table, items) {
        var photos = {};
        if (!items.length) { return photos; }
        var attachment = new GlideRecordSecure('sys_attachment');
        attachment.addQuery('table_name', 'x_2317378_aerofind_' + table);
        attachment.addQuery('table_sys_id', 'IN', items.map(function (item) { return item.id; }).join(','));
        attachment.addQuery('content_type', 'IN', 'image/jpeg,image/png,image/webp,image/gif');
        attachment.orderByDesc('sys_created_on');
        attachment.query();
        while (attachment.next()) {
            var parent = attachment.getValue('table_sys_id');
            if (!photos[parent]) { photos[parent] = attachment.getUniqueValue(); }
        }
        return photos;
    },

    _contains: function (record, fields, q) {
        if (!q) { return; }
        var condition = record.addQuery(fields[0], 'CONTAINS', q);
        fields.slice(1).forEach(function (field) { condition.addOrCondition(field, 'CONTAINS', q); });
    },

    _score: function (record, band) {
        if (band === 'strong') { record.addQuery('similarity_score', '>=', 80); }
        if (band === 'possible') {
            record.addQuery('similarity_score', '>=', 60);
            record.addQuery('similarity_score', '<', 80);
        }
        if (band === 'low') { record.addQuery('similarity_score', '<', 60); }
    },

    _custody: function (record) { record.addQuery('item_status', 'IN', 'available,under_review,reserved'); },

    _myHandovers: function (record) {
        if (!gs.hasRole('x_2317378_aerofind.supervisor')) {
            var user = gs.getUserID();
            record.addQuery('incoming_staff', user).addOrCondition('outgoing_staff', user);
        }
    },

    _count: function (table, filter) {
        var aggregate = new GlideAggregate('x_2317378_aerofind_' + table);
        if (filter) { filter(aggregate); }
        aggregate.addAggregate('COUNT');
        aggregate.query();
        return aggregate.next() ? Number(aggregate.getAggregate('COUNT')) : 0;
    },

    _group: function (table, field, filter) {
        var aggregate = new GlideAggregate('x_2317378_aerofind_' + table);
        if (filter) { filter(aggregate); }
        aggregate.groupBy(field);
        aggregate.addAggregate('COUNT');
        aggregate.query();
        var groups = [];
        while (aggregate.next()) {
            groups.push({
                key: this._value(aggregate, field),
                label: this._value(aggregate, field, true) || 'Unspecified',
                count: Number(aggregate.getAggregate('COUNT'))
            });
        }
        return groups;
    },

    _record: function (table) { return new GlideRecordSecure('x_2317378_aerofind_' + table); },

    _param: function (params, name) { return String((params || {})[name] || '').trim().slice(0, 120); },

    _value: function (record, field, display) {
        return String((display ? record.getDisplayValue(field) : record.getValue(field)) || '');
    },

    type: 'AeroFindOperations'
};
