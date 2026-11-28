var AeroFindMatchReview = Class.create();
AeroFindMatchReview.prototype = {
    decide: function (id, decision, message) {
        if (!gs.hasRole('x_2317378_aerofind.staff')) {
            return this._result(403, 'An AeroFind staff role is required.');
        }
        if (!/^[a-f0-9]{32}$/.test(String(id)) ||
            ['accepted', 'rejected', 'info_requested'].indexOf(decision) === -1) {
            return this._result(400, 'Select a valid match and review action.');
        }
        message = typeof message === 'string' ? message.trim() : '';
        if (decision === 'info_requested' && (!message || message.length > 1000)) {
            return this._result(400, 'Enter a message of 1 to 1,000 characters for the passenger.');
        }

        var root = 'x_2317378_aerofind_';
        var match = new GlideRecordSecure(root + 'match_record');
        if (!match.get(id)) {
            return this._result(404, 'This match could not be found.');
        }
        if (!match.canWrite() || !match.getElement('review_status').canWrite() ||
            !match.getElement('reviewed_by').canWrite() || !match.getElement('review_date').canWrite() ||
            (decision === 'info_requested' && !match.getElement('information_request').canWrite())) {
            return this._result(403, 'You do not have permission to review this match.');
        }
        var currentStatus = match.getValue('review_status');
        if (currentStatus !== 'pending' && !(currentStatus === 'info_requested' && decision !== 'info_requested')) {
            return this._result(409, 'The match has already been reviewed. Refresh the queue for its current status.');
        }

        var item = new GlideRecordSecure(root + 'found_item');
        var claim = new GlideRecordSecure(root + 'lost_claim');
        if (decision !== 'rejected') {
            if (!item.get(match.getValue('found_item')) || !claim.get(match.getValue('lost_claim')) ||
                ['available', 'under_review'].indexOf(item.getValue('item_status')) === -1 ||
                ['submitted', 'searching', 'match_found', 'under_verification'].indexOf(claim.getValue('claim_status')) === -1) {
                return this._result(409, 'The claim or recovered item is no longer eligible for review.');
            }
            if (decision === 'accepted' && (!item.canWrite() || !claim.canWrite() ||
                !item.getElement('item_status').canWrite() || !claim.getElement('claim_status').canWrite())) {
                return this._result(403, 'You do not have permission to update the linked claim and item.');
            }
        }

        match.setValue('review_status', decision);
        match.setValue('reviewed_by', gs.getUserID());
        match.setValue('review_date', new GlideDateTime().getValue());
        if (decision === 'info_requested') {
            match.setValue('information_request', message);
        }
        if (!match.update()) {
            return this._result(409, 'ServiceNow could not save the review. Refresh the queue and try again.');
        }

        if (decision === 'accepted') {
            var claimSaved = true;
            var itemSaved = true;
            if (claim.getValue('claim_status') !== 'under_verification') {
                claim.setValue('claim_status', 'under_verification');
                claimSaved = !!claim.update();
            }
            if (item.getValue('item_status') === 'available') {
                item.setValue('item_status', 'under_review');
                itemSaved = !!item.update();
            }
            if (!claimSaved || !itemSaved) {
                return this._result(200, 'Match accepted. Check the linked claim and item because a workflow update did not complete.');
            }
        }
        if (decision === 'rejected' && item.get(match.getValue('found_item')) &&
            item.getValue('item_status') === 'under_review' && item.canWrite() && item.getElement('item_status').canWrite()) {
            var accepted = new GlideRecordSecure(root + 'match_record');
            accepted.addQuery('found_item', item.getUniqueValue());
            accepted.addQuery('review_status', 'accepted');
            accepted.setLimit(1);
            accepted.query();
            if (!accepted.next()) {
                item.setValue('item_status', 'available');
                item.update();
            }
        }
        return this._result(200, {
            accepted: 'Match accepted. Continue to ownership verification.',
            rejected: 'Match rejected.',
            info_requested: 'Information request recorded for the passenger.'
        }[decision]);
    },

    _result: function (status, message) {
        return { status: status, message: message };
    },

    type: 'AeroFindMatchReview'
};
