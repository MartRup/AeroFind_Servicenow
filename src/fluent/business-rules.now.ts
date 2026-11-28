/**
 * AeroFind – Phase 2/3: Business Rules
 * Scope: x_2317378_aerofind  |  SDK: @servicenow/sdk 4.14.3
 */
import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'

// ════════════════════════════════════════════════════════════════════════════
// LOST CLAIM – set passenger fields from authenticated user on insert
// ════════════════════════════════════════════════════════════════════════════
BusinessRule({
    $id: Now.ID['claim_set_passenger'],
    name: 'Set passenger from logged-in user',
    table: 'x_2317378_aerofind_lost_claim',
    when: 'before', action: ['insert'],
    script: `(function executeRule(current) {
    var staff = gs.hasRole('x_2317378_aerofind.staff');
    if (!staff && !gs.hasRole('x_2317378_aerofind.passenger')) {
        gs.addErrorMessage('Sign in with an AeroFind passenger account to submit a claim.');
        current.setAbortAction(true);
        return;
    }
    if (!staff || !current.getValue('passenger')) {
        current.setValue('passenger', gs.getUserID());
    }
    current.setValue('claim_status', 'submitted');
    if (!staff) {
        current.setValue('assigned_staff', '');
        current.setValue('assigned_to', '');
        current.setValue('assignment_group', '');
        current.setValue('work_notes', '');
        current.setValue('priority', '4');
        current.setValue('opened_by', gs.getUserID());
    }
    current.setValue('short_description', current.getValue('item_name'));
    var passenger = new GlideRecord('sys_user');
    if (passenger.get(current.getValue('passenger'))) {
        current.setValue('passenger_name', passenger.getDisplayValue('name'));
        current.setValue('email_address', passenger.getValue('email'));
        current.setValue('contact_number', passenger.getValue('phone'));
    }
})(current);`,
})

// ════════════════════════════════════════════════════════════════════════════
// LOST CLAIM – trigger matching asynchronously after insert
// ════════════════════════════════════════════════════════════════════════════
BusinessRule({
    $id: Now.ID['claim_trigger_match'],
    name: 'Trigger matching on lost claim insert',
    table: 'x_2317378_aerofind_lost_claim',
    when: 'async', action: ['insert'],
    script: `(function executeRule(current) {
    try {
        var matcher = new x_2317378_aerofind.AeroFindMatcher();
        matcher.matchClaimAgainstFoundItems(current.getUniqueValue());
    } catch(e) {
        gs.error('AeroFind matching error on claim insert: ' + e.message);
    }
})(current);`,
})

// ════════════════════════════════════════════════════════════════════════════
// LOST CLAIM – recalculate matches when key fields change
// ════════════════════════════════════════════════════════════════════════════
BusinessRule({
    $id: Now.ID['claim_rematch_on_change'],
    name: 'Recalculate matches on claim update',
    table: 'x_2317378_aerofind_lost_claim',
    when: 'async', action: ['update'],
    condition: `['category', 'color', 'brand', 'item_description', 'unique_features', 'lost_location', 'item_name', 'date_time_lost', 'terminal', 'gate_number', 'claim_status'].some(function (field) { return current.getElement(field).changes(); })`,
    script: `(function executeRule(current) {
    try {
        var matcher = new x_2317378_aerofind.AeroFindMatcher();
        matcher.matchClaimAgainstFoundItems(current.getUniqueValue());
    } catch(e) {
        gs.error('AeroFind rematch error on claim update: ' + e.message);
    }
})(current);`,
})

// ════════════════════════════════════════════════════════════════════════════
// FOUND ITEM – trigger matching after insert
// ════════════════════════════════════════════════════════════════════════════
BusinessRule({
    $id: Now.ID['found_item_trigger_match'],
    name: 'Trigger matching on found item insert',
    table: 'x_2317378_aerofind_found_item',
    when: 'async', action: ['insert'],
    script: `(function executeRule(current) {
    try {
        var matcher = new x_2317378_aerofind.AeroFindMatcher();
        matcher.matchFoundItemAgainstClaims(current.getUniqueValue());
    } catch(e) {
        gs.error('AeroFind matching error on found item insert: ' + e.message);
    }
})(current);`,
})

// ════════════════════════════════════════════════════════════════════════════
// FOUND ITEM – recalculate on change
// ════════════════════════════════════════════════════════════════════════════
BusinessRule({
    $id: Now.ID['found_item_rematch_on_change'],
    name: 'Recalculate matches on found item update',
    table: 'x_2317378_aerofind_found_item',
    when: 'async', action: ['update'],
    condition: `['category', 'color', 'brand', 'description', 'unique_features', 'found_location', 'item_name', 'date_time_found', 'terminal', 'gate_number', 'item_status'].some(function (field) { return current.getElement(field).changes(); })`,
    script: `(function executeRule(current) {
    try {
        var matcher = new x_2317378_aerofind.AeroFindMatcher();
        matcher.matchFoundItemAgainstClaims(current.getUniqueValue());
    } catch(e) {
        gs.error('AeroFind rematch error on found item update: ' + e.message);
    }
})(current);`,
})

