const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

function serverScript(name, globals) {
    const context = vm.createContext(globals);
    const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'server', name), 'utf8');
    vm.runInContext(source, context, { filename: name });
    return context;
}

function record(values, oldValues = values, operation = 'update') {
    return {
        values,
        getValue: (field) => values[field] ?? '',
        getDisplayValue: (field) => values[field] ?? '',
        getElement: (field) => ({ changes: () => values[field] !== oldValues[field] }),
        getUniqueValue: () => 'request',
        operation: () => operation,
        setValue: (field, value) => { values[field] = value; },
        setAbortAction: (value) => { values.aborted = value; },
    };
}

const scriptClass = { create: () => function ScriptInclude() {} };
const matcher = new (serverScript('AeroFindMatcher.js', {
    Class: scriptClass,
    gs: { getProperty: (_, fallback) => fallback },
}).AeroFindMatcher)();

test('similar descriptions use all five scoring weights', () => {
    const claim = record({ category: 'mobile_phones', brand: 'SAMSUNG', color: 'Black', item_name: 'Galaxy S23', item_description: 'protective case', lost_location: 'terminal_1' });
    const item = record({ category: 'Mobile_Phones', brand: 'Samsung', color: 'black', item_name: 'Galaxy S23', description: 'Protective case', found_location: 'terminal_1' });
    const result = matcher._calculateScore(claim, item);
    assert.equal(result.score, 100);
    assert.match(result.reason, /Strong Potential Match/);
});

test('missing fields and unrelated descriptions do not score', () => {
    assert.equal(matcher._calculateScore(record({}), record({})).score, 0);
    const claim = record({ category: 'keys', item_name: 'car key' });
    const item = record({ category: 'mobile_phones', item_name: 'Samsung phone' });
    assert.equal(matcher._calculateScore(claim, item).score, 0);
});

const ai = new (serverScript('AeroFindAI.js', { Class: scriptClass }).AeroFindAI)();
const validResponse = { similarity_score: 85, match_reason: 'Same description', matching_features: ['color'], differences: [], missing_information: [] };

test('both provider envelopes are decoded and validated', () => {
    const openai = { choices: [{ message: { content: JSON.stringify(validResponse) } }] };
    const gemini = { candidates: [{ content: { parts: [{ text: JSON.stringify(validResponse) }] } }] };
    assert.equal(ai._parseResponse(JSON.stringify(openai), 'openai').score, 85);
    assert.equal(ai._parseResponse(JSON.stringify(gemini), 'gemini').score, 85);
    assert.equal(ai._parseResponse('not JSON', 'openai'), null);
    openai.choices[0].message.content = JSON.stringify({ ...validResponse, similarity_score: 101 });
    assert.equal(ai._parseResponse(JSON.stringify(openai), 'openai'), null);
});

test('contact-pattern redaction removes email addresses and telephone numbers', () => {
    assert.equal(ai._redact('email demo@example.invalid or +63 917 555 0101'), 'email [redacted] or [redacted]');
});

const initialRelease = {
    release_status: 'draft',
    match_record: 'match',
    found_item: 'item',
    lost_claim: 'claim',
    requested_by: 'staff',
    supervisor: 'supervisor',
    ownership_verified: '1',
    verification_method: 'unique_features',
    verification_notes: 'Owner described the concealed marking.',
};

function validateRelease({ old = initialRelease, changes = {}, roles = ['staff'], user = 'staff', itemStatus = 'available', matchStatus = 'accepted', operation = 'update' } = {}) {
    const current = record({ ...old, ...changes }, old, operation);
    const underlying = {
        x_2317378_aerofind_match_record: { id: 'match', review_status: matchStatus, found_item: 'item', lost_claim: 'claim' },
        x_2317378_aerofind_found_item: { id: 'item', item_status: itemStatus },
        x_2317378_aerofind_lost_claim: { id: 'claim', claim_status: 'under_verification', passenger: 'passenger' },
    };
    const errors = [];
    serverScript('validate-release.js', {
        current,
        previous: record(old),
        gs: {
            getUserID: () => user,
            hasRole: (role) => roles.includes(role.split('.').pop()),
            addErrorMessage: (message) => errors.push(message),
        },
        GlideRecord: function GlideRecord(table) {
            this.get = (id) => id === underlying[table].id;
            this.getValue = (field) => underlying[table][field] ?? '';
        },
        GlideDateTime: function GlideDateTime() { this.getValue = () => '2026-11-27 05:00:00'; },
    });
    return { values: current.values, errors };
}

test('only a draft from an accepted match can reserve an item', () => {
    const draft = validateRelease({ operation: 'insert' });
    assert.deepEqual(draft.errors, []);
    assert.equal(draft.values.active_item_key, 'item:item');
    assert.match(validateRelease({ operation: 'insert', changes: { release_status: 'released' } }).errors[0], /Draft/);
    assert.match(validateRelease({ operation: 'insert', matchStatus: 'pending' }).errors[0], /accepted match/);
});

test('ownership evidence is required before submission', () => {
    assert.match(validateRelease({ changes: { release_status: 'awaiting_approval', ownership_verified: '0' } }).errors[0], /verification evidence/);
    assert.deepEqual(validateRelease({ changes: { release_status: 'awaiting_approval' } }).errors, []);
});

