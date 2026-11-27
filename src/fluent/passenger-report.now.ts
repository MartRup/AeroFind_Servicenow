import '@servicenow/sdk/global'
import {
    CatalogItemRecordProducer,
    Record,
    DateTimeVariable,
    MultiLineTextVariable,
    SelectBoxVariable,
    SingleLineTextVariable,
} from '@servicenow/sdk/core'
import { aerofind_passenger, aerofind_staff } from './roles.now'

const passengerCatalog = Record({
    $id: Now.ID['aerofind_passenger_catalog'],
    table: 'sc_catalog',
    data: { title: 'AeroFind', active: true },
})

const claimsCategory = Record({
    $id: Now.ID['aerofind_passenger_category'],
    table: 'sc_category',
    data: { title: 'Lost property', sc_catalog: passengerCatalog, active: true },
})

CatalogItemRecordProducer({
    $id: Now.ID['aerofind_passenger_report'],
    table: 'x_2317378_aerofind_lost_claim',
    name: 'Report an item lost at the airport',
    shortDescription: 'Tell the AeroFind desk what you lost and where you last had it.',
    roles: [aerofind_passenger, aerofind_staff],
    catalogs: [passengerCatalog],
    categories: [claimsCategory],
    redirectUrl: 'generatedRecord',
    variables: {
        item_name: SingleLineTextVariable({ question: 'What did you lose?', exampleText: 'Black carry-on suitcase', order: 100, mandatory: true, mapToField: true, field: 'item_name' }),
        category: SelectBoxVariable({ question: 'Item category', order: 200, mandatory: true, includeNone: true, choiceTable: 'x_2317378_aerofind_lost_claim', choiceField: 'category', mapToField: true, field: 'category' }),
        date_time_lost: DateTimeVariable({ question: 'When did you last have the item?', order: 300, mandatory: true, mapToField: true, field: 'date_time_lost' }),
        lost_location: SelectBoxVariable({ question: 'Where did you last have the item?', order: 400, mandatory: true, includeNone: true, choiceTable: 'x_2317378_aerofind_lost_claim', choiceField: 'lost_location', mapToField: true, field: 'lost_location' }),
        terminal: SingleLineTextVariable({ question: 'Terminal', order: 500, mapToField: true, field: 'terminal' }),
        gate_number: SingleLineTextVariable({ question: 'Gate number, if known', exampleText: 'Gate 12', order: 600, mapToField: true, field: 'gate_number' }),
        brand: SingleLineTextVariable({ question: 'Brand', order: 700, mapToField: true, field: 'brand' }),
        color: SingleLineTextVariable({ question: 'Color', order: 800, mapToField: true, field: 'color' }),
        item_description: MultiLineTextVariable({ question: 'Describe the item', showHelp: true, helpText: 'Include size, material, or markings. Leave out contact details and ID numbers.', order: 900, mandatory: true, mapToField: true, field: 'item_description' }),
        unique_features: MultiLineTextVariable({ question: 'Owner-only details', showHelp: true, helpText: 'Describe a concealed mark or feature the desk can use to verify ownership.', order: 1000, mapToField: true, field: 'unique_features' }),
        flight_number: SingleLineTextVariable({ question: 'Flight number, if known', order: 1100, mapToField: true, field: 'flight_number' }),
    },
    script: `current.setValue('passenger', gs.getUserID());`,
})
