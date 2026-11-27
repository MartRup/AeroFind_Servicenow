import '@servicenow/sdk/global'
import { Acl, BusinessRule, DateColumn, List, Role, StringColumn, Table, UiAction, UiPage, default_view } from '@servicenow/sdk/core'

export const agent = Role({ name: 'x_2317378_aerofind.agent' })

export const x_2317378_aerofind_property = Table({
    name: 'x_2317378_aerofind_property',
    label: 'Property Report',
    schema: {
        item: StringColumn({ label: 'Item', mandatory: true, display: true, maxLength: 120 }),
        report_type: StringColumn({ label: 'Report type', mandatory: true, dropdown: 'dropdown_with_none', choices: {
            lost: { label: 'Lost report' }, found: { label: 'Found item' },
        } }),
        category: StringColumn({ label: 'Category', mandatory: true, dropdown: 'dropdown_with_none', choices: {
            bag: { label: 'Bag or luggage' }, electronics: { label: 'Electronics' },
            clothing: { label: 'Clothing' }, documents: { label: 'Documents' }, other: { label: 'Other' },
        } }),
        terminal: StringColumn({ label: 'Terminal', mandatory: true, dropdown: 'dropdown_with_none', choices: {
            t1: { label: 'Terminal 1' }, t2: { label: 'Terminal 2' }, other: { label: 'Other airport area' },
        } }),
        event_date: DateColumn({ label: 'Lost or found date', mandatory: true }),
        location_detail: StringColumn({ label: 'Gate or location', maxLength: 120 }),
        details: StringColumn({ label: 'Identifying details', maxLength: 1000 }),
        custody: StringColumn({ label: 'Storage location or custody notes', maxLength: 1000 }),
        handoff_notes: StringColumn({ label: 'Return handoff notes', maxLength: 1000 }),
        status: StringColumn({ label: 'Status', mandatory: true, default: 'open', dropdown: 'dropdown_without_none', choices: {
            open: { label: 'Open', sequence: 10 }, review: { label: 'In review', sequence: 20 },
            returned: { label: 'Returned', sequence: 30 }, closed: { label: 'Closed', sequence: 40 },
        } }),
    },
})

Acl({ $id: Now.ID['property_create'], type: 'record', table: 'x_2317378_aerofind_property', operation: 'create', roles: [agent] })
Acl({ $id: Now.ID['property_read'], type: 'record', table: 'x_2317378_aerofind_property', operation: 'read', roles: [agent] })
Acl({ $id: Now.ID['property_write'], type: 'record', table: 'x_2317378_aerofind_property', operation: 'write', roles: [agent] })
Acl({ $id: Now.ID['property_delete'], type: 'record', table: 'x_2317378_aerofind_property', operation: 'delete', script: 'answer = gs.hasRole("admin");' })

List({
    table: 'x_2317378_aerofind_property', view: default_view,
    columns: [
        { element: 'item', position: 0 }, { element: 'report_type', position: 1 },
        { element: 'category', position: 2 }, { element: 'terminal', position: 3 },
        { element: 'event_date', position: 4 }, { element: 'status', position: 5 },
    ],
})

BusinessRule({
    $id: Now.ID['require_handoff'], name: 'Require handoff notes before return',
    table: 'x_2317378_aerofind_property', when: 'before', action: ['insert', 'update'],
    script: `(function executeRule(current) {
        if (current.getValue('status') === 'returned' && !String(current.getValue('handoff_notes') || '').trim()) {
            gs.addErrorMessage('Enter Return handoff notes before marking this item Returned.');
            current.setAbortAction(true);
        }
    })(current);`,
})

