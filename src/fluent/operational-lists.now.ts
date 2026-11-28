import '@servicenow/sdk/global'
import { Form, List, default_view } from '@servicenow/sdk/core'

List({
    table: 'x_2317378_aerofind_match_record',
    view: default_view,
    columns: [
        { element: 'number', position: 0 },
        { element: 'similarity_score', position: 1 },
        { element: 'lost_claim', position: 2 },
        { element: 'found_item', position: 3 },
        { element: 'match_method', position: 4 },
        { element: 'review_status', position: 5 },
        { element: 'sys_created_on', position: 6 },
    ],
})

List({
    table: 'x_2317378_aerofind_lost_claim',
    view: default_view,
    columns: [
        { element: 'number', position: 0 },
        { element: 'item_name', position: 1 },
        { element: 'category', position: 2 },
        { element: 'claim_status', position: 3 },
        { element: 'sys_updated_on', position: 4 },
    ],
})

Form({
    table: 'x_2317378_aerofind_lost_claim',
    view: default_view,
    sections: [
        {
            caption: 'Claim details',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { type: 'table_field', field: 'passenger' },
                        { type: 'table_field', field: 'item_name' },
                        { type: 'table_field', field: 'category' },
                        { type: 'table_field', field: 'brand' },
                        { type: 'table_field', field: 'color' },
                    ],
                    rightElements: [
                        { type: 'table_field', field: 'date_time_lost' },
                        { type: 'table_field', field: 'lost_location' },
                        { type: 'table_field', field: 'terminal' },
                        { type: 'table_field', field: 'gate_number' },
                        { type: 'table_field', field: 'flight_number' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { type: 'table_field', field: 'item_description' },
                        { type: 'table_field', field: 'unique_features' },
                        { type: 'table_field', field: 'additional_information' },
                    ],
                },
            ],
        },
        {
            caption: 'Staff tracking',
            content: [{
                layout: 'two-column',
                leftElements: [
                    { type: 'table_field', field: 'number' },
                    { type: 'table_field', field: 'claim_status' },
                ],
                rightElements: [
                    { type: 'table_field', field: 'assigned_staff' },
                    { type: 'table_field', field: 'work_notes' },
                ],
            }],
        },
    ],
})

List({
    table: 'x_2317378_aerofind_found_item',
    view: default_view,
    columns: [
        { element: 'number', position: 0 },
        { element: 'item_name', position: 1 },
        { element: 'category', position: 2 },
        { element: 'terminal', position: 3 },
        { element: 'storage_location', position: 4 },
        { element: 'item_status', position: 5 },
    ],
})

List({
    table: 'x_2317378_aerofind_release_request',
    view: default_view,
    columns: [
        { element: 'number', position: 0 },
        { element: 'lost_claim', position: 1 },
        { element: 'found_item', position: 2 },
        { element: 'supervisor', position: 3 },
        { element: 'release_status', position: 4 },
    ],
})

List({
    table: 'x_2317378_aerofind_shift_handover',
    view: default_view,
    columns: [
        { element: 'number', position: 0 },
        { element: 'incoming_staff', position: 1 },
        { element: 'related_claim', position: 2 },
        { element: 'shift_date', position: 3 },
        { element: 'priority', position: 4 },
        { element: 'handover_status', position: 5 },
    ],
})
