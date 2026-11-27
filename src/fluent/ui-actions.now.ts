/**
 * AeroFind – Phase 7-8: UI Actions
 * Scope: x_2317378_aerofind  |  SDK: @servicenow/sdk 4.14.3
 */
import '@servicenow/sdk/global'
import { UiAction } from '@servicenow/sdk/core'

// ════════════════════════════════════════════════════════════════════════════
// MATCH RECORD – Accept a potential match
// ════════════════════════════════════════════════════════════════════════════
UiAction({
    $id: Now.ID['match_accept'],
    table: 'x_2317378_aerofind_match_record',
    name: 'Accept Match',
    actionName: 'aerofind_accept_match',
    form: { showButton: true },
    showInsert: false, showUpdate: true,
    condition: `current.getValue('review_status') === 'pending'`,
    script: `(function acceptMatch() {
    var mr = new GlideRecordSecure('x_2317378_aerofind_match_record');
    if (!mr.get(current.getUniqueValue())) {
        gs.addErrorMessage('Match record not found.');
        action.setRedirectURL(current);
        return;
    }
    if (mr.getValue('review_status') !== 'pending') {
        gs.addErrorMessage('This match has already been reviewed.');
        action.setRedirectURL(current);
        return;
    }
    mr.setValue('review_status', 'accepted');
    mr.setValue('reviewed_by',   gs.getUserID());
    mr.setValue('review_date',   new GlideDateTime().getValue());
    mr.update();

    // Update lost claim to Under Verification
    var lc = new GlideRecord('x_2317378_aerofind_lost_claim');
    if (lc.get(mr.getValue('lost_claim'))) {
        lc.setValue('claim_status', 'under_verification');
        lc.update();
    }
    // Reserve the found item
    var fi = new GlideRecord('x_2317378_aerofind_found_item');
    if (fi.get(mr.getValue('found_item')) && fi.getValue('item_status') === 'available') {
        fi.setValue('item_status', 'under_review');
        fi.update();
    }

    gs.addInfoMessage('Match accepted. Proceed to ownership verification.');
    action.setRedirectURL(mr);
})();`,
})

// ════════════════════════════════════════════════════════════════════════════
// MATCH RECORD – Reject a potential match
// ════════════════════════════════════════════════════════════════════════════
UiAction({
    $id: Now.ID['match_reject'],
    table: 'x_2317378_aerofind_match_record',
    name: 'Reject Match',
    actionName: 'aerofind_reject_match',
    form: { showButton: true },
    showInsert: false, showUpdate: true,
    condition: `current.getValue('review_status') === 'pending'`,
    script: `(function rejectMatch() {
    var mr = new GlideRecordSecure('x_2317378_aerofind_match_record');
    if (!mr.get(current.getUniqueValue())) {
        gs.addErrorMessage('Match record not found.');
        action.setRedirectURL(current);
        return;
    }
    mr.setValue('review_status', 'rejected');
    mr.setValue('reviewed_by',   gs.getUserID());
    mr.setValue('review_date',   new GlideDateTime().getValue());
    mr.update();

    // Revert found item to available if no other accepted matches
    var fi = new GlideRecord('x_2317378_aerofind_found_item');
    if (fi.get(mr.getValue('found_item')) && fi.getValue('item_status') === 'under_review') {
        var otherAccepted = new GlideRecord('x_2317378_aerofind_match_record');
        otherAccepted.addQuery('found_item', fi.getUniqueValue());
        otherAccepted.addQuery('review_status', 'accepted');
        otherAccepted.query();
        if (!otherAccepted.next()) {
            fi.setValue('item_status', 'available');
            fi.update();
        }
    }

    gs.addInfoMessage('Match rejected.');
    action.setRedirectURL(mr);
})();`,
})

