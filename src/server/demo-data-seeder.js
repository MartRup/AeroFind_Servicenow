/**
 * AeroFind – Phase 15: Demo Data Seeder
 * Script: Run this in ServiceNow > Scripts - Background (admin only)
 * Scope:  x_2317378_aerofind
 *
 * IMPORTANT: Uses fictional data only. No real passenger PII.
 * Run once to populate demonstration records.
 */

// ── Helpers ──────────────────────────────────────────────────────────────
function dtOffset(daysAgo, hour) {
    var d = new GlideDateTime();
    d.addDaysUTC(-daysAgo);
    d.setDisplayValue(d.getDate().getValue() + ' ' + (hour < 10 ? '0' + hour : hour) + ':00:00');
    return d.getValue();
}

function insertFoundItem(data) {
    var gr = new GlideRecord('x_2317378_aerofind_found_item');
    gr.addQuery('item_name', data.item_name);
    gr.addQuery('category', data.category);
    gr.setLimit(1);
    gr.query();
    if (gr.next()) { return gr.getUniqueValue(); }
    gr.initialize();
    for (var k in data) { gr.setValue(k, data[k]); }
    return gr.insert();
}

function insertLostClaim(data) {
    var demoUserId = gs.getProperty('x_2317378_aerofind.demo.passenger', '');
    if (!/^[0-9a-f]{32}$/.test(demoUserId)) {
        gs.warn('Set the AeroFind demo passenger property to a dedicated synthetic user before seeding claims.');
        return null;
    }
    data.passenger = demoUserId;
    var gr = new GlideRecord('x_2317378_aerofind_lost_claim');
    gr.addQuery('passenger', demoUserId);
    gr.addQuery('item_name', data.item_name);
    gr.setLimit(1);
    gr.query();
    if (gr.next()) { return gr.getUniqueValue(); }
    gr.initialize();
    for (var k in data) { gr.setValue(k, data[k]); }
    return gr.insert();
}

// ── Found Items ──────────────────────────────────────────────────────────
gs.info('AeroFind Demo: Inserting found items...');

var FI_SAMSUNG = insertFoundItem({
    item_name:        'Samsung Galaxy S23',
    category:         'mobile_phones',
    brand:            'Samsung',
    color:            'Black',
    description:      'Black Samsung smartphone with a protective case and a small scratch near the camera.',
    found_location:   'terminal_1',
    terminal:         'Terminal 1',
    gate_number:      'Gate 12',
    date_time_found:  dtOffset(1, 14),
    storage_location: 'Locker A-01',
    unique_features:  'Black phone case with card holder on back. Small crack on bottom-left corner of screen. Screen lock pattern enabled.',
    item_status:      'available',
    additional_notes: 'Item was found on a seat near Gate 12 boarding area.',
});
gs.info('FI Samsung: ' + FI_SAMSUNG);

var FI_WALLET = insertFoundItem({
    item_name:        'Brown Leather Wallet',
    category:         'wallets',
    brand:            'Fossil',
    color:            'Brown',
    description:      'Brown bifold leather wallet. Contains no cash or cards.',
    found_location:   'security_checkpoint',
    terminal:         'Terminal 2',
    date_time_found:  dtOffset(2, 9),
    storage_location: 'Locker B-03',
    unique_features:  'Initials "M.R." embossed on inside flap. Blue stitching on edges.',
    item_status:      'available',
});
gs.info('FI Wallet: ' + FI_WALLET);

var FI_BACKPACK = insertFoundItem({
    item_name:        'Black Nike Backpack',
    category:         'bags_backpacks',
    brand:            'Nike',
    color:            'Black',
    description:      'Large black Nike backpack with red logo. Found near baggage claim carousel 3.',
    found_location:   'baggage_claim',
    terminal:         'Terminal 1',
    date_time_found:  dtOffset(3, 11),
    storage_location: 'Locker A-05',
    unique_features:  'Red Nike swoosh logo. White scuff mark on bottom-left corner. Yellow luggage tag attached to zipper.',
    item_status:      'available',
});
gs.info('FI Backpack: ' + FI_BACKPACK);

var FI_LAPTOP = insertFoundItem({
    item_name:        'Apple MacBook Pro 14-inch',
    category:         'laptops',
    brand:            'Apple',
    color:            'Silver',
    description:      'Silver MacBook Pro 14-inch laptop in a grey sleeve case.',
    found_location:   'airport_lounge',
    terminal:         'Terminal 2',
    date_time_found:  dtOffset(0, 16),
    storage_location: 'Locker C-01',
    unique_features:  'Grey neoprene sleeve. Blue cable organizer attached. Sticker of Philippine flag on bottom-right of lid.',
    item_status:      'available',
});
gs.info('FI Laptop: ' + FI_LAPTOP);

var FI_KEYS = insertFoundItem({
    item_name:        'Car Keys with Fob',
    category:         'keys',
    brand:            'Toyota',
    color:            'Black',
    description:      'Toyota car key with black fob. Found at restroom near departure area.',
    found_location:   'restroom',
    terminal:         'Terminal 1',
    date_time_found:  dtOffset(1, 8),
    storage_location: 'Locker A-02',
    unique_features:  'Toyota keychain with two additional door keys and a small bottle opener.',
    item_status:      'available',
});
gs.info('FI Keys: ' + FI_KEYS);