test('only the assigned independent supervisor can approve', () => {
    const old = { ...initialRelease, release_status: 'awaiting_approval' };
    const changes = { release_status: 'approved' };
    assert.match(validateRelease({ old, changes }).errors[0], /assigned supervisor/);
    assert.match(validateRelease({ old, changes, user: 'other', roles: ['staff', 'supervisor'] }).errors[0], /assigned supervisor/);
    assert.deepEqual(validateRelease({ old, changes, user: 'supervisor', roles: ['staff', 'supervisor'] }).errors, []);
});

test('physical handoff needs approval, reservation, and recipient confirmation', () => {
    assert.match(validateRelease({ changes: { release_status: 'released' } }).errors[0], /transition/);
    const old = { ...initialRelease, release_status: 'approved' };
    assert.match(validateRelease({ old, itemStatus: 'reserved', changes: { release_status: 'released' } }).errors[0], /physical handoff/);
    const released = validateRelease({ old, itemStatus: 'reserved', changes: { release_status: 'released', recipient_confirmation: '1' } });
    assert.deepEqual(released.errors, []);
    assert.equal(released.values.released_by, 'staff');
});

function reviewFixture({ staff = true, itemStatus = 'available', matchWritable = true } = {}) {
    const id = 'a'.repeat(32);
    const rows = {
        match_record: { id, found_item: 'item', lost_claim: 'claim', review_status: 'pending' },
        found_item: { id: 'item', item_status: itemStatus },
        lost_claim: { id: 'claim', claim_status: 'match_found' },
    };
    const service = new (serverScript('AeroFindMatchReview.js', {
        Class: scriptClass,
        gs: { hasRole: () => staff, getUserID: () => 'staff' },
        GlideDateTime: function GlideDateTime() { this.getValue = () => '2026-11-27 05:00:00'; },
        GlideRecordSecure: function GlideRecordSecure(table) {
            const type = table.replace('x_2317378_aerofind_', '');
            const data = rows[type];
            const pending = {};
            this.get = (id) => id === data.id;
            this.getValue = (field) => pending[field] ?? data[field] ?? '';
            this.setValue = (field, value) => { pending[field] = value; };
            this.canWrite = () => type !== 'match_record' || matchWritable;
            this.getElement = () => ({ canWrite: () => true });
            this.update = () => { Object.assign(data, pending); return data.id; };
        },
    }).AeroFindMatchReview)();
    return { review: (decision, message) => service.decide(id, decision, message), rows };
}

test('staff can request details and later accept the same match', () => {
    const { review, rows } = reviewFixture();
    assert.equal(review('info_requested', ' ').status, 400);
    assert.equal(review('info_requested', ' Please describe the handle. ').status, 200);
    assert.equal(rows.match_record.review_status, 'info_requested');
    assert.equal(rows.match_record.information_request, 'Please describe the handle.');
    assert.equal(rows.lost_claim.claim_status, 'match_found');
    assert.equal(review('info_requested', 'Duplicate request').status, 409);
    assert.equal(review('accepted').status, 200);
    assert.equal(rows.match_record.reviewed_by, 'staff');
    assert.equal(rows.lost_claim.claim_status, 'under_verification');
    assert.equal(rows.found_item.item_status, 'under_review');
    assert.equal(review('rejected').status, 409);
});

test('ineligible custody or missing staff permissions prevent a review update', () => {
    for (const [setup, status] of [[{ staff: false }, 403], [{ matchWritable: false }, 403], [{ itemStatus: 'released' }, 409]]) {
        const { review, rows } = reviewFixture(setup);
        assert.equal(review('accepted').status, status);
        assert.equal(rows.match_record.review_status, 'pending');
    }
});

test('the workspace claims queue queries real claim fields and applies the open-claim filter', () => {
    const ops = new (serverScript('AeroFindOperations.js', { Class: scriptClass }).AeroFindOperations)();
    const data = { number: 'CLM0000010', item_name: 'Carry-on', passenger_name: 'Test passenger',
        flight_number: 'AF404', date_time_lost: '2026-11-28 03:00:00', claim_status: 'submitted' };
    const filters = [];
    ops._contains = (_record, fields, q) => filters.push(['search', fields, q]);
    ops._group = (table, field) => [{ key: 'submitted', label: table + '.' + field }];
    ops._page = (table, params, filter, sort, descending, serialize) => {
        assert.equal(table, 'lost_claim');
        assert.equal(params.page, 2);
        assert.equal(sort, 'date_time_lost');
        assert.equal(descending, false);
        filter({ addQuery: (...args) => filters.push(args) });
        return { rows: [serialize(record(data))], total: 11, page: 2, size: 10 };
    };

    const response = ops.read({ view: 'claims', q: 'AF404', status: 'open', sort: 'oldest', page: 2 });
    assert.equal(response.status, 200);
    assert.equal(response.body.rows[0].number, 'CLM0000010');
    assert.equal(response.body.rows[0].flight, 'AF404');
    assert.equal(response.body.rows[0].statusKey, 'submitted');
    assert.equal(response.body.statuses[0].label, 'lost_claim.claim_status');
    assert.equal(filters[0][1].includes('flight_number'), true);
    assert.deepEqual(filters[1], ['claim_status', 'NOT IN', 'completed,cancelled']);
});