// ════════════════════════════════════════════════════════════════════════════
// MATCH RECORD – Run AI matching on demand
// ════════════════════════════════════════════════════════════════════════════
UiAction({
    $id: Now.ID['run_ai_match'],
    table: 'x_2317378_aerofind_match_record',
    name: 'Run AI Analysis',
    actionName: 'aerofind_run_ai_match',
    form: { showButton: true },
    showInsert: false, showUpdate: true,
    condition: `gs.hasRole('x_2317378_aerofind.staff') || gs.hasRole('x_2317378_aerofind.supervisor')`,
    script: `(function runAI() {
    var mr = new GlideRecordSecure('x_2317378_aerofind_match_record');
    if (!mr.get(current.getUniqueValue())) {
        gs.addErrorMessage('Match record not found.');
        action.setRedirectURL(current);
        return;
    }
    var ai = new x_2317378_aerofind.AeroFindAI();
    var result = ai.matchDescriptions(mr.getValue('lost_claim'), mr.getValue('found_item'));
    if (!result) {
        gs.addErrorMessage('AI analysis unavailable. Rule-based score is shown.');
        action.setRedirectURL(current);
        return;
    }
    mr.setValue('similarity_score',          result.score);
    mr.setValue('match_reason',              result.reason);
    mr.setValue('matching_characteristics',  result.matching);
    mr.setValue('differences',               result.differences);
    mr.setValue('match_method',              'ai_description');
    mr.update();
    gs.addInfoMessage('AI analysis complete. Score: ' + result.score);
    action.setRedirectURL(mr);
})();`,
})

// ════════════════════════════════════════════════════════════════════════════
// RELEASE REQUEST – Submit for supervisor approval
// ════════════════════════════════════════════════════════════════════════════
UiAction({
    $id: Now.ID['release_submit_approval'],
    table: 'x_2317378_aerofind_release_request',
    name: 'Submit for Approval',
    actionName: 'aerofind_submit_approval',
    form: { showButton: true },
    showInsert: false, showUpdate: true,
    condition: `current.getValue('release_status') === 'draft' && gs.hasRole('x_2317378_aerofind.staff')`,
    script: `(function submitApproval() {
    var rr = new GlideRecord('x_2317378_aerofind_release_request');
    if (!rr.get(current.getUniqueValue())) {
        gs.addErrorMessage('Release request not found.');
        action.setRedirectURL(current);
        return;
    }
    if (['1', 'true'].indexOf(rr.getValue('ownership_verified')) === -1) {
        gs.addErrorMessage('Ownership must be verified before submitting for approval.');
        action.setRedirectURL(current);
        return;
    }
    rr.setValue('release_status', 'awaiting_approval');
    if (rr.update()) {
        gs.addInfoMessage('Release request submitted for supervisor approval.');
    }
    action.setRedirectURL(rr);
})();`,
})

// ════════════════════════════════════════════════════════════════════════════
// RELEASE REQUEST – Supervisor approve
// ════════════════════════════════════════════════════════════════════════════
UiAction({
    $id: Now.ID['release_approve'],
    table: 'x_2317378_aerofind_release_request',
    name: 'Approve Release',
    actionName: 'aerofind_approve_release',
    form: { showButton: true },
    showInsert: false, showUpdate: true,
    condition: `current.getValue('release_status') === 'awaiting_approval' && current.getValue('supervisor') === gs.getUserID() && gs.hasRole('x_2317378_aerofind.supervisor')`,
    script: `(function approveRelease() {
    var rr = new GlideRecord('x_2317378_aerofind_release_request');
    if (!rr.get(current.getUniqueValue())) { return; }
    rr.setValue('release_status', 'approved');
    if (rr.update()) {
        gs.addInfoMessage('Release request approved. Staff may now complete the physical handover.');
    }
    action.setRedirectURL(rr);
})();`,
})