var FI_PASSPORT = insertFoundItem({
    item_name:        'Travel Document Pouch',
    category:         'travel_documents',
    brand:            '',
    color:            'Blue',
    description:      'Blue fabric travel document organizer. Contains boarding pass stubs only.',
    found_location:   'immigration_area',
    terminal:         'Terminal 1',
    date_time_found:  dtOffset(0, 10),
    storage_location: 'Locker A-03',
    unique_features:  'Blue pouch with airport lounge pass holder on front. Boarding pass stub visible.',
    item_status:      'available',
});

var FI_LUGGAGE = insertFoundItem({
    item_name:        'Hard Shell Luggage 24-inch',
    category:         'luggage',
    brand:            'Samsonite',
    color:            'Red',
    description:      'Red hard-shell Samsonite 24-inch rolling luggage.',
    found_location:   'baggage_claim',
    terminal:         'Terminal 2',
    date_time_found:  dtOffset(4, 13),
    storage_location: 'Oversized Storage Room 1',
    unique_features:  'Red with silver zipper pulls. Bright yellow ribbon tied to handle. TSA lock set to 3-7-8.',
    item_status:      'available',
});

// ── Lost Claims ──────────────────────────────────────────────────────────
gs.info('AeroFind Demo: Inserting lost claims...');

var LC_SAMSUNG = insertLostClaim({
    passenger_name:    'Juan Dela Cruz',
    email_address:     'juan.delacruz@example.com',
    contact_number:    '+63-917-555-0101',
    item_name:         'Samsung Galaxy S23',
    category:          'mobile_phones',
    brand:             'Samsung',
    color:             'Black',
    item_description:  'Missing black Samsung phone with a protective case and a scratch near the camera.',
    unique_features:   'Black case with card holder on back. Small scratch near camera. I had a photo wallpaper of my family.',
    lost_location:     'terminal_1',
    terminal:          'Terminal 1',
    gate_number:       'Gate 12',
    date_time_lost:    dtOffset(1, 13),
    flight_number:     'PR201',
    claim_status:      'submitted',
    priority:          '2',
    additional_information: 'I was sitting near Gate 12 waiting for boarding. I placed the phone on the seat and forgot it.',
});
gs.info('LC Samsung: ' + LC_SAMSUNG);

var LC_WALLET = insertLostClaim({
    passenger_name:    'Maria Santos',
    email_address:     'maria.santos@example.com',
    contact_number:    '+63-928-555-0202',
    item_name:         'Brown Leather Wallet',
    category:          'wallets',
    brand:             'Fossil',
    color:             'Brown',
    item_description:  'Brown bifold leather Fossil wallet. Lost it at the security checkpoint.',
    unique_features:   'My initials MR are embossed inside. Contains my employee ID and two blue credit cards.',
    lost_location:     'security_checkpoint',
    terminal:          'Terminal 2',
    date_time_lost:    dtOffset(2, 8),
    claim_status:      'submitted',
    priority:          '2',
});
gs.info('LC Wallet: ' + LC_WALLET);

var LC_LAPTOP = insertLostClaim({
    passenger_name:    'Carlo Reyes',
    email_address:     'carlo.reyes@example.com',
    contact_number:    '+63-915-555-0303',
    item_name:         'MacBook Pro Laptop',
    category:          'laptops',
    brand:             'Apple',
    color:             'Silver',
    item_description:  'Silver Apple MacBook Pro 14 inch, left at the lounge.',
    unique_features:   'Grey sleeve case. Philippine flag sticker on lid. Work stickers on the palm rest.',
    lost_location:     'airport_lounge',
    terminal:          'Terminal 2',
    date_time_lost:    dtOffset(0, 15),
    claim_status:      'submitted',
    priority:          '1',
    additional_information: 'Contains confidential work files. Please contact me immediately.',
});
gs.info('LC Laptop: ' + LC_LAPTOP);

// Non-matching claim (category mismatch example)
var LC_HEADPHONES = insertLostClaim({
    passenger_name:    'Ana Lim',
    email_address:     'ana.lim@example.com',
    contact_number:    '+63-999-555-0404',
    item_name:         'Sony WH-1000XM5 Headphones',
    category:          'electronics',
    brand:             'Sony',
    color:             'White',
    item_description:  'White Sony over-ear noise cancelling headphones in original case.',
    unique_features:   'White color. Left ear cup has a small pen mark. Case has airline tag.',
    lost_location:     'boarding_gate',
    terminal:          'Terminal 1',
    date_time_lost:    dtOffset(2, 10),
    claim_status:      'submitted',
    priority:          '3',
});
gs.info('LC Headphones (no match expected): ' + LC_HEADPHONES);

gs.info('AeroFind Demo: All demo records inserted successfully.');
gs.info('Found Items: Samsung=' + FI_SAMSUNG + ', Wallet=' + FI_WALLET + ', Backpack=' + FI_BACKPACK + ', Laptop=' + FI_LAPTOP);
gs.info('Lost Claims: Samsung=' + LC_SAMSUNG + ', Wallet=' + LC_WALLET + ', Laptop=' + LC_LAPTOP);
gs.info('The AeroFindMatcher async business rules will generate match records automatically.');
