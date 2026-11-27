/**
 * AeroFind – Phase 3: Roles & Access Control
 * Scope: x_2317378_aerofind
 */
import '@servicenow/sdk/global'
import { Acl, Role } from '@servicenow/sdk/core'

// ── Role Definitions ────────────────────────────────────────────────────────
export const aerofind_passenger  = Role({ name: 'x_2317378_aerofind.passenger'  })
export const aerofind_staff      = Role({ name: 'x_2317378_aerofind.staff'      })
export const aerofind_supervisor = Role({ name: 'x_2317378_aerofind.supervisor', containsRoles: [aerofind_staff] })
export const aerofind_admin      = Role({ name: 'x_2317378_aerofind.admin', containsRoles: [aerofind_supervisor] })

// ════════════════════════════════════════════════════════════════════════════
// FOUND ITEM ACLs
// ════════════════════════════════════════════════════════════════════════════
Acl({
    $id: Now.ID['found_item_create'],
    type: 'record', table: 'x_2317378_aerofind_found_item', operation: 'create',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})
Acl({
    $id: Now.ID['found_item_read'],
    type: 'record', table: 'x_2317378_aerofind_found_item', operation: 'read',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})
Acl({
    $id: Now.ID['found_item_write'],
    type: 'record', table: 'x_2317378_aerofind_found_item', operation: 'write',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})
Acl({
    $id: Now.ID['found_item_delete'],
    type: 'record', table: 'x_2317378_aerofind_found_item', operation: 'delete',
    script: 'answer = gs.hasRole("x_2317378_aerofind.admin");',
})

// Field-level ACL: protect unique_features from passengers
Acl({
    $id: Now.ID['found_item_unique_features_read'],
    type: 'record', table: 'x_2317378_aerofind_found_item',
    field: 'unique_features', operation: 'read',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})

// ════════════════════════════════════════════════════════════════════════════
// LOST CLAIM ACLs
// ════════════════════════════════════════════════════════════════════════════
Acl({
    $id: Now.ID['lost_claim_create'],
    type: 'record', table: 'x_2317378_aerofind_lost_claim', operation: 'create',
    roles: [aerofind_passenger, aerofind_staff, aerofind_supervisor, aerofind_admin],
})
Acl({
    $id: Now.ID['lost_claim_read'],
    type: 'record', table: 'x_2317378_aerofind_lost_claim', operation: 'read',
    // Passengers can only read their own claims – enforced via script
    script: `answer = gs.hasRole('x_2317378_aerofind.staff') ||
                      gs.hasRole('x_2317378_aerofind.supervisor') ||
                      gs.hasRole('x_2317378_aerofind.admin') ||
                      (gs.hasRole('x_2317378_aerofind.passenger') && current.getValue('passenger') === gs.getUserID());`,
})
Acl({
    $id: Now.ID['lost_claim_write'],
    type: 'record', table: 'x_2317378_aerofind_lost_claim', operation: 'write',
    // Passengers may only update their own open claims
    script: `answer = gs.hasRole('x_2317378_aerofind.staff') ||
                      gs.hasRole('x_2317378_aerofind.supervisor') ||
                      gs.hasRole('x_2317378_aerofind.admin') ||
                      (gs.hasRole('x_2317378_aerofind.passenger') &&
                       current.getValue('passenger') === gs.getUserID() &&
                       ['completed', 'cancelled'].indexOf(current.getValue('claim_status')) === -1);`,
})
// Passenger updates are limited to the additional information field.
Acl({
    $id: Now.ID['lost_claim_staff_fields_write'],
    type: 'record', table: 'x_2317378_aerofind_lost_claim', field: '*', operation: 'write',
    roles: [aerofind_staff],
})
Acl({
    $id: Now.ID['lost_claim_additional_info_write'],
    type: 'record', table: 'x_2317378_aerofind_lost_claim', field: 'additional_information', operation: 'write',
    roles: [aerofind_passenger, aerofind_staff],
})
Acl({
    $id: Now.ID['lost_claim_private_notes_read'],
    type: 'record', table: 'x_2317378_aerofind_lost_claim', field: 'work_notes', operation: 'read',
    roles: [aerofind_staff],
})

