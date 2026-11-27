import '@servicenow/sdk/global'
import { List, default_view } from '@servicenow/sdk/core'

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