UiAction({
    $id: Now.ID['review_candidates'], table: 'x_2317378_aerofind_property',
    name: 'Find possible matches', actionName: 'aerofind_find_candidates',
    form: { showButton: true }, showInsert: false, showUpdate: true,
    condition: `current.getValue('status') === 'open' || current.getValue('status') === 'review'`,
    script: `(function findCandidates() {
        var source = new GlideRecordSecure('x_2317378_aerofind_property');
        if (!source.get(current.getUniqueValue())) {
            return;
        }
        var type = source.getValue('report_type');
        var category = source.getValue('category');
        var terminal = source.getValue('terminal');
        var date = source.getValue('event_date');
        if ((type !== 'lost' && type !== 'found') || !category || !terminal || !date) {
            gs.addErrorMessage('Save the report type, category, terminal and date before searching.');
            action.setRedirectURL(source);
            return;
        }
        var start = new GlideDateTime(date + ' 00:00:00');
        var end = new GlideDateTime(date + ' 00:00:00');
        start.addDaysUTC(-3);
        end.addDaysUTC(3);
        var candidates = new GlideRecordSecure('x_2317378_aerofind_property');
        candidates.addQuery('report_type', type === 'lost' ? 'found' : 'lost');
        candidates.addQuery('category', category);
        candidates.addQuery('terminal', terminal);
        candidates.addQuery('event_date', '>=', start.getDate().getValue());
        candidates.addQuery('event_date', '<=', end.getDate().getValue());
        candidates.addQuery('status', 'IN', 'open,review');
        candidates.orderByDesc('event_date');
        gs.addInfoMessage('Possible matches share the category and terminal and are within three days. Verify identifying details before releasing an item.');
        action.setRedirectURL('x_2317378_aerofind_property_list.do?sysparm_query=' + encodeURIComponent(candidates.getEncodedQuery()));
    })();`,
})

Acl({
    $id: Now.ID['desk_access'], type: 'ui_page', name: 'x_2317378_aerofind_desk',
    operation: 'execute', roles: [agent],
})

UiPage({
    $id: Now.ID['desk_page'], endpoint: 'x_2317378_aerofind_desk.do', direct: true,
    description: 'AeroFind airport lost-property operations desk',
    html: `<?xml version="1.0" encoding="utf-8" ?>
<j:jelly trim="false" xmlns:j="jelly:core" xmlns:g="glide">
<html lang="en">
<head>
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>AeroFind | Lost Property Desk</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#edf2f3;color:#172e36;font:16px system-ui,sans-serif}main{max-width:1100px;margin:auto;padding:40px 24px 64px}header{background:#102e37;color:#fff;border-radius:22px;padding:clamp(28px,7vw,70px);border-bottom:6px solid #78dfb5}header p:first-child{color:#a5f2d0;font-size:18px;font-weight:700;margin:0}h1{font-size:clamp(38px,7vw,76px);line-height:1.02;letter-spacing:-.055em;margin:18px 0}header p:last-child{color:#d3e8e8;max-width:49ch;line-height:1.6;margin-bottom:0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px;margin-top:24px}.card{background:#fff;border:1px solid #cddcdc;border-radius:16px;padding:24px;display:flex;flex-direction:column;align-items:flex-start}.card h2{margin:0;font-size:21px}.card p{color:#425a61;line-height:1.5;flex:1}.card a{display:inline-block;background:#156047;color:#fff;border-radius:8px;padding:11px 16px;text-decoration:none;font-weight:700}.card a:hover{background:#0b4633}a:focus-visible{outline:3px solid #0d625a;outline-offset:4px}.hint{margin:26px 0 0;color:#425a61;line-height:1.6}
</style>
</head>
<body><main>
<header><p>AeroFind</p><h1>Lost Property Desk</h1><p>Log reports, track items in custody and review possible matches before arranging a return.</p></header>
<div class="grid">
<section class="card"><h2>Lost reports</h2><p>Log the passenger’s description and where they last saw the item.</p><a href="/x_2317378_aerofind_property.do?sys_id=-1&amp;sysparm_query=report_type%3Dlost">Log lost report</a></section>
<section class="card"><h2>Found items</h2><p>Record where an item was picked up and where it is stored.</p><a href="/x_2317378_aerofind_property.do?sys_id=-1&amp;sysparm_query=report_type%3Dfound">Log found item</a></section>
<section class="card"><h2>Review queue</h2><p>Open a report to find possible matches and record the handoff.</p><a href="/x_2317378_aerofind_property_list.do?sysparm_query=statusINopen%2Creview">Open review queue</a></section>
</div>
<p class="hint">Match suggestions use the same category and terminal and dates up to three days apart. Confirm identifying details before releasing property.</p>
</main></body>
</html>
</j:jelly>`,
})