Acl({
    $id: Now.ID['lost_claim_delete'],
    type: 'record', table: 'x_2317378_aerofind_lost_claim', operation: 'delete',
    script: 'answer = gs.hasRole("x_2317378_aerofind.admin");',
})

// ════════════════════════════════════════════════════════════════════════════
// MATCH RECORD ACLs
// ════════════════════════════════════════════════════════════════════════════
Acl({
    $id: Now.ID['match_record_create'],
    type: 'record', table: 'x_2317378_aerofind_match_record', operation: 'create',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})
Acl({
    $id: Now.ID['match_record_read'],
    type: 'record', table: 'x_2317378_aerofind_match_record', operation: 'read',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})
Acl({
    $id: Now.ID['match_record_write'],
    type: 'record', table: 'x_2317378_aerofind_match_record', operation: 'write',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})

// ════════════════════════════════════════════════════════════════════════════
// RELEASE REQUEST ACLs
// ════════════════════════════════════════════════════════════════════════════
Acl({
    $id: Now.ID['release_request_create'],
    type: 'record', table: 'x_2317378_aerofind_release_request', operation: 'create',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})
Acl({
    $id: Now.ID['release_request_read'],
    type: 'record', table: 'x_2317378_aerofind_release_request', operation: 'read',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})
Acl({
    $id: Now.ID['release_request_write'],
    type: 'record', table: 'x_2317378_aerofind_release_request', operation: 'write',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})
// Approval fields – supervisor only
Acl({
    $id: Now.ID['release_request_approve_field'],
    type: 'record', table: 'x_2317378_aerofind_release_request',
    field: 'release_status', operation: 'write',
    roles: [aerofind_supervisor],
})

// ════════════════════════════════════════════════════════════════════════════
// SHIFT HANDOVER ACLs
// ════════════════════════════════════════════════════════════════════════════
Acl({
    $id: Now.ID['shift_handover_create'],
    type: 'record', table: 'x_2317378_aerofind_shift_handover', operation: 'create',
    roles: [aerofind_staff, aerofind_supervisor, aerofind_admin],
})
Acl({
    $id: Now.ID['shift_handover_read'],
    type: 'record', table: 'x_2317378_aerofind_shift_handover', operation: 'read',
    script: `answer = gs.hasRole('x_2317378_aerofind.supervisor') ||
                      gs.hasRole('x_2317378_aerofind.admin') ||
                      (gs.hasRole('x_2317378_aerofind.staff') &&
                       (current.outgoing_staff == gs.getUserID() || current.incoming_staff == gs.getUserID()));`,
})
Acl({
    $id: Now.ID['shift_handover_write'],
    type: 'record', table: 'x_2317378_aerofind_shift_handover', operation: 'write',
    script: `answer = gs.hasRole('x_2317378_aerofind.supervisor') ||
                      gs.hasRole('x_2317378_aerofind.admin') ||
                      (gs.hasRole('x_2317378_aerofind.staff') &&
                       (current.outgoing_staff == gs.getUserID() || current.incoming_staff == gs.getUserID()));`,
})

// ════════════════════════════════════════════════════════════════════════════
// AI LOG ACLs (read-only for staff; write via elevated script include)
// ════════════════════════════════════════════════════════════════════════════
Acl({
    $id: Now.ID['ai_log_read'],
    type: 'record', table: 'x_2317378_aerofind_ai_log', operation: 'read',
    roles: [aerofind_admin],
})
Acl({
    $id: Now.ID['ai_log_write'],
    type: 'record', table: 'x_2317378_aerofind_ai_log', operation: 'write',
    script: 'answer = gs.hasRole("x_2317378_aerofind.admin");',
})
