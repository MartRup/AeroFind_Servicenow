(function applyReleaseStatus(current, previous) {
    var status = current.getValue('release_status');
    var oldStatus = previous.getValue('release_status');
    if (status === oldStatus) { return; }

    var item = new GlideRecord('x_2317378_aerofind_found_item');
    var claim = new GlideRecord('x_2317378_aerofind_lost_claim');
    var itemStatus = {
        awaiting_approval: 'reserved',
        rejected: 'available',
        cancelled: 'available',
        released: 'released'
    }[status];
    var claimStatus = {
        awaiting_approval: 'awaiting_approval',
        approved: 'approved',
        rejected: 'rejected',
        cancelled: 'under_verification',
        released: 'completed'
    }[status];

    if (itemStatus && !(status === 'cancelled' && oldStatus === 'draft') &&
        item.get(current.getValue('found_item')) && item.getValue('item_status') !== itemStatus) {
        item.setValue('item_status', itemStatus);
        if (!item.update()) {
            gs.error('AeroFind could not record item status for release ' + current.getUniqueValue());
            return;
        }
    }
    if (claimStatus && claim.get(current.getValue('lost_claim')) && claim.getValue('claim_status') !== claimStatus) {
        claim.setValue('claim_status', claimStatus);
        if (!claim.update()) {
            gs.error('AeroFind could not record claim status for release ' + current.getUniqueValue());
        }
    }
})(current, previous);
