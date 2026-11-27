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
*{box-sizing:border-box;margin:0;padding:0}
body{background:#F8FAFC;color:#0F172A;font-family:system-ui,sans-serif;font-size:15px}
.nav{background:#0F172A;color:#fff;padding:0 24px;display:flex;align-items:center;gap:32px;height:56px}
.nav-brand{font-size:20px;font-weight:800;color:#06B6D4;letter-spacing:-.03em}
.nav a{color:#94A3B8;text-decoration:none;font-size:14px;font-weight:500;padding:4px 0;border-bottom:2px solid transparent}
.nav a:hover,.nav a.active{color:#fff;border-bottom-color:#0284C7}
main{max-width:1300px;margin:0 auto;padding:32px 24px 64px}
h1{font-size:28px;font-weight:800;letter-spacing:-.03em;margin-bottom:4px}
.subtitle{color:#64748B;margin-bottom:28px;font-size:14px}
.kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin-bottom:36px}
.kpi{background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:20px 24px;position:relative;overflow:hidden}
.kpi::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:var(--accent,#0284C7)}
.kpi-value{font-size:36px;font-weight:800;line-height:1;margin-bottom:4px;color:var(--accent,#0284C7)}
.kpi-label{color:#64748B;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.06em}
.kpi-link{position:absolute;top:16px;right:16px;color:#94A3B8;text-decoration:none;font-size:12px}
.kpi-link:hover{color:#0284C7}
.accent-green{--accent:#16A34A}.accent-amber{--accent:#F59E0B}.accent-red{--accent:#DC2626}
.accent-sky{--accent:#0284C7}.accent-cyan{--accent:#06B6D4}.accent-navy{--accent:#1E40AF}
.section-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:32px}
@media(max-width:768px){.section-grid{grid-template-columns:1fr}}
.card{background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:24px}
.card h2{font-size:16px;font-weight:700;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #F1F5F9}
.nav-links-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:36px}
.nav-btn{display:flex;align-items:center;gap:10px;background:#0F172A;color:#fff;border-radius:12px;padding:14px 18px;text-decoration:none;font-weight:600;font-size:13px;transition:background .2s}
.nav-btn:hover{background:#0284C7}
.nav-btn .icon{font-size:20px}
.table-list{width:100%;border-collapse:collapse;font-size:13px}
.table-list th{text-align:left;color:#64748B;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.06em;padding:8px 12px;border-bottom:1px solid #E2E8F0}
.table-list td{padding:10px 12px;border-bottom:1px solid #F8FAFC}
.empty-state{text-align:center;color:#64748B}.table-list tr:last-child td{border-bottom:none}
.badge{display:inline-block;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:700}
.badge-green{background:#DCFCE7;color:#15803D}
.badge-amber{background:#FEF9C3;color:#A16207}
.badge-red{background:#FEE2E2;color:#B91C1C}
.badge-blue{background:#DBEAFE;color:#1D4ED8}
.badge-gray{background:#F1F5F9;color:#475569}
.recovery-bar{background:#E2E8F0;border-radius:999px;height:12px;margin-top:8px;overflow:hidden}
.recovery-fill{height:100%;background:linear-gradient(90deg,#0284C7,#06B6D4);border-radius:999px;transition:width .6s}
</style>
</head>
<body>
<nav class="nav">
  <span class="nav-brand">✈ AeroFind</span>
  <a href="x_2317378_aerofind_dashboard.do" class="active">Dashboard</a>
  <a href="x_2317378_aerofind_found_item_list.do">Found Items</a>
  <a href="x_2317378_aerofind_lost_claim_list.do">Lost Claims</a>
  <a href="x_2317378_aerofind_match_record_list.do?sysparm_query=review_status%3Dpending">Match Queue</a>
  <a href="x_2317378_aerofind_release_request_list.do">Release Requests</a>
  <a href="x_2317378_aerofind_shift_handover_list.do">Handovers</a>
</nav>

<main>
  <h1>Operations Dashboard</h1>
  <p class="subtitle">AeroFind – Intelligent Airport Lost-Property Operations · Real-time metrics</p>

  <!-- KPI Cards -->
  <div class="kpi-grid">
    <div class="kpi accent-sky">
      <div class="kpi-value">\${jvar_total_found}</div>
      <div class="kpi-label">Total Found Items</div>
      <a class="kpi-link" href="x_2317378_aerofind_found_item_list.do">View →</a>
    </div>
    <div class="kpi accent-green">
      <div class="kpi-value">\${jvar_available}</div>
      <div class="kpi-label">Available Items</div>
      <a class="kpi-link" href="x_2317378_aerofind_found_item_list.do?sysparm_query=item_status%3Davailable">View →</a>
    </div>
    <div class="kpi accent-navy">
      <div class="kpi-value">\${jvar_total_claims}</div>
      <div class="kpi-label">Total Lost Claims</div>
      <a class="kpi-link" href="x_2317378_aerofind_lost_claim_list.do">View →</a>
    </div>
    <div class="kpi accent-amber">
      <div class="kpi-value">\${jvar_pending_claims}</div>
      <div class="kpi-label">Pending Claims</div>
      <a class="kpi-link" href="x_2317378_aerofind_lost_claim_list.do?sysparm_query=claim_statusNOT%20IN%20completed%2Ccancelled">View →</a>
    </div>
    <div class="kpi accent-cyan">
      <div class="kpi-value">\${jvar_potential_matches}</div>
      <div class="kpi-label">Potential Matches</div>
      <a class="kpi-link" href="x_2317378_aerofind_match_record_list.do?sysparm_query=review_status%3Dpending">Review →</a>
    </div>
    <div class="kpi accent-amber">
      <div class="kpi-value">\${jvar_pending_verify}</div>
      <div class="kpi-label">Pending Verification</div>
      <a class="kpi-link" href="x_2317378_aerofind_lost_claim_list.do?sysparm_query=claim_status%3Dunder_verification">View →</a>
    </div>
    <div class="kpi accent-red">
      <div class="kpi-value">\${jvar_pending_approval}</div>
      <div class="kpi-label">Pending Approvals</div>
      <a class="kpi-link" href="x_2317378_aerofind_release_request_list.do?sysparm_query=release_status%3Dawaiting_approval">Review →</a>
    </div>
    <div class="kpi accent-green">
      <div class="kpi-value">\${jvar_returned}</div>
      <div class="kpi-label">Items Returned</div>
      <a class="kpi-link" href="x_2317378_aerofind_found_item_list.do?sysparm_query=item_status%3Dreleased">View →</a>
    </div>
    <div class="kpi accent-sky">
      <div class="kpi-value">\${jvar_pending_handovers}</div>
      <div class="kpi-label">Pending Handovers</div>
      <a class="kpi-link" href="x_2317378_aerofind_shift_handover_list.do?sysparm_query=handover_status%3Dpending">View →</a>
    </div>
    <div class="kpi accent-green">
      <div class="kpi-value">
        <g:evaluate var="jvar_rate" jelly="true">
          var completed = parseInt(jelly.jvar_completed_claims) || 0;
          var total     = parseInt(jelly.jvar_total_claims)     || 0;
          total > 0 ? Math.round((completed/total)*100) + '%' : 'N/A';
        </g:evaluate>
        <g:evaluate var="jvar_rate_width" jelly="true">
          String(jelly.jvar_rate) === 'N/A' ? '0%' : jelly.jvar_rate;
        </g:evaluate>
        \${jvar_rate}
      </div>
      <div class="kpi-label">Recovery Rate</div>
    </div>
  </div>

  <!-- Quick Action Navigation -->
  <div class="nav-links-grid">
    <a class="nav-btn" href="x_2317378_aerofind_found_item.do?sys_id=-1">
      <span class="icon">📦</span> Register Found Item
    </a>
    <a class="nav-btn" href="x_2317378_aerofind_lost_claim.do?sys_id=-1">
      <span class="icon">📋</span> New Lost Claim
    </a>
    <a class="nav-btn" href="x_2317378_aerofind_match_record_list.do?sysparm_query=review_status%3Dpending&amp;sysparm_orderby=similarity_score&amp;sysparm_orderbydesc=true">
      <span class="icon">🔍</span> Review Match Queue
    </a>
    <a class="nav-btn" href="x_2317378_aerofind_release_request_list.do?sysparm_query=release_status%3Dawaiting_approval">
      <span class="icon">✅</span> Pending Approvals
    </a>
    <a class="nav-btn" href="x_2317378_aerofind_shift_handover.do?sys_id=-1">
      <span class="icon">🔄</span> Create Handover
    </a>
    <a class="nav-btn" href="x_2317378_aerofind_ai_log_list.do">
      <span class="icon">🤖</span> AI Match Logs
    </a>
  </div>

  <!-- Recovery Rate Progress -->
  <div class="card" style="margin-bottom:24px">
    <h2>Recovery Rate</h2>
    <div style="font-size:13px;color:#64748B;margin-bottom:8px">
      \${jvar_completed_claims} completed out of \${jvar_total_claims} total claims
    </div>
    <div class="recovery-bar">
      <div class="recovery-fill" style="width:\${jvar_rate_width}"></div>
    </div>
  </div>

  <!-- Recent Pending Items -->
  <div class="section-grid">
    <div class="card">
      <h2>🔍 Recent Pending Matches</h2>
      <table class="table-list">
        <thead>
          <tr>
            <th>Match #</th><th>Score</th><th>Claim</th><th>Status</th>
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
    </div>

    <div class="card">
      <h2>🕒 Recent Lost Claims</h2>
      <table class="table-list">
        <thead>
          <tr>
            <th>Claim #</th><th>Item</th><th>Status</th>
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
    </div>
  </div>

  <div class="section-grid">
    <div class="card">
      <h2>⏳ Pending Release Approvals</h2>
      <table class="table-list">
        <thead>
          <tr><th>Release #</th><th>Item</th><th>Verification</th></tr>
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
    </div>

    <div class="card">
      <h2>🔄 Pending Shift Handovers</h2>
      <table class="table-list">
        <thead>
          <tr><th>Handover #</th><th>To</th><th>Priority</th></tr>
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
    </div>
  </div>

</main>
</body>
</html>
</j:jelly>`,
})
