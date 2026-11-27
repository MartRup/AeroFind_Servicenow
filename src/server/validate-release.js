(function validateRelease(current, previous) {
    function reject(message) {
        gs.addErrorMessage(message);
        current.setAbortAction(true);
    }

    var status = current.getValue('release_status');
    var isNew = current.operation() === 'insert';
    var oldStatus = isNew ? '' : previous.getValue('release_status');
    var user = gs.getUserID();
    var staff = gs.hasRole('x_2317378_aerofind.staff');
    var supervisor = gs.hasRole('x_2317378_aerofind.supervisor');
    var itemId = current.getValue('found_item');
    var claimId = current.getValue('lost_claim');

    if (!staff) {
        return reject('Only authorized AeroFind staff can update release requests.');
    }
    if (isNew && status !== 'draft') {
        return reject('A new release request must start in Draft.');
    }
    if (isNew) {
        current.setValue('requested_by', user);
    } else {
        var immutable = ['lost_claim', 'found_item', 'match_record', 'requested_by'];
        for (var i = 0; i < immutable.length; i++) {
            if (current.getElement(immutable[i]).changes()) {
                return reject('The claim, item, match and requester cannot change on a saved request.');
            }
        }
        if (['released', 'rejected', 'cancelled'].indexOf(oldStatus) !== -1) {
            return reject('This release request is closed.');
        }
    }

    var match = new GlideRecord('x_2317378_aerofind_match_record');
    var item = new GlideRecord('x_2317378_aerofind_found_item');
    var claim = new GlideRecord('x_2317378_aerofind_lost_claim');
    if (!match.get(current.getValue('match_record')) ||
        match.getValue('review_status') !== 'accepted' ||
        match.getValue('found_item') !== itemId || match.getValue('lost_claim') !== claimId ||
        !item.get(itemId) || !claim.get(claimId)) {
        return reject('Select an accepted match that belongs to this claim and found item.');
    }
    if (['released', 'archived'].indexOf(item.getValue('item_status')) !== -1 ||
        ['completed', 'cancelled'].indexOf(claim.getValue('claim_status')) !== -1) {
        return reject('This claim or found item is no longer eligible for release.');
    }

    if (!isNew && oldStatus !== status) {
        var permitted = {
            draft: ['awaiting_approval', 'cancelled'],
            awaiting_approval: ['approved', 'rejected', 'cancelled'],
            approved: ['released', 'cancelled']
        };
        if (!permitted[oldStatus] || permitted[oldStatus].indexOf(status) === -1) {
            return reject('This release status transition is unavailable.');
        }
        if (status === 'approved' || status === 'rejected') {
            if (!supervisor || previous.getValue('supervisor') !== user ||
                current.getValue('requested_by') === user || claim.getValue('passenger') === user) {
                return reject('Only the assigned supervisor can decide this request, and they must be independent of it.');
            }
        }
    }

    var verified = ['1', 'true'].indexOf(current.getValue('ownership_verified')) !== -1;
    if (status === 'awaiting_approval' || status === 'approved' || status === 'released') {
        if (!verified || !current.getValue('verification_method') ||
            !String(current.getValue('verification_notes') || '').trim() || !current.getValue('supervisor')) {
            return reject('Record ownership verification evidence and select a supervisor before submitting.');
        }
    }
    if (oldStatus === 'awaiting_approval' || oldStatus === 'approved') {
        var evidenceFields = ['ownership_verified', 'verification_method', 'verification_notes', 'supervisor'];
        for (var j = 0; j < evidenceFields.length; j++) {
            if (current.getElement(evidenceFields[j]).changes()) {
                return reject('Verification evidence and the assigned supervisor are locked after submission.');
            }
        }
    } else {
        current.setValue('verified_by', verified ? user : '');
        current.setValue('verification_date', verified ? new GlideDateTime().getValue() : '');
    }

    if (status === 'released') {
        if (['1', 'true'].indexOf(current.getValue('recipient_confirmation')) === -1 ||
            item.getValue('item_status') !== 'reserved') {
            return reject('Confirm the physical handoff against the reserved item.');
        }
        current.setValue('released_by', user);
        current.setValue('release_date', new GlideDateTime().getValue());
    } else {
        current.setValue('recipient_confirmation', false);
        current.setValue('released_by', '');
        current.setValue('release_date', '');
    }

    var inactive = status === 'rejected' || status === 'cancelled';
    current.setValue('active_item_key', inactive ? 'request:' + current.getUniqueValue() : 'item:' + itemId);
})(current, previous);