// ════════════════════════════════════════════════════════════════════════════
// RELEASE REQUEST – Supervisor reject
// ════════════════════════════════════════════════════════════════════════════
UiAction({
    $id: Now.ID['release_reject'],
    table: 'x_2317378_aerofind_release_request',
    name: 'Reject Release',
    actionName: 'aerofind_reject_release',
    form: { showButton: true },
    showInsert: false, showUpdate: true,
    condition: `current.getValue('release_status') === 'awaiting_approval' && current.getValue('supervisor') === gs.getUserID() && gs.hasRole('x_2317378_aerofind.supervisor')`,
    script: `(function rejectRelease() {
    var rr = new GlideRecord('x_2317378_aerofind_release_request');
    if (!rr.get(current.getUniqueValue())) { return; }
    rr.setValue('release_status', 'rejected');
    if (rr.update()) {
        gs.addInfoMessage('Release request rejected.');
    }
    action.setRedirectURL(rr);
})();`,
})

// ════════════════════════════════════════════════════════════════════════════
// RELEASE REQUEST – Confirm physical handover (staff)
// ════════════════════════════════════════════════════════════════════════════
UiAction({
    $id: Now.ID['release_confirm_handover'],
    table: 'x_2317378_aerofind_release_request',
    name: 'Confirm Physical Handover',
    actionName: 'aerofind_confirm_handover',
    form: { showButton: true },
    showInsert: false, showUpdate: true,
    condition: `current.getValue('release_status') === 'approved' && gs.hasRole('x_2317378_aerofind.staff')`,
    script: `(function confirmHandover() {
    var rr = new GlideRecord('x_2317378_aerofind_release_request');
    if (!rr.get(current.getUniqueValue())) { return; }
    rr.setValue('release_status',         'released');
    rr.setValue('release_date',           new GlideDateTime().getValue());
    rr.setValue('released_by',            gs.getUserID());
    rr.setValue('recipient_confirmation', true);
    if (rr.update()) {
        gs.addInfoMessage('Physical handover confirmed.');
    }
    action.setRedirectURL(rr);
})();`,
})

// ════════════════════════════════════════════════════════════════════════════
// SHIFT HANDOVER – Acknowledge
// ════════════════════════════════════════════════════════════════════════════
UiAction({
    $id: Now.ID['handover_acknowledge'],
    table: 'x_2317378_aerofind_shift_handover',
    name: 'Acknowledge Handover',
    actionName: 'aerofind_acknowledge_handover',
    form: { showButton: true },
    showInsert: false, showUpdate: true,
    condition: `current.incoming_staff == gs.getUserID() && current.getValue('handover_status') === 'pending'`,
    script: `(function acknowledge() {
    var sh = new GlideRecord('x_2317378_aerofind_shift_handover');
    if (!sh.get(current.getUniqueValue())) { return; }
    sh.setValue('acknowledged',      true);
    sh.setValue('acknowledged_date', new GlideDateTime().getValue());
    sh.setValue('handover_status',   'acknowledged');
    sh.update();
    gs.addInfoMessage('Shift handover acknowledged.');
    action.setRedirectURL(sh);
})();`,
})

UiAction({
    $id: Now.ID['match_create_release_request'],
    table: 'x_2317378_aerofind_match_record',
    name: 'Record Ownership and Prepare Release',
    actionName: 'aerofind_prepare_release',
    form: { showButton: true },
    showInsert: false,
    condition: `current.getValue('review_status') === 'accepted' && gs.hasRole('x_2317378_aerofind.staff')`,
    script: `var match = new GlideRecordSecure('x_2317378_aerofind_match_record');
if (match.get(current.getUniqueValue()) && match.getValue('review_status') === 'accepted') {
    var defaults = 'match_record=' + match.getUniqueValue() + '^lost_claim=' + match.getValue('lost_claim') + '^found_item=' + match.getValue('found_item');
    action.setRedirectURL('x_2317378_aerofind_release_request.do?sys_id=-1&sysparm_query=' + encodeURIComponent(defaults));
}`,
})
