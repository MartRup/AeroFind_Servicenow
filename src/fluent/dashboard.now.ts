/**
 * AeroFind – Phase 11: Dashboard UI Page
 * Scope: x_2317378_aerofind  |  SDK: @servicenow/sdk 4.14.3
 *
 * This Jelly-based UiPage renders the AeroFind Operations Dashboard.
 * All KPI metrics are calculated live from GlideAggregate queries.
 * No hardcoded values.
 */
import '@servicenow/sdk/global'
import { Acl, UiPage } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['dashboard_access'],
    type: 'ui_page', name: 'x_2317378_aerofind_dashboard',
    operation: 'execute',
    script: `answer = gs.hasRole('x_2317378_aerofind.staff') ||
                      gs.hasRole('x_2317378_aerofind.supervisor') ||
                      gs.hasRole('x_2317378_aerofind.admin');`,
})

UiPage({
    $id: Now.ID['dashboard_page'],
    endpoint: 'x_2317378_aerofind_dashboard.do',
    direct: true,
    description: 'AeroFind – Airport Lost Property Operations Dashboard',
    html: `<?xml version="1.0" encoding="utf-8" ?>
<j:jelly trim="false" xmlns:j="jelly:core" xmlns:g="glide">
<g:evaluate var="jvar_total_found" jelly="true">
    var ga=new GlideAggregate('x_2317378_aerofind_found_item');
    ga.addAggregate('COUNT');ga.query();
    ga.next()?ga.getAggregate('COUNT'):'0';
</g:evaluate>
<g:evaluate var="jvar_available" jelly="true">
    var ga=new GlideAggregate('x_2317378_aerofind_found_item');
    ga.addQuery('item_status','available');
    ga.addAggregate('COUNT');ga.query();
    ga.next()?ga.getAggregate('COUNT'):'0';
</g:evaluate>
<g:evaluate var="jvar_total_claims" jelly="true">
    var ga=new GlideAggregate('x_2317378_aerofind_lost_claim');
    ga.addQuery('claim_status','!=','cancelled');
    ga.addAggregate('COUNT');ga.query();
    ga.next()?ga.getAggregate('COUNT'):'0';
</g:evaluate>
<g:evaluate var="jvar_pending_claims" jelly="true">
    var ga=new GlideAggregate('x_2317378_aerofind_lost_claim');
    ga.addQuery('claim_status','NOT IN','completed,cancelled');
    ga.addAggregate('COUNT');ga.query();
    ga.next()?ga.getAggregate('COUNT'):'0';
</g:evaluate>
<g:evaluate var="jvar_potential_matches" jelly="true">
    var ga=new GlideAggregate('x_2317378_aerofind_match_record');
    ga.addQuery('review_status','pending');
    ga.addAggregate('COUNT');ga.query();
    ga.next()?ga.getAggregate('COUNT'):'0';
</g:evaluate>
<g:evaluate var="jvar_pending_verify" jelly="true">
    var ga=new GlideAggregate('x_2317378_aerofind_lost_claim');
    ga.addQuery('claim_status','under_verification');
    ga.addAggregate('COUNT');ga.query();
    ga.next()?ga.getAggregate('COUNT'):'0';
</g:evaluate>
<g:evaluate var="jvar_pending_approval" jelly="true">
    var ga=new GlideAggregate('x_2317378_aerofind_release_request');
    ga.addQuery('release_status','awaiting_approval');
    ga.addAggregate('COUNT');ga.query();
    ga.next()?ga.getAggregate('COUNT'):'0';
</g:evaluate>
<g:evaluate var="jvar_returned" jelly="true">
    var ga=new GlideAggregate('x_2317378_aerofind_found_item');
    ga.addQuery('item_status','released');
    ga.addAggregate('COUNT');ga.query();
    ga.next()?ga.getAggregate('COUNT'):'0';
</g:evaluate>
<g:evaluate var="jvar_pending_handovers" jelly="true">
    var ga=new GlideAggregate('x_2317378_aerofind_shift_handover');
    ga.addQuery('handover_status','pending');
    ga.addAggregate('COUNT');ga.query();
    ga.next()?ga.getAggregate('COUNT'):'0';
</g:evaluate>
<g:evaluate var="jvar_completed_claims" jelly="true">
    var ga=new GlideAggregate('x_2317378_aerofind_lost_claim');
    ga.addQuery('claim_status','completed');
    ga.addAggregate('COUNT');ga.query();
    ga.next()?ga.getAggregate('COUNT'):'0';
</g:evaluate>
<html lang="en">
<head>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>AeroFind | Operations Dashboard</title>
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

.section-nav { background: var(--surface); border-bottom: 1px solid var(--line); }
.nav-links { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 .55rem; }
.nav-links a { display: flex; align-items: center; min-height: 2.75rem; padding: .3rem .25rem; border-bottom: 2px solid transparent; color: var(--muted); font-size: .85rem; font-weight: 650; text-decoration: none; }
.nav-links a:hover, .nav-links a[aria-current="page"] { color: var(--action-hover); border-color: var(--action); }
.dashboard { padding-block: 1.5rem 3rem; }
.dashboard-intro { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; }
.actions { display: flex; flex-wrap: wrap; gap: .5rem; }
.work-summary { margin-bottom: 1.5rem; padding: .95rem; background: var(--wash); border: 1px solid #c8e0ef; border-radius: .75rem; }
h2 { margin: 0; font-size: 1.15rem; line-height: 1.3; letter-spacing: -.015em; }
.summary-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .2rem .75rem; margin: .5rem 0 0; padding: 0; list-style: none; }
.summary-link { display: flex; flex-direction: column; justify-content: center; min-height: 3.5rem; padding: .35rem .35rem; border-radius: .35rem; color: var(--ink); text-decoration: none; }
.summary-link:hover { background: #dceef8; }
.metric-value { font-size: 1.55rem; line-height: 1.12; font-weight: 750; font-variant-numeric: tabular-nums; }
.metric-label { margin-top: .18rem; color: var(--muted); font-size: .84rem; font-weight: 620; }
.section-grid { display: grid; gap: 1rem; margin-bottom: 1rem; }
.queue { min-width: 0; border: 1px solid var(--line); border-radius: .75rem; background: var(--surface); }
.queue-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .15rem .7rem; padding: .6rem .85rem .45rem; }
.queue-heading > a, .utility a { display: inline-flex; align-items: center; min-height: 2.75rem; font-size: .85rem; font-weight: 650; }
.table-list { width: 100%; table-layout: fixed; border-collapse: collapse; font-size: .86rem; }
.table-list th, .table-list td { padding: .55rem .5rem; text-align: left; overflow-wrap: anywhere; }
.table-list th:first-child, .table-list td:first-child { padding-left: .85rem; }
.table-list th:last-child, .table-list td:last-child { padding-right: .85rem; }
.table-list th { background: #f1f5f9; color: #3d526a; font-size: .78rem; font-weight: 700; }
.table-list td { border-top: 1px solid #e6edf4; vertical-align: middle; }
.table-list td > a { display: inline-flex; align-items: center; min-height: 2.75rem; }
.table-list .empty-state { text-align: left; color: var(--muted); padding-block: 1rem; }
.badge { display: inline-block; border-radius: .3rem; padding: .12rem .35rem; font-size: .8rem; font-weight: 680; font-variant-numeric: tabular-nums; }
.badge-green { background: #dcfce7; color: #166534; }
.badge-amber { background: #fef3c7; color: #854d0e; }
.badge-blue { background: #e0f0fc; color: #075985; }
.badge-gray { background: #f1f5f9; color: #475569; }
.overview { padding: 1rem 0 0; border-top: 1px solid var(--line); margin-top: 1.65rem; }
.overview-layout { display: grid; gap: 1rem; align-items: start; }
.overview .summary-link:hover { background: #eaf2f8; }
.recovery { margin: .55rem 0 0; padding: .7rem .85rem .85rem; border: 1px solid var(--line); border-radius: .65rem; background: var(--surface); }
.recovery-title { display: flex; align-items: baseline; justify-content: space-between; gap: .5rem; font-weight: 680; }
.recovery p { margin: .25rem 0 .55rem; color: var(--muted); font-size: .85rem; }
.recovery-bar { height: .5rem; border-radius: .5rem; overflow: hidden; background: #dae6ef; }
.recovery-fill { height: 100%; background: var(--action); }
.utility { display: flex; flex-wrap: wrap; gap: .4rem 1.25rem; margin-top: .5rem; }
@media (min-width: 43rem) {
  .nav-links { display: flex; flex-wrap: wrap; gap: 0 1.5rem; }
  .nav-links a { padding-inline: .1rem; }
  .summary-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .work-summary .summary-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); }
}
@media (min-width: 62rem) {
  .section-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .overview-layout { grid-template-columns: 3fr 2fr; }
  .dashboard { padding-top: 2rem; }
}
</style>
</head>
<body>
<a class="skip-link" href="#main-content">Skip to content</a>
<header class="masthead">
  <div class="frame"><a class="brand" href="x_2317378_aerofind_dashboard.do">AeroFind</a></div>
</header>
<nav class="section-nav" aria-label="Operations">
  <div class="frame nav-links">
    <a href="x_2317378_aerofind_dashboard.do" aria-current="page">Dashboard</a>
    <a href="x_2317378_aerofind_found_item_list.do">Found items</a>
    <a href="x_2317378_aerofind_lost_claim_list.do">Lost claims</a>
    <a href="x_2317378_aerofind_match_record_list.do?sysparm_query=review_status%3Dpending">Match queue</a>
    <a href="x_2317378_aerofind_release_request_list.do">Release requests</a>
    <a href="x_2317378_aerofind_shift_handover_list.do">Handovers</a>
  </div>
</nav>

<main id="main-content" class="frame dashboard" tabindex="-1">
  <header class="dashboard-intro">
    <div>
      <h1 class="page-heading">Operations Dashboard</h1>
      <p class="subtitle">Review open claims, matches, and releases across the lost property desk.</p>
    </div>
    <div class="actions">
      <a class="button button-primary" href="x_2317378_aerofind_found_item.do?sys_id=-1">Register found item</a>
      <a class="button" href="x_2317378_aerofind_lost_claim.do?sys_id=-1">New lost claim</a>
    </div>
  </header>

  <section class="work-summary" aria-labelledby="attention-heading">
    <h2 id="attention-heading">Needs attention</h2>
    <ul class="summary-grid">
      <li>
        <a class="summary-link" href="x_2317378_aerofind_lost_claim_list.do?sysparm_query=claim_statusNOT%20INcompleted%2Ccancelled">
          <span class="metric-value">\${jvar_pending_claims}</span>
          <span class="metric-label">Pending claims</span>
        </a>
      </li>
      <li>
        <a class="summary-link" href="x_2317378_aerofind_match_record_list.do?sysparm_query=review_status%3Dpending">
          <span class="metric-value">\${jvar_potential_matches}</span>
          <span class="metric-label">Potential matches</span>
        </a>
      </li>
      <li>
        <a class="summary-link" href="x_2317378_aerofind_lost_claim_list.do?sysparm_query=claim_status%3Dunder_verification">
          <span class="metric-value">\${jvar_pending_verify}</span>
          <span class="metric-label">Pending verification</span>
        </a>
      </li>
      <li>
        <a class="summary-link" href="x_2317378_aerofind_release_request_list.do?sysparm_query=release_status%3Dawaiting_approval">
          <span class="metric-value">\${jvar_pending_approval}</span>
          <span class="metric-label">Pending approvals</span>
        </a>
      </li>
      <li>
        <a class="summary-link" href="x_2317378_aerofind_shift_handover_list.do?sysparm_query=handover_status%3Dpending">
          <span class="metric-value">\${jvar_pending_handovers}</span>
          <span class="metric-label">Pending handovers</span>
        </a>
      </li>
    </ul>
  </section>

  <!-- Operational queues -->
  <div class="section-grid">
    <section class="queue" aria-labelledby="queue-1">
      <header class="queue-heading">
        <h2 id="queue-1">Pending matches</h2>
        <a href="x_2317378_aerofind_match_record_list.do?sysparm_query=review_status%3Dpending%5EORDERBYDESCsimilarity_score">Open match queue</a>
      </header>
      <table class="table-list" aria-labelledby="queue-1">
        <thead>
          <tr>
            <th scope="col">Match #</th><th scope="col">Score</th><th scope="col">Claim</th><th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          <g:evaluate var="jvar_match_rows" object="true">
            var gr = new GlideRecordSecure('x_2317378_aerofind_match_record');
            gr.addQuery('review_status', 'pending');
            gr.orderByDesc('similarity_score');
            gr.setLimit(8);
            gr.query();
            gr;
          </g:evaluate>
          <j:if test="\${!jvar_match_rows.hasNext()}">
            <tr><td colspan="4" class="empty-state">No pending matches</td></tr>
          </j:if>
          <j:while test="\${jvar_match_rows.next()}">
            <tr>
              <td><a href="x_2317378_aerofind_match_record.do?sys_id=\${jvar_match_rows.getUniqueValue()}">\${HTML:jvar_match_rows.getDisplayValue('number')}</a></td>
              <td>
                <g:evaluate var="jvar_score_badge" jelly="true">
                  var score = Number(jelly.jvar_match_rows.getValue('similarity_score'));
                  score >= 80 ? 'badge-green' : score >= 60 ? 'badge-amber' : 'badge-gray';
                </g:evaluate>
                <span class="badge \${jvar_score_badge}">\${HTML:jvar_match_rows.getValue('similarity_score')}</span>
              </td>
              <td>\${HTML:jvar_match_rows.getDisplayValue('lost_claim')}</td>
              <td><span class="badge badge-amber">\${HTML:jvar_match_rows.getDisplayValue('review_status')}</span></td>
            </tr>
          </j:while>
        </tbody>
      </table>
    </section>

    <section class="queue" aria-labelledby="queue-2">
      <header class="queue-heading">
        <h2 id="queue-2">Recent lost claims</h2>
        <a href="x_2317378_aerofind_lost_claim_list.do?sysparm_query=claim_statusNOT%20INcompleted%2Ccancelled">View open claims</a>
      </header>
      <table class="table-list" aria-labelledby="queue-2">
        <thead>
          <tr>
            <th scope="col">Claim #</th><th scope="col">Item</th><th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          <g:evaluate var="jvar_claim_rows" object="true">
            var gr = new GlideRecordSecure('x_2317378_aerofind_lost_claim');
            gr.addQuery('claim_status', 'NOT IN', 'completed,cancelled');
            gr.orderByDesc('sys_created_on');
            gr.setLimit(8);
            gr.query();
            gr;
          </g:evaluate>
          <j:if test="\${!jvar_claim_rows.hasNext()}">
            <tr><td colspan="3" class="empty-state">No pending claims</td></tr>
          </j:if>
          <j:while test="\${jvar_claim_rows.next()}">
            <tr>
              <td><a href="x_2317378_aerofind_lost_claim.do?sys_id=\${jvar_claim_rows.getUniqueValue()}">\${HTML:jvar_claim_rows.getDisplayValue('number')}</a></td>
              <td>\${HTML:jvar_claim_rows.getDisplayValue('item_name')}</td>
              <td><span class="badge badge-blue">\${HTML:jvar_claim_rows.getDisplayValue('claim_status')}</span></td>
            </tr>
          </j:while>
        </tbody>
      </table>
    </section>
  </div>

  <div class="section-grid">
    <section class="queue" aria-labelledby="queue-3">
      <header class="queue-heading">
        <h2 id="queue-3">Release approvals</h2>
        <a href="x_2317378_aerofind_release_request_list.do?sysparm_query=release_status%3Dawaiting_approval">View approvals</a>
      </header>
      <table class="table-list" aria-labelledby="queue-3">
        <thead>
          <tr><th scope="col">Release #</th><th scope="col">Item</th><th scope="col">Verification</th></tr>
        </thead>
        <tbody>
          <g:evaluate var="jvar_release_rows" object="true">
            var gr = new GlideRecordSecure('x_2317378_aerofind_release_request');
            gr.addQuery('release_status', 'awaiting_approval');
            gr.orderByDesc('sys_created_on');
            gr.setLimit(6);
            gr.query();
            gr;
          </g:evaluate>
          <j:if test="\${!jvar_release_rows.hasNext()}">
            <tr><td colspan="3" class="empty-state">No pending approvals</td></tr>
          </j:if>
          <j:while test="\${jvar_release_rows.next()}">
            <tr>
              <td><a href="x_2317378_aerofind_release_request.do?sys_id=\${jvar_release_rows.getUniqueValue()}">\${HTML:jvar_release_rows.getDisplayValue('number')}</a></td>
              <td>\${HTML:jvar_release_rows.getDisplayValue('found_item')}</td>
              <td>\${HTML:jvar_release_rows.getDisplayValue('ownership_verified')}</td>
            </tr>
          </j:while>
        </tbody>
      </table>
    </section>

    <section class="queue" aria-labelledby="queue-4">
      <header class="queue-heading">
        <h2 id="queue-4">Shift handovers</h2>
        <a href="x_2317378_aerofind_shift_handover_list.do?sysparm_query=handover_status%3Dpending">View pending handovers</a>
      </header>
      <table class="table-list" aria-labelledby="queue-4">
        <thead>
          <tr><th scope="col">Handover #</th><th scope="col">To</th><th scope="col">Priority</th></tr>
        </thead>
        <tbody>
          <g:evaluate var="jvar_handover_rows" object="true">
            var gr = new GlideRecordSecure('x_2317378_aerofind_shift_handover');
            gr.addQuery('handover_status', 'pending');
            gr.orderByDesc('shift_date');
            gr.setLimit(6);
            gr.query();
            gr;
          </g:evaluate>
          <j:if test="\${!jvar_handover_rows.hasNext()}">
            <tr><td colspan="3" class="empty-state">No pending handovers</td></tr>
          </j:if>
          <j:while test="\${jvar_handover_rows.next()}">
            <tr>
              <td><a href="x_2317378_aerofind_shift_handover.do?sys_id=\${jvar_handover_rows.getUniqueValue()}">\${HTML:jvar_handover_rows.getDisplayValue('number')}</a></td>
              <td>\${HTML:jvar_handover_rows.getDisplayValue('incoming_staff')}</td>
              <td><span class="badge badge-blue">\${HTML:jvar_handover_rows.getDisplayValue('priority')}</span></td>
            </tr>
          </j:while>
        </tbody>
      </table>
    </section>
  </div>


  <section class="overview" aria-labelledby="overview-heading">
    <h2 id="overview-heading">Recovery overview</h2>
    <div class="overview-layout">
      <ul class="summary-grid">
      <li>
        <a class="summary-link" href="x_2317378_aerofind_found_item_list.do">
          <span class="metric-value">\${jvar_total_found}</span>
          <span class="metric-label">Total found items</span>
        </a>
      </li>
      <li>
        <a class="summary-link" href="x_2317378_aerofind_found_item_list.do?sysparm_query=item_status%3Davailable">
          <span class="metric-value">\${jvar_available}</span>
          <span class="metric-label">Available items</span>
        </a>
      </li>
      <li>
        <a class="summary-link" href="x_2317378_aerofind_lost_claim_list.do">
          <span class="metric-value">\${jvar_total_claims}</span>
          <span class="metric-label">Total lost claims</span>
        </a>
      </li>
      <li>
        <a class="summary-link" href="x_2317378_aerofind_found_item_list.do?sysparm_query=item_status%3Dreleased">
          <span class="metric-value">\${jvar_returned}</span>
          <span class="metric-label">Items returned</span>
        </a>
      </li>
      </ul>
      <g:evaluate var="jvar_rate" jelly="true">
        var completed = parseInt(jelly.jvar_completed_claims, 10) || 0;
        var total = parseInt(jelly.jvar_total_claims, 10) || 0;
        total > 0 ? Math.round(completed / total * 100) + '%' : 'N/A';
      </g:evaluate>
      <g:evaluate var="jvar_rate_width" jelly="true">
        String(jelly.jvar_rate) === 'N/A' ? '0%' : jelly.jvar_rate;
      </g:evaluate>
      <div class="recovery">
        <div class="recovery-title"><span>Recovery rate</span><span class="metric-value">\${jvar_rate}</span></div>
        <p>\${jvar_completed_claims} completed out of \${jvar_total_claims} eligible claims</p>
        <div class="recovery-bar" aria-hidden="true"><div class="recovery-fill" style="width:\${jvar_rate_width}"></div></div>
      </div>
    </div>
  </section>
  <div class="utility">
    <a href="x_2317378_aerofind_shift_handover.do?sys_id=-1">Create handover</a>
    <g:evaluate var="jvar_can_view_ai_logs">gs.hasRole('x_2317378_aerofind.admin');</g:evaluate>
    <j:if test="\${jvar_can_view_ai_logs}">
      <a href="x_2317378_aerofind_ai_log_list.do">AI match logs</a>
    </j:if>
  </div>
</main>
</body>
</html>
</j:jelly>`,
})
