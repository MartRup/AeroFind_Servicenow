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
:root {
  color-scheme: light;
  --ink: #122339;
  --muted: #506278;
  --navy: #0f172a;
  --surface: #ffffff;
  --canvas: #f8fafc;
  --line: #cfdae6;
  --action: #0369a1;
  --action-hover: #075985;
  --wash: #ecf6fc;
  --focus: #0369a1;
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; color: var(--ink); background: var(--canvas); font: 1rem/1.5 system-ui, -apple-system, sans-serif; }
::selection { background: #c8e9fb; color: var(--navy); }
a { color: var(--action-hover); text-underline-offset: .2em; }
a:focus-visible { outline: 3px solid var(--focus); outline-offset: 4px; }
.skip-link { position: absolute; z-index: 1; top: .75rem; left: .75rem; padding: .625rem 1rem; background: var(--surface); transform: translateY(-180%); }
.skip-link:focus { transform: translateY(0); }
.frame { max-width: 79rem; margin: 0 auto; padding-inline: 1rem; }
.masthead { background: var(--navy); color: #fff; }
.masthead .frame { display: flex; align-items: center; gap: 1rem; min-height: 3.5rem; }
.brand { display: inline-flex; align-items: center; min-height: 2.75rem; color: #fff; font-size: 1.25rem; font-weight: 740; letter-spacing: -.025em; text-decoration: none; }
.brand:focus-visible { outline-color: #7dd3fc; }
.page-heading { margin: 0; font-size: 2rem; line-height: 1.12; letter-spacing: -.035em; }
.subtitle { margin: .6rem 0 0; max-width: 63ch; color: var(--muted); }
.button { display: inline-flex; align-items: center; justify-content: center; min-height: 2.75rem; padding: .55rem .9rem; border: 1px solid var(--line); border-radius: .45rem; background: var(--surface); font-size: .9rem; font-weight: 650; text-decoration: none; }
.button:hover { border-color: var(--action); background: var(--wash); }
.button-primary { color: #fff; background: var(--action); border-color: var(--action); }
.button-primary:hover { color: #fff; background: var(--action-hover); }
@media (min-width: 48rem) {
  .frame { padding-inline: 2rem; }
  .page-heading { font-size: 2.5rem; }
}

.desk { padding-block: 2rem 3rem; }
.desk-intro { padding-bottom: 1.25rem; border-bottom: 2px solid var(--navy); }
.desk-actions { list-style: none; margin: 0; padding: 0; }
.desk-action { display: grid; gap: .7rem; align-items: center; padding: 1rem 0; border-bottom: 1px solid var(--line); }
.desk-action h2 { margin: 0; font-size: 1.15rem; line-height: 1.25; }
.desk-action p { margin: .35rem 0 0; color: var(--muted); }
.desk-action .button { justify-self: start; }
.match-note { margin: 1.4rem 0 0; max-width: 70ch; color: var(--muted); font-size: .9rem; }
@media (min-width: 48rem) {
  .desk { padding-block: 2.5rem 4rem; }
  .desk-intro, .desk-actions { max-width: 64rem; }
  .desk-action { grid-template-columns: minmax(0, 1fr) auto; gap: 1.5rem; padding-block: 1.1rem; }
}
</style>
</head>
<body>
<a class="skip-link" href="#main-content">Skip to content</a>
<header class="masthead">
  <div class="frame"><a class="brand" href="/x_2317378_aerofind_desk.do">AeroFind</a></div>
</header>
<main id="main-content" class="frame desk" tabindex="-1">
  <header class="desk-intro">
    <h1 class="page-heading">Lost Property Desk</h1>
    <p class="subtitle">Log reports, track items in custody, and review possible matches before arranging a return.</p>
  </header>
  <ul class="desk-actions">
    <li class="desk-action">
      <div><h2>Lost reports</h2><p>Log the passenger’s description and where they last saw the item.</p></div>
      <a class="button button-primary" href="/x_2317378_aerofind_property.do?sys_id=-1&amp;sysparm_query=report_type%3Dlost">Log lost report</a>
    </li>
    <li class="desk-action">
      <div><h2>Found items</h2><p>Record where an item was picked up and where it is stored.</p></div>
      <a class="button" href="/x_2317378_aerofind_property.do?sys_id=-1&amp;sysparm_query=report_type%3Dfound">Log found item</a>
    </li>
    <li class="desk-action">
      <div><h2>Review queue</h2><p>Open a report to find possible matches and record the handoff.</p></div>
      <a class="button" href="/x_2317378_aerofind_property_list.do?sysparm_query=statusINopen%2Creview">Open review queue</a>
    </li>
  </ul>
  <p class="match-note">Match suggestions use the same category and terminal and dates up to three days apart. Confirm identifying details before releasing property.</p>
</main>
</body>
</html>
</j:jelly>`,
})
