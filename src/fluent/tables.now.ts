/**
 * AeroFind – Intelligent Airport Lost-Property Operations System
 * Phase 2: Database Tables & Relationships
 * Scope: x_2317378_aerofind  |  SDK: @servicenow/sdk 4.14.3
 */
import '@servicenow/sdk/global'
import {
    BooleanColumn,
    DateTimeColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

// ═══════════════════════════════════════════════════════════════════════════
// TABLE 1 – Found Item  (x_2317378_aerofind_found_item)
// ═══════════════════════════════════════════════════════════════════════════
export const x_2317378_aerofind_found_item = Table({
    name:  'x_2317378_aerofind_found_item',
    label: 'Found Item',
    audit: true,
    createAccessControls: false,
    autoNumber: { prefix: 'FND', number: 1, numberOfDigits: 7 },
    schema: {
        item_name: StringColumn({ label: 'Item Name', mandatory: true, display: true, maxLength: 200 }),

        category: StringColumn({
            label: 'Category', mandatory: true, dropdown: 'dropdown_with_none',
            choices: {
                electronics:        { label: 'Electronics' },
                mobile_phones:      { label: 'Mobile Phones' },
                laptops:            { label: 'Laptops' },
                tablets:            { label: 'Tablets' },
                wallets:            { label: 'Wallets' },
                bags_backpacks:     { label: 'Bags and Backpacks' },
                luggage:            { label: 'Luggage' },
                travel_documents:   { label: 'Travel Documents' },
                clothing:           { label: 'Clothing' },
                jewelry:            { label: 'Jewelry' },
                accessories:        { label: 'Accessories' },
                keys:               { label: 'Keys' },
                others:             { label: 'Others' },
            },
        }),

        brand:       StringColumn({ label: 'Brand',  maxLength: 100 }),
        color:       StringColumn({ label: 'Color',  maxLength: 100 }),
        description: StringColumn({ label: 'Description', maxLength: 4000 }),

        found_location: StringColumn({
            label: 'Found Location', mandatory: true, dropdown: 'dropdown_with_none',
            choices: {
                terminal_1:          { label: 'Terminal 1' },
                terminal_2:          { label: 'Terminal 2' },
                arrival_area:        { label: 'Arrival Area' },
                departure_area:      { label: 'Departure Area' },
                boarding_gate:       { label: 'Boarding Gate' },
                security_checkpoint: { label: 'Security Checkpoint' },
                immigration_area:    { label: 'Immigration Area' },
                baggage_claim:       { label: 'Baggage Claim' },
                restroom:            { label: 'Restroom' },
                airport_lounge:      { label: 'Airport Lounge' },
                parking_area:        { label: 'Parking Area' },
                food_court:          { label: 'Food Court' },
                other_location:      { label: 'Other Location' },
            },
        }),

        terminal:         StringColumn({ label: 'Terminal',    maxLength: 100 }),
        gate_number:      StringColumn({ label: 'Gate Number', maxLength: 50  }),
        date_time_found:  DateTimeColumn({ label: 'Date and Time Found', mandatory: true }),

        found_by:         ReferenceColumn({ label: 'Found By',         referenceTable: 'sys_user' }),
        storage_location: StringColumn({ label: 'Storage Location', maxLength: 200 }),

        unique_features: StringColumn({ label: 'Unique Identifying Features', maxLength: 4000 }),

        item_status: StringColumn({
            label: 'Item Status', mandatory: true, default: 'available',
            dropdown: 'dropdown_without_none',
            choices: {
                available:    { label: 'Available',     sequence: 10 },
                under_review: { label: 'Under Review',  sequence: 20 },
                reserved:     { label: 'Reserved',      sequence: 30 },
                released:     { label: 'Released',      sequence: 40 },
                archived:     { label: 'Archived',      sequence: 50 },
            },
        }),

        additional_notes: StringColumn({ label: 'Additional Notes', maxLength: 4000 }),
    },
})

// ═══════════════════════════════════════════════════════════════════════════
// TABLE 2 – Lost Claim  (x_2317378_aerofind_lost_claim)
// Extends task table for workflow / approval support
// ═══════════════════════════════════════════════════════════════════════════
export const x_2317378_aerofind_lost_claim = Table({
    name:   'x_2317378_aerofind_lost_claim',
    label:  'Lost Claim',
    audit: true,
    createAccessControls: false,
    autoNumber: { prefix: 'CLM', number: 1, numberOfDigits: 7 },
    extends: 'task',
    schema: {
        passenger:       ReferenceColumn({ label: 'Passenger',       referenceTable: 'sys_user', mandatory: true }),
        passenger_name:  StringColumn({ label: 'Passenger Name',  maxLength: 200 }),
        email_address:   StringColumn({ label: 'Email Address',   maxLength: 320 }),
        contact_number:  StringColumn({ label: 'Contact Number',  maxLength: 50  }),

        item_name:   StringColumn({ label: 'Item Name',    mandatory: true, display: true, maxLength: 200 }),

        category: StringColumn({
            label: 'Category', mandatory: true, dropdown: 'dropdown_with_none',
            choices: {
                electronics:        { label: 'Electronics' },
                mobile_phones:      { label: 'Mobile Phones' },
                laptops:            { label: 'Laptops' },
                tablets:            { label: 'Tablets' },
                wallets:            { label: 'Wallets' },
                bags_backpacks:     { label: 'Bags and Backpacks' },
                luggage:            { label: 'Luggage' },
                travel_documents:   { label: 'Travel Documents' },
                clothing:           { label: 'Clothing' },
                jewelry:            { label: 'Jewelry' },
                accessories:        { label: 'Accessories' },
                keys:               { label: 'Keys' },
                others:             { label: 'Others' },
            },
        }),

        brand: StringColumn({ label: 'Brand',  maxLength: 100 }),
        color: StringColumn({ label: 'Color',  maxLength: 100 }),
        item_description:  StringColumn({ label: 'Item Description',        maxLength: 4000 }),
        unique_features:   StringColumn({ label: 'Unique Identifying Features', maxLength: 4000 }),

        lost_location: StringColumn({
            label: 'Lost Location', mandatory: true, dropdown: 'dropdown_with_none',
            choices: {
                terminal_1:          { label: 'Terminal 1' },
                terminal_2:          { label: 'Terminal 2' },
                arrival_area:        { label: 'Arrival Area' },
                departure_area:      { label: 'Departure Area' },
                boarding_gate:       { label: 'Boarding Gate' },
                security_checkpoint: { label: 'Security Checkpoint' },
                immigration_area:    { label: 'Immigration Area' },
                baggage_claim:       { label: 'Baggage Claim' },
                restroom:            { label: 'Restroom' },
                airport_lounge:      { label: 'Airport Lounge' },
                parking_area:        { label: 'Parking Area' },
                food_court:          { label: 'Food Court' },
                other_location:      { label: 'Other Location' },
            },
        }),

        terminal:        StringColumn({ label: 'Terminal',       maxLength: 100 }),
        gate_number:     StringColumn({ label: 'Gate Number',    maxLength: 50  }),
        date_time_lost:  DateTimeColumn({ label: 'Date and Time Lost', mandatory: true }),
        flight_number:   StringColumn({ label: 'Flight Number',  maxLength: 20  }),

        claim_status: StringColumn({
            label: 'Claim Status', mandatory: true, default: 'submitted',
            dropdown: 'dropdown_without_none',
            choices: {
                submitted:          { label: 'Submitted',           sequence: 10 },
                searching:          { label: 'Searching',           sequence: 20 },
                match_found:        { label: 'Match Found',         sequence: 30 },
                under_verification: { label: 'Under Verification',  sequence: 40 },
                awaiting_approval:  { label: 'Awaiting Approval',   sequence: 50 },
                approved:           { label: 'Approved',            sequence: 60 },
                rejected:           { label: 'Rejected',            sequence: 70 },
                completed:          { label: 'Completed',           sequence: 80 },
                cancelled:          { label: 'Cancelled',           sequence: 90 },
            },
        }),

        assigned_staff: ReferenceColumn({ label: 'Assigned Staff', referenceTable: 'sys_user' }),


        additional_information: StringColumn({ label: 'Additional Information', maxLength: 4000 }),
    },
})

// ═══════════════════════════════════════════════════════════════════════════
// TABLE 3 – Match Record  (x_2317378_aerofind_match_record)
// ═══════════════════════════════════════════════════════════════════════════
export const x_2317378_aerofind_match_record = Table({
    name:  'x_2317378_aerofind_match_record',
    label: 'Match Record',
    audit: true,
    createAccessControls: false,
    autoNumber: { prefix: 'MTH', number: 1, numberOfDigits: 7 },
    index: [{ unique: true, element: ['lost_claim', 'found_item'] }],
    schema: {
        lost_claim:  ReferenceColumn({ label: 'Lost Claim',  referenceTable: 'x_2317378_aerofind_lost_claim',  mandatory: true, display: true }),
        found_item:  ReferenceColumn({ label: 'Found Item',  referenceTable: 'x_2317378_aerofind_found_item',  mandatory: true }),

        similarity_score:        IntegerColumn({ label: 'Similarity Score' }),   // 0-100
        match_reason:            StringColumn({ label: 'Match Reason',            maxLength: 4000 }),
        matching_characteristics:StringColumn({ label: 'Matching Characteristics',maxLength: 4000 }),
        differences:             StringColumn({ label: 'Differences',             maxLength: 4000 }),

        match_method: StringColumn({
            label: 'Match Method', mandatory: true, dropdown: 'dropdown_with_none',
            choices: {
                rule_based:       { label: 'Rule-Based Matching'   },
                ai_description:   { label: 'AI Description Matching'},
                ai_image:         { label: 'AI Image Matching'     },
                combined_ai:      { label: 'Combined AI Matching'  },
            },
        }),

        review_status: StringColumn({
            label: 'Review Status', mandatory: true, default: 'pending',
            dropdown: 'dropdown_without_none',
            choices: {
                pending:     { label: 'Pending',     sequence: 10 },
                accepted:    { label: 'Accepted',    sequence: 20 },
                rejected:    { label: 'Rejected',    sequence: 30 },
                invalidated: { label: 'Invalidated', sequence: 40 },
                info_requested: { label: 'Info Requested', sequence: 50 },
            },
        }),

        reviewed_by:   ReferenceColumn({ label: 'Reviewed By', referenceTable: 'sys_user' }),
        review_date:   DateTimeColumn({ label: 'Review Date' }),
        review_notes:  StringColumn({ label: 'Review Notes', maxLength: 4000 }),
        information_request: StringColumn({ label: 'Passenger Information Request', maxLength: 1000 }),
    },
})

// ═══════════════════════════════════════════════════════════════════════════
// TABLE 4 – Release Request  (x_2317378_aerofind_release_request)
// ═══════════════════════════════════════════════════════════════════════════
export const x_2317378_aerofind_release_request = Table({
    name:  'x_2317378_aerofind_release_request',
    label: 'Release Request',
    audit: true,
    createAccessControls: false,
    autoNumber: { prefix: 'REL', number: 1, numberOfDigits: 7 },
    extends: 'task',
    index: [{ unique: true, element: 'active_item_key' }],
    schema: {
        active_item_key: StringColumn({ label: 'Reservation key', maxLength: 48, readOnly: true }),
        requested_by: ReferenceColumn({ label: 'Requested By', referenceTable: 'sys_user', readOnly: true }),
        match_record: ReferenceColumn({ label: 'Match Record', referenceTable: 'x_2317378_aerofind_match_record', mandatory: true, display: true }),
        found_item:   ReferenceColumn({ label: 'Found Item',   referenceTable: 'x_2317378_aerofind_found_item',   mandatory: true }),
        lost_claim:   ReferenceColumn({ label: 'Lost Claim',   referenceTable: 'x_2317378_aerofind_lost_claim',   mandatory: true }),

        ownership_verified:  BooleanColumn({ label: 'Ownership Verified', default: false }),
        verification_method: StringColumn({
            label: 'Verification Method', dropdown: 'dropdown_with_none',
            choices: {
                physical_characteristics: { label: 'Unique Physical Characteristics' },
                serial_number:            { label: 'Item Serial Number'               },
                purchase_documentation:   { label: 'Purchase Documentation'           },
                concealed_detail:         { label: 'Knowledge of Concealed Detail'    },
                other_evidence:           { label: 'Other Supporting Evidence'        },
            },
        }),

        verification_notes: StringColumn({ label: 'Verification Notes', maxLength: 4000 }),
        verified_by:        ReferenceColumn({ label: 'Verified By',    referenceTable: 'sys_user' }),
        verification_date:  DateTimeColumn({ label: 'Verification Date' }),

        supervisor: ReferenceColumn({ label: 'Supervisor', referenceTable: 'sys_user' }),
        // approval_status – native ServiceNow Approval (sysapproval_approver) wired via Flow Designer

        release_status: StringColumn({
            label: 'Release Status', mandatory: true, default: 'draft',
            dropdown: 'dropdown_without_none',
            choices: {
                draft:             { label: 'Draft',              sequence: 10 },
                awaiting_approval: { label: 'Awaiting Approval',  sequence: 20 },
                approved:          { label: 'Approved',           sequence: 30 },
                rejected:          { label: 'Rejected',           sequence: 40 },
                released:          { label: 'Released',           sequence: 50 },
                cancelled:         { label: 'Cancelled',          sequence: 60 },
            },
        }),

        release_date:          DateTimeColumn({ label: 'Release Date' }),
        released_by:           ReferenceColumn({ label: 'Released By', referenceTable: 'sys_user' }),
        recipient_confirmation:BooleanColumn({ label: 'Recipient Confirmation', default: false }),
        additional_notes:      StringColumn({ label: 'Additional Notes', maxLength: 4000 }),
    },
})

// ═══════════════════════════════════════════════════════════════════════════
// TABLE 5 – Shift Handover  (x_2317378_aerofind_shift_handover)
// ═══════════════════════════════════════════════════════════════════════════
export const x_2317378_aerofind_shift_handover = Table({
    name:  'x_2317378_aerofind_shift_handover',
    label: 'Shift Handover',
    audit: true,
    createAccessControls: false,
    autoNumber: { prefix: 'SHF', number: 1, numberOfDigits: 7 },
    schema: {
        outgoing_staff: ReferenceColumn({ label: 'Outgoing Staff', referenceTable: 'sys_user', mandatory: true, display: true }),
        incoming_staff: ReferenceColumn({ label: 'Incoming Staff', referenceTable: 'sys_user', mandatory: true }),
        related_claim:  ReferenceColumn({ label: 'Related Claim',  referenceTable: 'x_2317378_aerofind_lost_claim' }),
        shift_date:     DateTimeColumn({ label: 'Shift Date', mandatory: true }),
        pending_tasks:  StringColumn({ label: 'Pending Tasks', maxLength: 4000 }),
        handover_notes: StringColumn({ label: 'Handover Notes', maxLength: 4000 }),

        priority: StringColumn({
            label: 'Priority', default: 'medium', dropdown: 'dropdown_without_none',
            choices: {
                low:      { label: 'Low',      sequence: 10 },
                medium:   { label: 'Medium',   sequence: 20 },
                high:     { label: 'High',     sequence: 30 },
                critical: { label: 'Critical', sequence: 40 },
            },
        }),

        acknowledged:      BooleanColumn({ label: 'Acknowledged', default: false }),
        acknowledged_date: DateTimeColumn({ label: 'Acknowledged Date' }),

        handover_status: StringColumn({
            label: 'Handover Status', mandatory: true, default: 'pending',
            dropdown: 'dropdown_without_none',
            choices: {
                pending:      { label: 'Pending',      sequence: 10 },
                acknowledged: { label: 'Acknowledged', sequence: 20 },
                completed:    { label: 'Completed',    sequence: 30 },
            },
        }),
    },
})

// ═══════════════════════════════════════════════════════════════════════════
// TABLE 6 – AI Matching Log  (x_2317378_aerofind_ai_log)
// ═══════════════════════════════════════════════════════════════════════════
export const x_2317378_aerofind_ai_log = Table({
    name:  'x_2317378_aerofind_ai_log',
    label: 'AI Matching Log',
    audit: true,
    createAccessControls: false,
    autoNumber: { prefix: 'AIL', number: 1, numberOfDigits: 7 },
    schema: {
        related_claim:     ReferenceColumn({ label: 'Related Claim',      referenceTable: 'x_2317378_aerofind_lost_claim'  }),
        related_found_item:ReferenceColumn({ label: 'Related Found Item', referenceTable: 'x_2317378_aerofind_found_item'  }),
        ai_provider:       StringColumn({ label: 'AI Provider',     maxLength: 100 }),
        processing_time:   IntegerColumn({ label: 'Processing Time (ms)' }),
        matching_result:   StringColumn({ label: 'Matching Result',  maxLength: 8000 }),

        execution_status: StringColumn({
            label: 'Execution Status', mandatory: true, default: 'pending',
            dropdown: 'dropdown_without_none',
            choices: {
                pending:   { label: 'Pending'   },
                success:   { label: 'Success'   },
                failed:    { label: 'Failed'    },
                timeout:   { label: 'Timeout'   },
                skipped:   { label: 'Skipped'   },
            },
        }),

        error_message:  StringColumn({ label: 'Error Message', maxLength: 4000 }),
        execution_date: DateTimeColumn({ label: 'Execution Date' }),
    },
})