// ════════════════════════════════════════════════════════════════════════════
// FOUND ITEM – invalidate pending matches when item is released/archived
// ════════════════════════════════════════════════════════════════════════════
BusinessRule({
    $id: Now.ID['found_item_invalidate_matches'],
    name: 'Invalidate pending matches on item status change',
    table: 'x_2317378_aerofind_found_item',
    when: 'after', action: ['update'],
    script: `(function executeRule(current, previous) {
    var newStatus = current.getValue('item_status');
    if (newStatus !== 'released' && newStatus !== 'archived') { return; }
    var mt = new GlideRecord('x_2317378_aerofind_match_record');
    mt.addQuery('found_item', current.getUniqueValue());
    mt.addQuery('review_status', 'IN', 'pending,info_requested');
    mt.query();
    while (mt.next()) {
        mt.setValue('review_status', 'invalidated');
        mt.update();
    }
})(current, previous);`,
})

// ════════════════════════════════════════════════════════════════════════════
// RELEASE REQUEST – server-side validation before insert/update
// ════════════════════════════════════════════════════════════════════════════
BusinessRule({
    $id: Now.ID['release_request_validate'],
    name: 'Validate release request fields',
    table: 'x_2317378_aerofind_release_request',
    when: 'before', action: ['insert', 'update'],
    script: Now.include('../server/validate-release.js'),
})

// ════════════════════════════════════════════════════════════════════════════
// RELEASE REQUEST – after approved release, complete claim and mark item
// ════════════════════════════════════════════════════════════════════════════
BusinessRule({
    $id: Now.ID['release_request_complete'],
    name: 'Complete claim and mark item on physical release',
    table: 'x_2317378_aerofind_release_request',
    when: 'after', action: ['update'],
    script: Now.include('../server/apply-release-status.js'),
})

// ════════════════════════════════════════════════════════════════════════════
// SHIFT HANDOVER – set acknowledged date when flag is ticked
// ════════════════════════════════════════════════════════════════════════════
BusinessRule({
    $id: Now.ID['shift_handover_acknowledge'],
    name: 'Set acknowledged date on handover acknowledgement',
    table: 'x_2317378_aerofind_shift_handover',
    when: 'before', action: ['update'],
    script: `(function executeRule(current, previous) {
    if (current.getValue('acknowledged') === 'true' &&
        (!previous || previous.getValue('acknowledged') !== 'true')) {
        current.setValue('acknowledged_date', new GlideDateTime().getValue());
        current.setValue('handover_status', 'acknowledged');
    }
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['claim_passenger_update_guard'],
    name: 'Protect passenger claim ownership and workflow',
    table: 'x_2317378_aerofind_lost_claim',
    when: 'before', action: ['update'],
    script: `(function checkClaimUpdate(current, previous) {
    if (gs.hasRole('x_2317378_aerofind.staff')) { return; }

    var user = gs.getUserID();
    var locked = ['passenger', 'passenger_name', 'email_address', 'contact_number', 'claim_status',
        'assigned_staff', 'assigned_to', 'assignment_group', 'priority', 'opened_by', 'work_notes'];
    if (previous.getValue('passenger') !== user || ['completed', 'cancelled'].indexOf(previous.getValue('claim_status')) !== -1 ||
        locked.some(function (field) { return current.getElement(field).changes(); })) {
        gs.addErrorMessage('You can only add information to an open claim that belongs to you.');
        current.setAbortAction(true);
    }
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['found_items_release_guard'],
    name: 'Require a validated release request for custody changes',
    table: 'x_2317378_aerofind_found_item',
    when: 'before', action: ['insert', 'update'],
    script: `(function checkCustody(current) {
    var status = current.getValue('item_status');
    if (['reserved', 'released'].indexOf(status) === -1 || !current.getElement('item_status').changes()) { return; }

    var release = new GlideRecord('x_2317378_aerofind_release_request');
    release.addQuery('found_item', current.getUniqueValue());
    release.addQuery('release_status', status === 'released' ? 'released' : 'awaiting_approval');
    release.setLimit(1);
    release.query();
    if (!release.next()) {
        gs.addErrorMessage('Use the validated AeroFind release request to update item custody.');
        current.setAbortAction(true);
    }
})(current);`,
})
