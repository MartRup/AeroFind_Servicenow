/// <reference lib="es2022" />

(function startWorkspace() {
    'use strict';

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startWorkspace, { once: true });
        return;
    }

    const root = 'x_2317378_aerofind_';
    const api = '/api/x_2317378_aerofind/operations';
    const $ = (id) => document.getElementById(id);
    const number = new Intl.NumberFormat();
    const token = Reflect.get(window, 'g_ck');
    const searchElement = $('global-search');
    const dialogElement = $('action-dialog');
    if (!(searchElement instanceof HTMLInputElement) || !(dialogElement instanceof HTMLDialogElement)) { return; }
    const globalSearchInput = searchElement;
    const dialog = dialogElement;
    const idPattern = /^[a-f0-9]{32}$/;
    const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
    const iconPaths = {
        plane: '<path d="M22 2 9 15m13-13-6 20-5-9-9-5Z"/>',
        home: '<path d="m3 10 9-7 9 7v10H3zM9 20v-6h6v6"/>',
        archive: '<rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v12h14V8m-9 5h4"/>',
        claim: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 10h6m-6 4h6m-6 4h3"/>',
        match: '<path d="m12 2 2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2Zm7 13v6m-3-3h6"/>',
        shield: '<path d="m12 22-5-4a8 8 0 0 1-3-6V5l8-3 8 3v7a8 8 0 0 1-3 6l-5 4Zm-3-10 2 2 4-4"/>',
        return: '<path d="M3 9h12a5 5 0 0 1 0 10h-4M7 5 3 9l4 4"/>',
        shift: '<path d="M4 7h16m-4-4 4 4-4 4m4 6H4m4-4-4 4 4 4"/>',
        bell: '<path d="M18 8a6 6 0 0 0-12 0v5c0 2-1 3-2 4h16c-1-1-2-2-2-4Zm-4 12a2 2 0 0 1-4 0"/>',
        chart: '<path d="M4 3v17h17M8 15v-4m5 4V7m5 8v-6"/>',
        users: '<circle cx="10" cy="8" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m0-15a3 3 0 0 1 0 6m2 3a4 4 0 0 1 2 4v2"/>',
        search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
        collapse: '<path d="m12 5-7 7 7 7m7-14-7 7 7 7"/>',
        next: '<path d="m9 5 7 7-7 7"/>',
        previous: '<path d="m15 5-7 7 7 7"/>',
        arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
        moon: '<path d="M20.8 13.8A9 9 0 0 1 10.2 3.2a9 9 0 1 0 10.6 10.6Z"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        warning: '<path d="M12 3 2 20h20L12 3Zm0 6v4m0 3v1"/>',
        info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
        download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
        table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 9v11"/>',
        grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
        columns: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m6-16v16"/>',
        photo: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 16-5-5-7 9"/>',
        eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
        edit: '<path d="M12 5H4v15h16v-8M9 15v-4L19 2l3 3-10 10Z"/>',
        down: '<path d="M12 4v16m-5-5 5 5 5-5"/>',
        up: '<path d="M12 20V4m-5 5 5-5 5 5"/>',
        check: '<path d="m5 12 4 4L19 6"/>',
        close: '<path d="m6 6 12 12M6 18 18 6"/>',
        message: '<path d="M3 4h18v12H9l-5 4v-4H3Zm4 6h.01m5 0h.01m5 0h.01"/>',
        map: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
        refresh: '<path d="M20 8a8 8 0 1 0 .5 7M20 3v5h-5"/>'
    };
    function icon(name, size = '') {
        return `<svg class="icon ${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || ''}</svg>`;
    }

    const native = (table, id) => `/${root}${table}.do?sys_id=${encodeURIComponent(id)}`;
    const list = (table, query = '') => `/${root}${table}_list.do${query ? '?sysparm_query=' + encodeURIComponent(query) : ''}`;
    const routeToMatch = (id) => `#matches/${id}`;
    const count = (value) => number.format(Number(value) || 0);
    const memory = {
        get(key) {
            try { return localStorage.getItem('aerofind.' + key); } catch { return null; }
        },
        set(key, value) {
            try { localStorage.setItem('aerofind.' + key, value); } catch { /* Preferences are optional. */ }
        }
    };
    const initialColumns = ['photo', 'number', 'category', 'location', 'date', 'storage', 'status', 'age'];
    const state = {
        view: '', detailId: '', overview: null, facets: null, matchSummary: null, results: null,
        theme: memory.get('theme') === 'dark' ? 'dark' : 'light',
        compact: memory.get('compact') === 'true',
        terminal: memory.get('terminal') || '',
        grid: memory.get('inventory') === 'grid',
        columns: initialColumns.filter((key) => !(memory.get('hiddenColumns') || '').split(',').includes(key)),
        selected: new Set(),
        found: { q: '', category: '', terminal: memory.get('terminal') || '', date: '', status: '', sort: 'newest', page: 1, size: 10 },
        claims: { q: '', status: '', sort: 'updated', page: 1, size: 10 },
        claimStatuses: [],
        matches: { q: '', status: '', score: '', sort: 'highest', page: 1, size: 8 }
    };
    const labels = { overview: 'Staff Dashboard', found: 'Found Items', claims: 'Lost Claims', matches: 'AI Match Center', reports: 'Reports & Analytics' };
    const statusNames = { pending: 'Pending Review', accepted: 'Accepted', rejected: 'Rejected', invalidated: 'Invalidated', info_requested: 'Info Requested' };
    const statusColors = { pending: 'amber', accepted: 'green', rejected: 'red', info_requested: 'blue', available: 'blue', under_review: 'amber', reserved: 'amber', released: 'green' };

    function pill(label, color = '') {
        return `<span class="pill ${color}"><span class="dot" aria-hidden="true"></span>${escape(label || 'Unspecified')}</span>`;
    }

    function photo(item, label = '') {
        const hasPhoto = item && idPattern.test(item.photo);
        return `<span class="photo">${hasPhoto ? `<img src="/sys_attachment.do?sys_id=${item.photo}" alt="${escape(label || 'Record photo')}" loading="lazy"/>` : ''}<span class="fallback">${icon('photo')}${escape(label && !hasPhoto ? 'No photo attached' : '')}</span></span>`;
    }

    function metric(label, value, description, symbol, options = {}) {
        const tag = options.href ? 'a' : options.filter ? 'button' : 'article';
        const attrs = options.href ? `href="${escape(options.href)}"` : options.filter
            ? `type="button" data-match-filter="${options.filter}" aria-pressed="${options.pressed}"` : '';
        return `<${tag} class="panel metric ${options.className || ''}" ${attrs}>
            <span class="caption">${escape(label)} <span class="metric-icon">${icon(symbol)}</span></span>
            <strong class="stat">${escape(value)}</strong><span class="sub">${escape(description)}</span>${options.extra || ''}
        </${tag}>`;
    }

    function empty(title, detail, action = '') {
        return `<div class="empty"><strong>${escape(title)}</strong><p>${escape(detail)}</p>${action ? `<div class="actions">${action}</div>` : ''}</div>`;
    }

    function button(label, symbol, options = {}) {
        const content = `${symbol ? icon(symbol) : ''}${options.iconOnly ? '' : escape(label)}`;
        const classes = `button ${options.classes || ''}`;
        const accessibility = options.iconOnly ? ` aria-label="${escape(label)}" title="${escape(label)}"` : '';
        if (options.href) {
            return `<a class="${classes}" href="${escape(options.href)}"${accessibility}>${content}</a>`;
        }
        return `<button type="button" class="${classes}" ${options.attributes || ''}${accessibility}>${content}</button>`;
    }

    async function request(path, params = {}, options = {}) {
        const query = new URLSearchParams(Object.entries(params).filter((entry) => entry[1] !== '')).toString();
        const headers = { Accept: 'application/json' };
        if (typeof token === 'string' && token) { headers['X-UserToken'] = token; }
        if (options.body) { headers['Content-Type'] = 'application/json'; }
        const response = await fetch(api + path + (query ? '?' + query : ''), {
            credentials: 'same-origin',
            cache: 'no-store',
            ...options,
            headers
        });
        const json = await response.json().catch(() => null);
        const data = json?.result ?? json;
        if (!response.ok || !data) {
            const error = new Error(typeof data?.message === 'string' ? data.message :
                response.status === 401 || response.status === 403
                    ? 'Your ServiceNow session or staff access could not be verified.'
                    : 'ServiceNow could not load the workspace data.');
            throw Object.assign(error, { status: response.status });
        }
        return data;
    }

    function get(view, params, signal) {
        return request('/workspace', { view, ...params }, { signal });
    }

    const badgeCount = (groups, key) => groups?.find((group) => group.key === key)?.count || 0;
    const currentSummary = () => state.matchSummary || state.overview?.matches;
    /** @type {Array<[string, Array<[string, string, string, string, string?]>]>} */
    const navGroups = [
        ['Terminal operations', [
            ['Overview', 'home', '#overview', 'overview'],
            ['Found Items', 'archive', '#found', 'found', 'custody'],
            ['Lost Claims', 'claim', '#claims', 'claims', 'activeClaims'],
            ['AI Match Center', 'match', '#matches', 'matches', 'matches']
        ]],
        ['Security & release', [
            ['Ownership Verification', 'shield', '#claims?status=under_verification', '', 'verification'],
            ['Release Requests', 'return', list('release_request'), '', 'approvals'],
            ['Shift Handovers', 'shift', list('shift_handover'), '', 'handovers']
        ]],
        ['Control tower', [
            ['Reports & Analytics', 'chart', '#reports', 'reports'],
            ['User Management', 'users', '/sys_user_list.do', 'admin']
        ]]
    ];

    function renderShell() {
        const user = state.overview?.user;
        const metrics = state.overview?.metrics || {};
        const pending = badgeCount(currentSummary()?.statuses, 'pending');
        const initial = user?.name?.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'AF';
        $('navigation').innerHTML = navGroups.map(([section, links]) => `<section class="nav-group">
            <h2>${escape(section)}</h2>${links.filter(([, , , view]) => view !== 'admin' || user?.admin).map(([label, symbol, href, view, key]) => {
                const value = key === 'matches' ? pending : metrics[key];
                return `<a class="nav-link" href="${escape(href)}" title="${escape(label)}" aria-label="${escape(label)}"${view === state.view ? ' aria-current="page"' : ''}>
                    <span class="nav-icon">${icon(symbol)}</span><span class="nav-label">${escape(label)}</span>
                    ${value ? `<span class="nav-count" aria-hidden="true">${count(value)}</span>` : ''}
                </a>`;
            }).join('')}</section>`).join('');
        $('staff').innerHTML = `<span class="avatar" aria-hidden="true">${escape(initial)}</span><span class="staff-text"><strong>${escape(user?.name || 'AeroFind staff')}</strong><small>${escape(user?.role || 'Staff workspace')}</small></span>`;
        $('breadcrumb').innerHTML = `AEROFIND ${icon('next')} <strong>${escape((labels[state.view] || labels.overview).toUpperCase())}</strong>`;
        $('profile-toggle').textContent = initial;
        $('profile').innerHTML = `<p><strong>${escape(user?.name || 'AeroFind staff')}</strong><small>${escape(user?.role || '')}</small></p>
            <form><label>Inventory terminal <select data-profile-terminal="true">${terminalOptions(state.terminal)}</select></label></form>
                <a href="${escape(native('lost_claim', '-1'))}">New lost claim</a>
                <a href="${escape(native('shift_handover', '-1'))}">Create shift handover</a>
                ${user?.admin ? `<a href="${escape(list('ai_log'))}">AI match logs</a>` : ''}`;
        const alerts = [
            [pending, 'matches awaiting review', '#matches?status=pending'],
            [metrics.aging, 'items in custody for 60+ days', '#found?status=custody&date=60%2B'],
            [metrics.approvals, 'release requests awaiting approval', list('release_request', 'release_status=awaiting_approval')],
            [metrics.handovers, 'pending shift handovers', list('shift_handover', 'handover_status=pending')]
        ].filter(([value]) => value > 0);
        $('notification-toggle').innerHTML = icon('bell') + (alerts.length
            ? `<span class="notification-count" aria-hidden="true">${alerts.length}</span>` : '');
        $('notifications').innerHTML = alerts.length ? alerts.map(([value, label, href]) =>
            `<a href="${escape(href)}"><strong>${count(value)}</strong> ${escape(label)}</a>`).join('') : '<p>No outstanding alerts.</p>';
        $('desk-select').innerHTML = terminalOptions(state.terminal);
    }

    function syncClock() {
        const now = new Date();
        const localTime = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', hour12: false });
        const utcTime = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' });
        const day = new Intl.DateTimeFormat(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
        $('clock').innerHTML = `<span class="local-date">${escape(day.format(now))} &nbsp;</span>LCL ${escape(localTime.format(now))} &nbsp; UTC ${escape(utcTime.format(now))}`;
    }

    function setConnection(status) {
        const node = $('service-status');
        node.dataset.state = status;
        const text = { live: 'Connected to ServiceNow', loading: 'Connecting', error: 'Connection unavailable' }[status];
        node.innerHTML = `<span class="dot"></span>${text}`;
    }

    function setTheme() {
        document.documentElement.dataset.theme = state.theme;
        $('theme-toggle').setAttribute('aria-pressed', String(state.theme === 'dark'));
        $('theme-toggle').innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon');
    }

    function setCompact() {
        $('shell').dataset.compact = String(state.compact);
        $('rail-toggle').setAttribute('aria-pressed', String(state.compact));
        $('rail-toggle').setAttribute('aria-label', state.compact ? 'Expand sidebar' : 'Collapse sidebar');
    }

    const hues = ['#224bd1', '#efae10', '#18764a', '#bd641c', '#b7344b', '#57738c', '#654d9f', '#287e84'];

    function categoryChart(data, total) {
        const groups = data.slice().sort((a, b) => b.count - a.count);
        if (groups.length > 6) {
            const remainder = groups.splice(5);
            groups.push({ label: 'Other categories', count: remainder.reduce((sum, group) => sum + group.count, 0) });
        }
        let end = 0;
        const segments = groups.map((group, index) => {
            const start = end;
            end += group.count / total * 100;
            return `${hues[index]} ${start}% ${end}%`;
        });
        return groups.length && total ? `<div class="chart-category">
            <div class="donut" aria-hidden="true" style="background:conic-gradient(${segments.join(',')})"><span>${count(total)}</span></div>
            <ul class="legend">${groups.map((group, index) => `<li><span class="dot" style="color:${hues[index]}" aria-hidden="true"></span>${escape(group.label)}<strong>${count(group.count)}</strong></li>`).join('')}</ul>
        </div>` : '<p class="chart-sub">No items currently in custody.</p>';
    }

    function bars(data, noData) {
        const max = Math.max(1, ...data.map((group) => group.count));
        return data.length ? data.map((group) => `<div class="bar-row"><span>${escape(group.label)}</span>
            <span class="bar-track" aria-hidden="true"><span class="bar-value" style="width:${group.count / max * 100}%"></span></span>
            <strong>${count(group.count)}</strong></div>`).join('') : `<p class="chart-sub">${escape(noData)}</p>`;
    }

    function analytics(data) {
        const pipelineOrder = ['submitted', 'searching', 'match_found', 'under_verification', 'awaiting_approval', 'approved', 'rejected'];
        return `<div class="chart-grid">
            <section class="panel chart"><h2>Items by Category</h2><p class="chart-sub">Currently in custody</p><div class="chart-body">${categoryChart(data.categories, data.metrics.custody)}</div></section>
            <section class="panel chart"><h2>Lost Claim Pipeline</h2><p class="chart-sub">Open claims by stage</p><div class="chart-body">${bars(data.pipeline.slice().sort((a, b) => pipelineOrder.indexOf(a.key) - pipelineOrder.indexOf(b.key)), 'No open claims.')}</div></section>
            <section class="panel chart"><h2>Top Recovery Locations</h2><p class="chart-sub">Found items currently in custody</p><div class="chart-body">${bars(data.locations, 'No recovery locations recorded.')}</div></section>
        </div>`;
    }

    function overview(data) {
        const m = data.metrics;
        const summary = currentSummary();
        const waiting = badgeCount(summary?.statuses, 'pending');
        const bands = summary?.bands || {};
        const recovered = m.recentClaimCount ? `${(m.recovered / m.recentClaimCount * 100).toFixed(1)}%` : '—';
        const date = new Intl.DateTimeFormat(undefined, { dateStyle: 'full' }).format(new Date());
        const hour = new Date().getHours();
        const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
        const firstName = data.user?.name?.trim().split(/\s+/)[0];
        const desk = state.facets?.terminals.find((group) => group.key === state.terminal)?.label || 'All terminals';
        const deskCode = /^terminal\s*(\d+)$/i.exec(desk)?.[1];
        const itemLink = '#found?status=custody';
        const panelStats = `
            <div class="metric-grid featured">
                ${metric('Matches awaiting review', count(waiting), `${count(bands.strong)} strong · ${count(bands.possible)} possible · ${count(bands.low)} low`, 'match', {
                    href: '#matches?status=pending', className: 'wide metric-main',
                    extra: `<span class="breakdown" aria-hidden="true">${[['strong', '#48d592'], ['possible', '#ffc21a'], ['low', '#8ca1bd']].map(([key, color]) =>
                        `<span style="flex:${Number(bands[key]) || 0};background:${color}"></span>`).join('')}</span>
                        <span class="cta">Open match queue ${icon('arrow')}</span>` })}
                ${metric('Aging inventory', count(m.aging), 'Items in custody for 60 days or more', 'warning', { href: itemLink + '&date=60%2B', className: 'metric-aging' })}
                ${metric('Recovery rate · 30 days', recovered, m.recentClaimCount ? `${count(m.recovered)} of ${count(m.recentClaimCount)} recent claims completed` : 'No eligible claims submitted in the last 30 days', 'chart', { href: '#reports' })}
            </div>`;
        if (state.view === 'reports') {
            return `<header class="panel hero"><div class="hero-main"><h1>Reports &amp; Analytics</h1><p>Track recovery, claim stages, and inventory across the airport.</p></div></header>${panelStats}${analytics(data)}`;
        }
        const activity = data.activity.map((entry) => {
            const symbols = { found_item: 'archive', lost_claim: 'claim', release_request: 'return', shift_handover: 'shift' };
            return `<a class="activity-row" href="${escape(native(entry.table, entry.id))}">${icon(symbols[entry.table])}<span><strong>${escape(entry.title || entry.number)}</strong>
                <small>${escape(entry.type)} · ${escape(entry.number)}</small></span><time>${escape(entry.time)}</time></a>`;
        }).join('');
        const queue = data.matches.rows.map((match) => `<a class="focus-row" href="${routeToMatch(match.id)}">
            ${photo(match.item)}<span><strong>${escape(match.item?.name || match.number)}</strong>
            <small>${escape([match.claim?.passenger, match.claim?.number].filter(Boolean).join(' · '))}</small></span>
            ${pill(match.score + '%', scoreInfo(match.score).color)}</a>`).join('');
        return `<header class="panel hero">
            <div class="hero-main">
                <time class="hero-date">${escape(date)}</time>
                <h1>${escape(firstName ? `${greeting}, ${firstName}` : greeting)}</h1>
                <p>${count(waiting)} matches awaiting review · ${count(m.aging)} items in custody for 60 days or more.</p>
                <div class="actions">${button('Register Found Item', 'plus', { href: native('found_item', '-1') })}
                    ${button('View Match Queue', 'match', { href: '#matches?status=pending', classes: 'primary' })}</div>
            </div>
            <aside class="desk-pass" aria-label="Current desk">
                <span class="desk-label">${icon('map')} Desk view</span>
                <div><strong class="desk-code">${deskCode ? 'T' + deskCode : escape(desk === 'All terminals' ? 'ALL' : desk)}</strong>${escape(desk)}</div>
                <div class="desk-footer">${escape(data.user?.role || 'Desk staff')}</div>
            </aside>
        </header>
        ${panelStats}
        <div class="metric-grid">
            ${metric('Total found items', count(m.found), `${count(m.custody)} currently in custody`, 'archive', { href: '#found' })}
            ${metric('Active lost claims', count(m.activeClaims), 'View the open claims queue', 'claim', { href: '#claims?status=open' })}
            ${metric('Pending approvals', count(m.approvals), 'Awaiting supervisor approval', 'shield', { href: list('release_request', 'release_status=awaiting_approval') })}
            ${metric('Returned to owners', count(m.returned), 'View released items', 'return', { href: '#found?status=released' })}
            ${metric('Pending shift handovers', count(m.handovers), 'Awaiting acknowledgement', 'shift', { href: list('shift_handover', 'handover_status=pending') })}
        </div>
        ${analytics(data)}
        <div class="overview-bottom">
            <section class="panel"><div class="panel-header"><div><h2>Recent Activity</h2><p>Latest updates across accessible records</p></div></div><div class="panel-content">${activity || empty('No recent activity', 'New and updated records will appear here.')}</div></section>
            <section class="panel"><div class="panel-header"><div><h2>AI Match Review</h2><p>Highest-scoring pending matches</p></div><a href="#matches?status=pending">View queue ${icon('arrow')}</a></div>
                <div class="panel-content">${queue || empty('No pending matches', 'New suggestions will appear as claims and found items are matched.')}<p class="chart-sub">Verify ownership separately before releasing an item.</p></div></section>
        </div>`;
    }

    function option(value, label, selected) {
        return `<option value="${escape(value)}"${value === String(selected) ? ' selected' : ''}>${escape(label)}</option>`;
    }

    function selectFilter(key, label, choices, value) {
        return `<select data-filter="${key}" aria-label="${escape(label)}">${choices.map(([id, text]) => option(id, text, value)).join('')}</select>`;
    }

    function terminalOptions(value) {
        const groups = state.facets?.terminals || [];
        return option('', 'All terminals', value) + groups.map((group) => option(group.key || '__empty', group.label, value)).join('');
    }

    function inventoryHeader() {
        return `<header class="panel hero">
            <div class="hero-main"><h1>Found Items</h1><p>${count(state.overview?.metrics.custody)} items in custody across all terminals. Review inventory and track where items are stored.</p></div>
            <div class="actions hero-actions">
                ${button('Export CSV', 'download', { attributes: 'id="export-button"' })}
                ${button('Register Found Item', 'plus', { href: native('found_item', '-1'), classes: 'primary' })}
            </div>
        </header>`;
    }

    const columns = [
        ['photo', 'Photo'], ['number', 'Item ID'], ['name', 'Item name'], ['category', 'Category'], ['location', 'Found location'],
        ['date', 'Date found'], ['storage', 'Storage'], ['status', 'Status'], ['age', 'Age']
    ];
    function inventoryFilters() {
        const f = state.found;
        const facets = state.facets || {};
        return `<div class="panel filters">
            <label class="searchbox">${icon('search')}<input type="search" data-filter="q" aria-label="Search found items" placeholder="Search item, ID, brand, location or bin…" value="${escape(f.q)}"/></label>
            ${selectFilter('category', 'Category', [['', 'All categories'], ...(facets.categories || []).filter((group) => group.key).map((group) => [group.key, group.label])], f.category)}
            <select data-filter="terminal" aria-label="Found item terminal">${terminalOptions(f.terminal)}</select>
            ${selectFilter('date', 'Date found', [['', 'Any date'], ['7', 'Past 7 days'], ['30', 'Past 30 days'], ['60+', '60 days or older']], f.date)}
            ${selectFilter('status', 'Item status', [['', 'All statuses'], ['custody', 'In custody'], ...(facets.statuses || []).filter((group) => group.key).map((group) => [group.key, group.label])], f.status)}
            <div class="toggle-group" aria-label="Inventory view">
                ${button('Table view', 'table', { iconOnly: true, classes: 'square' + (!state.grid ? ' active' : ''), attributes: `data-layout="table" aria-pressed="${!state.grid}"` })}
                ${button('Grid view', 'grid', { iconOnly: true, classes: 'square' + (state.grid ? ' active' : ''), attributes: `data-layout="grid" aria-pressed="${state.grid}"` })}
            </div>
            <div class="search-wrap"${state.grid ? ' hidden' : ''}>
                ${button('Columns', 'columns', { attributes: 'id="columns-toggle" aria-expanded="false" aria-controls="column-options"' })}
                <div class="popover end-popover columns" id="column-options" hidden>
                    ${columns.filter(([key]) => key !== 'name').map(([key, label]) =>
                        `<label><input type="checkbox" data-column="${key}"${state.columns.includes(key) ? ' checked' : ''}/> ${label}</label>`).join('')}
                </div>
            </div>
        </div>`;
    }

    function inventoryActions(item) {
        return `<div class="record-actions">
            ${button('View ' + item.name, 'eye', { iconOnly: true, classes: 'square plain', attributes: `data-item="${item.id}"` })}
            ${button('Edit ' + item.name + ' in ServiceNow', 'edit', { iconOnly: true, classes: 'square plain', href: native('found_item', item.id) })}
        </div>`;
    }

    const newClaim = () => button('New Lost Claim', 'plus', { href: native('lost_claim', '-1'), classes: 'primary' });

    function claimStatusOptions() {
        const choices = [['', 'All statuses'], ['open', 'Open claims'], ...state.claimStatuses
            .filter((group) => group.key).map((group) => [group.key, group.label])];
        const status = state.claims.status;
        if (status && !choices.some(([key]) => key === status)) {
            choices.push([status, status.replaceAll('_', ' ')]);
        }
        return choices.map(([key, label]) => option(key, label, status)).join('');
    }

    function claimFilters() {
        const f = state.claims;
        return `<div class="panel filters">
            <label class="searchbox">${icon('search')}<input type="search" data-filter="q" aria-label="Search lost claims"
                placeholder="Search claim, passenger, item or flight…" value="${escape(f.q)}"/></label>
            <select data-filter="status" aria-label="Claim status">${claimStatusOptions()}</select>
            ${selectFilter('sort', 'Sort claims', [['updated', 'Recently updated'], ['newest', 'Newest date lost'], ['oldest', 'Oldest date lost']], f.sort)}
        </div>`;
    }

    function claimRows(data) {
        if (!data.rows.length) {
            const filtered = state.claims.q || state.claims.status;
            return `<section class="panel">${filtered
                ? empty('No claims match your filters', 'Try another search or status.',
                    button('Clear filters', 'refresh', { attributes: 'data-reset="claims"' }))
                : empty('No lost claims yet', 'Create a claim to start tracking a passenger’s lost item.', newClaim())}</section>`;
        }
        const colors = { submitted: 'blue', searching: 'blue', match_found: 'amber', under_verification: 'amber',
            awaiting_approval: 'amber', approved: 'green', completed: 'green', rejected: 'red' };
        return `<div class="panel table-scroll" tabindex="0" aria-label="Lost claims table">
            <table><thead><tr>
                ${['Claim ID', 'Item', 'Passenger', 'Flight', 'Last seen', 'Date lost', 'Status', 'Actions']
                    .map((label) => `<th scope="col">${label}</th>`).join('')}
            </tr></thead><tbody>${data.rows.map((claim) => {
                const url = native('lost_claim', claim.id);
                return `<tr>
                    <td><a class="code" href="${escape(url)}">${escape(claim.number || 'Open claim')}</a></td>
                    <td><a class="table-name" href="${escape(url)}">${escape(claim.name || 'Unnamed item')}</a>
                        <small class="record-meta">${escape(claim.category)}</small></td>
                    <td>${escape(claim.passenger || '—')}</td><td>${escape(claim.flight || '—')}</td>
                    <td>${escape(place(claim) || '—')}</td><td>${escape(claim.date || '—')}</td>
                    <td>${pill(claim.status, colors[claim.statusKey])}</td>
                    <td>${button('Open claim ' + claim.number, 'eye', { href: url, iconOnly: true, classes: 'square plain' })}</td>
                </tr>`;
            }).join('')}</tbody></table>
        </div>` + pagination(data, 'claims', true);
    }

    function inventoryRows(data) {
        const rows = data.rows;
        if (!rows.length) {
            return `<section class="panel">${empty('No found items match', 'Adjust the search or filters, or register a recovered item.',
                button('Clear filters', 'refresh', { attributes: 'data-reset="found"' }))}</section>`;
        }
        if (state.grid) {
            return `<div class="match-grid">${rows.map((item) => `<article class="panel inventory-card">
                ${photo(item, item.name)}<div><h3>${escape(item.name)}</h3><small class="record-meta">${escape([item.number, item.category].filter(Boolean).join(' · '))}</small></div>
                ${pill(item.status, statusColors[item.statusKey])}
                <dl>${details([['Found location', place(item)], ['Storage', item.storage]])}</dl>
                ${inventoryActions(item)}
            </article>`).join('')}</div>` + pagination(data, 'items', true);
        }
        const shown = columns.filter(([key]) => key === 'name' || state.columns.includes(key));
        const allSelected = rows.every((item) => state.selected.has(item.id));
        return `<div class="panel table-scroll" tabindex="0" aria-label="Found items table">
            <table><thead><tr>
                <th scope="col"><input type="checkbox" id="select-all" aria-label="Select all items on page"${allSelected ? ' checked' : ''}/></th>
                ${shown.map(([key, label]) => {
                    const sort = { name: 'name', date: 'newest', age: 'oldest' }[key];
                    const direction = state.found.sort === sort ? (key === 'name' ? 'ascending' : 'descending') : '';
                    return `<th scope="col"${direction ? ` aria-sort="${direction}"` : ''}>
                        ${sort ? button(label, direction ? (key === 'date' ? 'down' : 'up') : '', { classes: 'plain table-sort', attributes: `data-sort="${sort}"` }) : label}
                    </th>`;
                }).join('')}<th scope="col">Actions</th>
            </tr></thead><tbody>${rows.map((item) => {
                const content = {
                    photo: photo(item), number: `<span class="code">${escape(item.number || '—')}</span>`,
                    name: `<a class="table-name" href="${escape(native('found_item', item.id))}">${escape(item.name)}</a>
                        <small class="record-meta">${escape([item.brand, item.color].filter(Boolean).join(' · '))}</small>`,
                    category: escape(item.category || '—'), location: escape(place(item) || '—'),
                    date: escape(item.date || '—'), storage: `<span class="code">${escape(item.storage || '—')}</span>`,
                    status: pill(item.status, statusColors[item.statusKey]),
                    age: item.age === null ? '—' : `<strong class="code ${item.age >= 60 ? 'red' : item.age >= 45 ? 'amber' : ''}">${item.age}d</strong>`
                };
                return `<tr><td><input type="checkbox" data-selected-item="${item.id}" aria-label="Select ${escape(item.name)}"${state.selected.has(item.id) ? ' checked' : ''}/></td>
                    ${shown.map(([key]) => `<td>${content[key]}</td>`).join('')}<td>${inventoryActions(item)}</td></tr>`;
            }).join('')}</tbody></table></div>` + pagination(data, 'items', true);
    }

    function pagination(data, noun, sizes = false) {
        const { total, page, size } = data;
        const pages = Math.max(1, Math.ceil(total / size));
        if (pages === 1 && !sizes) { return ''; }
        const from = (page - 1) * size + 1;
        return `<div class="pagination">
            <span>${total ? `Showing ${count(from)}–${count(Math.min(total, page * size))} of ${count(total)} ${noun}` : `0 ${noun}`}
                ${state.view === 'found' && state.selected.size ? ` · ${count(state.selected.size)} selected` : ''}</span>
            <div class="actions">${sizes ? `<label>Per page ${selectFilter('size', 'Results per page', [[5, '5'], [10, '10'], [20, '20'], [25, '25']].map(([n, label]) => [String(n), label]), size)}</label>` : ''}
                ${button('Previous page', 'previous', { iconOnly: true, classes: 'square', attributes: `data-page="${page - 1}"${page === 1 ? ' disabled' : ''}` })}
                <span class="page-index">${count(page)} / ${count(pages)}</span>
                ${button('Next page', 'next', { iconOnly: true, classes: 'square', attributes: `data-page="${page + 1}"${page === pages ? ' disabled' : ''}` })}
            </div>
        </div>`;
    }

    function place(item) {
        return [...new Set([item.terminal, item.location, item.gate ? 'Gate ' + item.gate : ''].filter(Boolean))].join(' · ');
    }

    function scoreInfo(score) {
        if (score >= 80) { return { label: 'Strong potential match', color: 'green', band: 'strong' }; }
        if (score >= 60) { return { label: 'Possible match', color: 'amber', band: 'possible' }; }
        return { label: 'Low match', color: '', band: 'low' };
    }

    function scoreRing(score) {
        return `<div class="score ${scoreInfo(score).band}" style="--score:${score}%" aria-label="Similarity score ${score} out of 100">
            <strong>${score}<small>SIM</small></strong></div>`;
    }

    function features(value, symbol, color, max) {
        const items = String(value || '').split(/;\s*|\r?\n/).map((part) => part.trim()).filter(Boolean).slice(0, max);
        return items.length ? `<ul class="features">${items.map((item) => `<li><span class="${color}">${icon(symbol)}</span><span>${escape(item)}</span></li>`).join('')}</ul>` : '';
    }

    function matchHeader() {
        return `<header class="view-header">
            <div><h1>${icon('match', 'large')} AI Match Center</h1><p>Review ranked suggestions that link passenger claims to recovered items.</p></div>
            <p class="hint">${icon('info')} Scores measure similarity. Verify ownership separately.</p>
        </header>`;
    }

    function matchStats() {
        const { statuses, bands } = currentSummary() || {};
        const f = state.matches;
        const pending = badgeCount(statuses, 'pending');
        const accepted = badgeCount(statuses, 'accepted');
        const rejected = badgeCount(statuses, 'rejected');
        return `<div class="metric-grid match-stats">
            ${metric('Strong matches', count(bands?.strong), 'Pending · Score 80–100', 'match', { filter: 'strong', pressed: f.score === 'strong' && f.status === 'pending' })}
            ${metric('Possible matches', count(bands?.possible), 'Pending · Score 60–79', 'info', { filter: 'possible', pressed: f.score === 'possible' && f.status === 'pending' })}
            ${metric('Pending reviews', count(pending), 'Awaiting a staff decision', 'eye', { filter: 'pending', pressed: f.status === 'pending' && !f.score })}
            ${metric('Accepted matches', count(accepted), 'Accepted by staff', 'check', { filter: 'accepted', pressed: f.status === 'accepted' && !f.score })}
            ${metric('Rejected matches', count(rejected), 'Rejected by staff', 'close', { filter: 'rejected', pressed: f.status === 'rejected' && !f.score })}
        </div>`;
    }

    function matchFilters() {
        const f = state.matches;
        const statuses = currentSummary()?.statuses;
        const total = statuses?.reduce((sum, group) => sum + group.count, 0) || 0;
        const tabs = [['', 'All'], ...Object.entries(statusNames).filter(([key]) => key !== 'invalidated' || badgeCount(statuses, key) > 0)];
        return `<div class="panel filters match-filters">
            <div class="tabs" role="group" aria-label="Filter by review status">${tabs.map(([key, text]) => `<button type="button"
                class="button ${f.status === key ? 'active' : 'plain'}" data-tab="${key}" aria-pressed="${f.status === key}">
                ${escape(text)} <span class="tab-count">${count(key ? badgeCount(statuses, key) : total)}</span></button>`).join('')}</div>
            <label class="searchbox">${icon('search')}<input type="search" data-filter="q" aria-label="Search matches" placeholder="Search passenger, item or claim…" value="${escape(f.q)}"/></label>
            ${selectFilter('score', 'Similarity score', [['', 'All scores'], ['strong', '80–100'], ['possible', '60–79'], ['low', 'Below 60']], f.score)}
            ${selectFilter('sort', 'Sort matches', [['highest', 'Highest score'], ['lowest', 'Lowest score'], ['newest', 'Newest first']], f.sort)}
        </div>`;
    }

    function matchRows(data) {
        if (!data.rows.length) {
            return `<section class="panel">${empty('No matching records', 'Adjust the search or filters to see more matches.',
                button('Clear filters', 'refresh', { attributes: 'data-reset="matches"' }))}</section>`;
        }
        return `<div class="match-grid">${data.rows.map((match) => {
            const score = scoreInfo(match.score);
            const selected = match.id === state.detailId;
            const title = match.item?.name || match.claim?.name || match.number;
            return `<article class="panel match-card" data-selected="${selected}">
                <div class="match-head"><div class="thumbs">${photo(match.claim)}${photo(match.item)}</div>
                    <div class="match-copy"><h3 title="${escape(title)}">${escape(title)}</h3>
                    <small class="record-meta">${escape([match.claim?.passenger, match.claim?.number].filter(Boolean).join(' · '))}</small>
                    ${pill(statusNames[match.statusKey] || match.status, statusColors[match.statusKey])}</div>
                    ${scoreRing(match.score)}
                </div>
                <strong class="${score.color}">${score.label}</strong>
                <span class="method">${escape(match.method || 'Similarity matching')}</span>
                <div>${features(match.matching, 'check', 'green', 3)}${features(match.differences, 'warning', 'amber', 1)}</div>
                ${button('View Match', 'eye', { href: routeToMatch(match.id) })}
            </article>`;
        }).join('')}</div>` + pagination(data, 'matches');
    }

    function details(entries) {
        return entries.map(([label, value]) => `<div><dt>${escape(label)}</dt><dd>${escape(value || '—')}</dd></div>`).join('');
    }

    function compareRecord(item, isClaim) {
        const title = isClaim ? 'Passenger lost-item report' : 'Recovered item record';
        const table = isClaim ? 'lost_claim' : 'found_item';
        return `<section class="comparison-record"><div class="caption blue">${icon(isClaim ? 'claim' : 'archive')} ${title}</div>
            ${item ? `${photo(item, title)}<h3><a href="${escape(native(table, item.id))}">${escape(item.name || item.number)}</a></h3>
            <p>${escape(item.description)}</p><dl>${details([
                ['Item name', item.name], ['Category', item.category], ['Brand', item.brand], ['Color', item.color],
                ['Location', place(item)], ['Date', item.date], isClaim ? ['Flight', item.flight] : ['Storage', item.storage]
            ])}</dl>` : '<p>The linked record is unavailable.</p>'}
        </section>`;
    }

    function comparison(match) {
        const reviewing = ['pending', 'info_requested'].includes(match.statusKey);
        const complete = match.item && match.claim;
        const matchLabel = [match.claim?.number, match.item?.number].filter(Boolean).join(' ↔ ');
        let verification = '';
        if (match.statusKey === 'accepted' && complete) {
            if (match.releaseId) {
                verification = button('Open Release Request', 'shield', { href: native('release_request', match.releaseId), classes: 'primary' });
            } else if (['available', 'under_review'].includes(match.item.statusKey) &&
                ['submitted', 'searching', 'match_found', 'under_verification'].includes(match.claim.statusKey)) {
                const defaults = `match_record=${match.id}^lost_claim=${match.claim.id}^found_item=${match.item.id}`;
                verification = button('Proceed to Ownership Verification', 'shield', {
                    href: native('release_request', '-1') + '&sysparm_query=' + encodeURIComponent(defaults), classes: 'primary'
                });
            }
        }
        return `<header class="panel-header"><div><h2 id="comparison-title" tabindex="-1">Side-by-Side Comparison</h2>
            <p>${escape([matchLabel, match.claim?.flight].filter(Boolean).join(' · ') || match.number)}</p></div>
            ${pill(statusNames[match.statusKey] || match.status, statusColors[match.statusKey])}</header>
            <div class="comparison-grid">${compareRecord(match.claim, true)}${compareRecord(match.item, false)}</div>
            <div class="analysis">
                <div>${scoreRing(match.score)}<h3>Similarity analysis</h3><p class="chart-sub">${escape(match.method)}</p></div>
                <div><h3 class="green">Matching features</h3>${features(match.matching, 'check', 'green') || '<p class="chart-sub">No matching features recorded.</p>'}</div>
                <div><h3 class="amber">Differences</h3>${features(match.differences, 'warning', 'amber') || '<p class="chart-sub">No differences recorded.</p>'}</div>
                ${match.explanation ? `<p class="note"><strong>Explanation</strong> · ${escape(match.explanation)}</p>` : ''}
                ${match.request ? `<p class="note"><strong>Information requested</strong> · ${escape(match.request)}</p>` : ''}
                ${match.claim?.additional ? `<p class="note"><strong>Additional claim information</strong> · ${escape(match.claim.additional)}</p>` : ''}
            </div>
            <footer class="compare-actions">
                <p class="chart-sub">Verify ownership before requesting release approval.</p>
                <div class="actions">
                    ${button('Open ServiceNow record', 'eye', { href: native('match_record', match.id) })}
                    ${reviewing ? button('Reject Match', 'close', { classes: 'danger', attributes: 'data-decision="rejected"' }) : ''}
                    ${complete && match.statusKey === 'pending' ? button('Request Additional Information', 'message', { attributes: 'data-decision="info_requested"' }) : ''}
                    ${complete && reviewing ? button('Accept Match', 'check', { classes: 'primary', attributes: 'data-decision="accepted"' }) : ''}
                    ${verification}
                </div>
            </footer>`;
    }

    let pageRequest;
    let detailRequest;
    let searchRequest;
    let filterTimer;
    let searchTimer;
    let refreshOverviewPromise;

    function renderView() {
        if (state.view === 'overview' || state.view === 'reports') {
            $('view').innerHTML = state.overview ? overview(state.overview) :
                '<section class="panel empty" aria-busy="true">Loading overview…</section>';
            return;
        }
        if (state.view === 'found') {
            $('view').innerHTML = inventoryHeader() + inventoryFilters() + '<div id="results" aria-live="polite"><section class="panel empty">Loading inventory…</section></div>';
        } else if (state.view === 'claims') {
            $('view').innerHTML = `<header class="panel hero"><div class="hero-main"><h1>Lost Claims</h1>
                <p>Record passenger reports and track claims through matching and recovery.</p></div>
                <div class="actions hero-actions">${newClaim()}</div></header>` + claimFilters() +
                '<div id="results" aria-live="polite"><section class="panel empty">Loading lost claims…</section></div>';
        } else {
            $('view').innerHTML = matchHeader() + '<div id="match-stats">' + matchStats() + '</div>' + matchFilters() +
                '<div id="results" aria-live="polite"><section class="panel empty">Loading match queue…</section></div>' +
                '<section class="panel comparison" id="comparison" aria-labelledby="comparison-title" hidden></section>';
        }
    }

    function showError(target, error, retry) {
        const fallback = state.view === 'claims' ? button('Open ServiceNow claims', 'claim', { href: list('lost_claim') }) : '';
        target.innerHTML = `<section class="panel">${empty('Workspace data unavailable', error.message,
            button('Retry', 'refresh', { attributes: `data-retry="${retry}"` }) + fallback)}</section>`;
    }

    function localFeedback(message, error = false) {
        const feedback = $('feedback');
        feedback.hidden = !message;
        feedback.textContent = message;
        feedback.classList.toggle('red', error);
    }

    function refreshOverview() {
        if (refreshOverviewPromise) { return refreshOverviewPromise; }
        refreshOverviewPromise = get('overview').then((data) => {
            state.overview = data;
            renderShell();
            if (['overview', 'reports'].includes(state.view)) { renderView(); }
            if (state.view === 'found') { $('view').querySelector('.hero-main p').textContent =
                `${count(data.metrics.custody)} items in custody across all terminals. Review inventory and track where items are stored.`; }
            setConnection('live');
        }).catch((error) => {
            setConnection('error');
            if (['overview', 'reports'].includes(state.view) && !state.overview) { showError($('view'), error, 'overview'); }
        }).finally(() => { refreshOverviewPromise = null; });
        return refreshOverviewPromise;
    }

    let facetRequest;
    function loadFacets() {
        if (state.facets) { return Promise.resolve(); }
        if (!facetRequest) {
            facetRequest = get('facets').then((facets) => {
                state.facets = facets;
                renderShell();
                if (state.view === 'found') {
                    const refreshed = document.createElement('template');
                    refreshed.innerHTML = inventoryFilters();
                    $('view').querySelectorAll('select[data-filter]').forEach((field) => {
                        if (!(field instanceof HTMLSelectElement)) { return; }
                        const current = refreshed.content.querySelector(`select[data-filter="${field.dataset.filter}"]`);
                        if (current) { field.innerHTML = current.innerHTML; }
                    });
                }
                if (['overview', 'reports'].includes(state.view) && state.overview) { renderView(); }
            }).catch(() => { /* Data requests supply the main connection error. */ }).finally(() => { facetRequest = null; });
        }
        return facetRequest;
    }

    function drawResults() {
        if (!state.results || !$('results')) { return; }
        const active = document.activeElement;
        const previous = active instanceof HTMLElement ? active.dataset.page : '';
        const render = { found: inventoryRows, claims: claimRows, matches: matchRows }[state.view];
        $('results').innerHTML = render(state.results);
        if (previous) {
            const next = $('results').querySelector(`[data-page="${previous}"]:not([disabled])`) ||
                $('results').querySelector('[data-page]:not([disabled])');
            if (next instanceof HTMLElement) { next.focus(); }
        }
        updateSelection();
    }

    async function loadResults() {
        const view = state.view;
        const target = $('results');
        if (!target) { return; }
        pageRequest?.abort();
        const controller = new AbortController();
        pageRequest = controller;
        target.setAttribute('aria-busy', 'true');
        try {
            const data = await get(view, { ...state[view], ...(view === 'matches' ? { summary: '1' } : {}) }, controller.signal);
            if (controller.signal.aborted || state.view !== view) { return; }
            state.results = data;
            state[view].page = data.page;
            if (view === 'claims') {
                state.claimStatuses = data.statuses;
                $('view').querySelector('[data-filter="status"]').innerHTML = claimStatusOptions();
            }
            if (view === 'matches') {
                state.matchSummary = data;
                $('match-stats').innerHTML = matchStats();
                $('view').querySelectorAll('[data-tab]').forEach((tab) => {
                    if (!(tab instanceof HTMLButtonElement)) { return; }
                    const key = tab.dataset.tab;
                    const value = key ? badgeCount(data.statuses, key) : data.statuses.reduce((sum, group) => sum + group.count, 0);
                    tab.querySelector('.tab-count').textContent = count(value);
                });
                if (badgeCount(data.statuses, 'invalidated') && !$('view').querySelector('[data-tab="invalidated"]')) {
                    const tabs = $('view').querySelector('.tabs');
                    tabs.insertAdjacentHTML('beforeend', `<button type="button" class="button plain" data-tab="invalidated" aria-pressed="false">
                        Invalidated <span class="tab-count">${count(badgeCount(data.statuses, 'invalidated'))}</span></button>`);
                }
            }
            drawResults();
            renderShell();
            setConnection('live');
        } catch (error) {
            if (error.name === 'AbortError') { return; }
            state.results = null;
            setConnection('error');
            showError(target, error, 'results');
        } finally {
            if (pageRequest === controller) { target.removeAttribute('aria-busy'); }
        }
    }

    async function loadDetail(scroll = true) {
        detailRequest?.abort();
        const section = $('comparison');
        const id = state.detailId;
        state.detail = null;
        if (!section) { return; }
        section.hidden = !id;
        if (!id) { return; }
        const controller = new AbortController();
        detailRequest = controller;
        section.innerHTML = '<p class="empty">Loading comparison…</p>';
        section.setAttribute('aria-busy', 'true');
        if (scroll) { section.scrollIntoView({ block: 'start' }); }
        try {
            const data = await get('detail', { id }, controller.signal);
            if (controller.signal.aborted || state.detailId !== id) { return; }
            state.detail = data;
            section.innerHTML = comparison(data);
            if (scroll) {
                section.scrollIntoView({ block: 'start' });
                $('comparison-title').focus({ preventScroll: true });
            }
        } catch (error) {
            if (error.name !== 'AbortError') { showError(section, error, 'detail'); }
        } finally {
            if (detailRequest === controller) { section.removeAttribute('aria-busy'); }
        }
    }

    function dismissPopovers(except = '') {
        for (const [panel, trigger] of [['search-results', 'global-search'], ['notifications', 'notification-toggle'], ['profile', 'profile-toggle'], ['column-options', 'columns-toggle']]) {
            if (panel === except || !$(panel)) { continue; }
            $(panel).hidden = true;
            $(trigger).setAttribute('aria-expanded', 'false');
        }
    }

    function syncRoute() {
        const fragment = location.hash.slice(1);
        if (fragment === 'main') { return; }
        const [path, query] = fragment.split('?');
        const [candidate, id] = path.split('/');
        const view = Object.hasOwn(labels, candidate) ? candidate : 'overview';
        const activeDetail = view === 'matches' && idPattern.test(id) ? id : '';
        const params = new URLSearchParams(query);
        const sameView = state.view === view;
        dismissPopovers();
        clearTimeout(filterTimer);
        localFeedback('');
        if (view === 'found' && !sameView) {
            Object.assign(state.found, { q: '', category: '', terminal: state.terminal, date: '', status: '', page: 1 });
            state.selected.clear();
        }
        if (view === 'found' && query) {
            state.found.status = params.get('status') || '';
            state.found.date = params.get('date') || '';
            state.found.page = 1;
            state.selected.clear();
        }
        if (view === 'claims' && (!sameView || query || fragment === 'claims')) {
            Object.assign(state.claims, { q: '', status: params.get('status') || '', page: 1 });
        }
        if (view === 'matches' && !sameView) {
            Object.assign(state.matches, { q: '', score: '', status: '', page: 1 });
        }
        if (view === 'matches' && query) {
            state.matches.status = params.get('status') || '';
            state.matches.score = params.get('score') || '';
            state.matches.page = 1;
        }
        state.view = view;
        state.detailId = activeDetail;
        document.title = 'AeroFind | ' + labels[view];
        renderShell();
        if (sameView && view === 'matches' && !query && $('comparison')) {
            drawResults();
            if (!activeDetail) { window.scrollTo(0, 0); }
            loadDetail(Boolean(activeDetail));
            return;
        }
        pageRequest?.abort();
        detailRequest?.abort();
        state.results = null;
        renderView();
        window.scrollTo(0, 0);
        if (view === 'overview' || view === 'reports') {
            refreshOverview();
        } else {
            loadResults();
            if (activeDetail) { loadDetail(); }
        }
    }

    function updateSelection() {
        const checkbox = $('select-all');
        if (!(checkbox instanceof HTMLInputElement) || !state.results) { return; }
        const selected = state.results.rows.filter((item) => state.selected.has(item.id)).length;
        checkbox.checked = selected === state.results.rows.length;
        checkbox.indeterminate = selected > 0 && !checkbox.checked;
        const output = $('results').querySelector('.pagination > span');
        if (output) {
            output.textContent = output.textContent.split(' · ')[0].trim() + (selected ? ` · ${count(selected)} selected` : '');
        }
        const exportButton = $('export-button');
        if (exportButton instanceof HTMLButtonElement && !exportButton.disabled) {
            exportButton.innerHTML = icon('download') + (selected ? 'Export selected' : 'Export CSV');
        }
    }

    function changeFilters(next, { redraw = false, defer = false } = {}) {
        clearTimeout(filterTimer);
        pageRequest?.abort();
        const values = state[state.view];
        if (!values) { return; }
        Object.assign(values, { page: 1 }, next);
        if (state.view === 'found') { state.selected.clear(); updateSelection(); }
        if (redraw && state.view === 'matches') {
            const filterBar = $('view').querySelector('.match-filters');
            filterBar.outerHTML = matchFilters();
            $('match-stats').innerHTML = matchStats();
        }
        if (defer) { filterTimer = setTimeout(loadResults, 245); }
        else { loadResults(); }
    }

    function csvCell(value) {
        let text = String(value ?? '');
        if (/^[\s\uFEFF]*[=+@-]|^[\r\n\t]/.test(text)) { text = "'" + text; }
        return '"' + text.replaceAll('"', '""') + '"';
    }

    async function exportInventory(control) {
        const filters = { ...state.found, page: 1, size: 100 };
        const selected = state.selected.size ? state.results?.rows.filter((row) => state.selected.has(row.id)) : null;
        control.disabled = true;
        control.textContent = 'Exporting…';
        const lines = [['Item ID', 'Item name', 'Category', 'Brand', 'Color', 'Location', 'Terminal', 'Date found', 'Storage', 'Status', 'Age (days)']];
        const add = (items) => items.forEach((item) => lines.push([
            item.number, item.name, item.category, item.brand, item.color, item.location, item.terminal, item.date, item.storage, item.status, item.age
        ]));
        try {
            if (selected) { add(selected); }
            else {
                let data = await get('found', { ...filters, export: '1' });
                const lastPage = Math.ceil(data.total / data.size);
                add(data.rows);
                for (let page = 2; page <= lastPage; page++) {
                    data = await get('found', { ...filters, page, export: '1' });
                    if (data.page !== page) { break; }
                    add(data.rows);
                }
            }
            const csv = lines.map((line) => line.map(csvCell).join(',')).join('\r\n');
            const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
            const link = document.createElement('a');
            link.href = url;
            link.download = 'aerofind-found-items.csv';
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            localFeedback(`Exported ${count(lines.length - 1)} items.`);
        } catch (error) {
            localFeedback(error.message, true);
        } finally {
            control.disabled = false;
            control.innerHTML = icon('download') + (state.selected.size ? 'Export selected' : 'Export CSV');
        }
    }

    function openItem(id) {
        const item = state.results?.rows.find((row) => row.id === id);
        if (!item) { return; }
        dialog.innerHTML = `<h2 id="dialog-title">${escape(item.name)}</h2><p class="record-meta">${escape(item.number)}</p>
            <div class="comparison-record">${photo(item, item.name)}<p>${escape(item.description)}</p><dl>${details([
                ['Category', item.category], ['Brand', item.brand], ['Color', item.color], ['Location', place(item)],
                ['Date found', item.date], ['Storage', item.storage], ['Status', item.status]
            ])}</dl></div>
            <div class="actions">${button('Close', 'close', { attributes: 'data-close-dialog' })}
                ${button('Open ServiceNow record', 'edit', { href: native('found_item', item.id), classes: 'primary' })}</div>`;
        dialog.showModal();
    }

    function openDecision(decision) {
        if (!state.detail) { return; }
        const info = decision === 'info_requested';
        const accept = decision === 'accepted';
        const label = info ? 'Request Additional Information' : accept ? 'Accept Match' : 'Reject Match';
        const item = state.detail.item?.name || state.detail.number;
        dialog.innerHTML = `<form id="decision-form" data-decision="${decision}">
            <h2 id="dialog-title">${label}</h2><p>${escape(item)}</p>
            ${info ? '<p>Ask the passenger for details they can provide without sharing private verification evidence.</p><label>Message to passenger<textarea name="message" required maxlength="1000" autofocus></textarea></label>' :
                `<p>${accept ? 'The claim will move to ownership verification.' : 'This suggestion will be marked as rejected.'}</p>`}
            <p class="red" role="alert" id="decision-error" hidden></p>
            <div class="actions">${button('Cancel', '', { attributes: 'data-close-dialog' })}
                <button class="button ${accept || info ? 'primary' : 'danger'}" type="submit">${label}</button></div>
        </form>`;
        dialog.showModal();
    }

    async function submitDecision(form) {
        const control = form.querySelector('[type="submit"]');
        const cancel = form.querySelector('[data-close-dialog]');
        const errorMessage = $('decision-error');
        const id = state.detailId;
        control.disabled = true;
        cancel.disabled = true;
        errorMessage.hidden = true;
        try {
            const result = await request('/review/' + id, {}, {
                method: 'POST',
                body: JSON.stringify({ decision: form.dataset.decision, message: new FormData(form).get('message') || '' })
            });
            dialog.close();
            localFeedback(result.message);
            await Promise.all([loadResults(), loadDetail(false), refreshOverview()]);
            $('comparison-title')?.focus({ preventScroll: true });
        } catch (error) {
            errorMessage.textContent = error.message;
            errorMessage.hidden = false;
            control.disabled = false;
            cancel.disabled = false;
            if (error.status === 409) {
                await Promise.all([loadResults(), loadDetail(false)]);
                control.disabled = true;
            }
        }
    }

    function globalSearch() {
        clearTimeout(searchTimer);
        searchRequest?.abort();
        const query = globalSearchInput.value.trim();
        if (!query) { dismissPopovers(); return; }
        dismissPopovers('search-results');
        const results = $('search-results');
        results.hidden = false;
        results.innerHTML = '<p>Searching…</p>';
        globalSearchInput.setAttribute('aria-expanded', 'true');
        searchTimer = setTimeout(async () => {
            const controller = new AbortController();
            searchRequest = controller;
            try {
                const rows = await get('search', { q: query }, controller.signal);
                if (controller.signal.aborted || query !== globalSearchInput.value.trim()) { return; }
                results.innerHTML = rows.length ? rows.map((row) => `<a href="${escape(row.table === 'match_record' ? routeToMatch(row.id) : native(row.table, row.id))}">
                    <strong>${escape(row.title || row.number)}</strong><small>${escape(row.number)}</small></a>`).join('') :
                    '<p>No matching items, claims, or matches.</p>';
            } catch (error) {
                if (error.name !== 'AbortError') { results.innerHTML = `<p>${escape(error.message)}</p>`; }
            }
        }, 220);
    }

    function togglePopover(panel, control) {
        const opening = $(panel).hidden;
        dismissPopovers();
        if (opening) {
            $(panel).hidden = false;
            control.setAttribute('aria-expanded', 'true');
        }
    }

    function setTerminal(value) {
        state.terminal = value;
        memory.set('terminal', value);
        renderShell();
        if (state.view === 'found') {
            const filter = $('view').querySelector('[data-filter="terminal"]');
            if (filter instanceof HTMLSelectElement) { filter.value = value; }
            changeFilters({ terminal: value });
        } else {
            state.found.terminal = value;
            if (state.view === 'overview' && state.overview) { renderView(); }
        }
    }

    function focusControl(selector) {
        const control = document.querySelector(selector);
        if (control instanceof HTMLElement) { control.focus(); }
    }

    document.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) { return; }
        const control = event.target.closest('button, a');
        if (!event.target.closest('.search-wrap')) { dismissPopovers(); }
        if (!(control instanceof HTMLElement)) { return; }
        if (control.matches('.skip')) {
            event.preventDefault();
            $('main').focus();
            $('main').scrollIntoView();
            return;
        }
        const { layout, item, sort, page, tab, matchFilter, decision, retry, reset } = control.dataset;
        if (layout) {
            state.grid = layout === 'grid';
            state.selected.clear();
            memory.set('inventory', layout);
            $('view').querySelector('.filters').outerHTML = inventoryFilters();
            drawResults();
            focusControl(`#view [data-layout="${layout}"]`);
        } else if (item) { openItem(item); }
        else if (sort) { changeFilters({ sort }); }
        else if (page) {
            state.selected.clear();
            updateSelection();
            state[state.view].page = Number(page);
            loadResults();
        } else if (tab !== undefined) {
            changeFilters({ status: tab }, { redraw: true });
            focusControl(`#view [data-tab="${tab}"]`);
        } else if (matchFilter) {
            const isBand = ['strong', 'possible'].includes(matchFilter);
            changeFilters({ status: isBand ? 'pending' : matchFilter, score: isBand ? matchFilter : '' }, { redraw: true });
            focusControl(`#view [data-match-filter="${matchFilter}"]`);
        } else if (reset) {
            const filters = { found: { category: '', terminal: '', date: '' }, matches: { score: '' } };
            changeFilters({ q: '', status: '', ...filters[reset] }, { redraw: true });
            if (reset === 'found') { $('view').querySelector('.filters').outerHTML = inventoryFilters(); }
            if (reset === 'claims') { $('view').querySelector('.filters').outerHTML = claimFilters(); }
            focusControl('#view [data-filter="q"]');
        } else if (retry === 'overview') { refreshOverview(); }
        else if (retry === 'results') { loadResults(); loadFacets(); }
        else if (retry === 'detail') { loadDetail(); }
        else if (decision) { openDecision(decision); }
        else if (control.hasAttribute('data-close-dialog')) { dialog.close(); }
        else if (control.id === 'export-button') { exportInventory(control); }
        else if (control.id === 'theme-toggle') {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            memory.set('theme', state.theme);
            setTheme();
        } else if (control.id === 'rail-toggle') {
            state.compact = !state.compact;
            memory.set('compact', String(state.compact));
            setCompact();
        } else if (control.getAttribute('aria-controls') && control.closest('.search-wrap')) {
            togglePopover(control.getAttribute('aria-controls'), control);
        } else if (control.closest('.popover')) {
            dismissPopovers();
        } else if (control.getAttribute('href')?.startsWith('#') && control.getAttribute('href') === location.hash) {
            syncRoute();
        }
    });

    document.addEventListener('change', (event) => {
        const field = event.target;
        if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement)) { return; }
        if (field instanceof HTMLSelectElement && (field.id === 'desk-select' || field.dataset.profileTerminal)) {
            setTerminal(field.value);
        } else if (field instanceof HTMLInputElement && field.dataset.column) {
            const key = field.dataset.column;
            state.columns = field.checked ? [...state.columns, key] : state.columns.filter((name) => name !== key);
            memory.set('hiddenColumns', initialColumns.filter((name) => !state.columns.includes(name)).join(','));
            drawResults();
        } else if (field instanceof HTMLInputElement && field.id === 'select-all') {
            $('results').querySelectorAll('[data-selected-item]').forEach((item) => {
                if (!(item instanceof HTMLInputElement)) { return; }
                item.checked = field.checked;
                if (field.checked) { state.selected.add(item.dataset.selectedItem); }
                else { state.selected.delete(item.dataset.selectedItem); }
            });
            updateSelection();
        } else if (field instanceof HTMLInputElement && field.dataset.selectedItem) {
            if (field.checked) { state.selected.add(field.dataset.selectedItem); }
            else { state.selected.delete(field.dataset.selectedItem); }
            updateSelection();
        } else if (field.dataset.filter && field.dataset.filter !== 'q') {
            changeFilters({ [field.dataset.filter]: field.value });
        }
    });

    document.addEventListener('input', (event) => {
        const field = event.target;
        if (!(field instanceof HTMLInputElement)) { return; }
        if (field === globalSearchInput) { globalSearch(); }
        else if (field.dataset.filter === 'q') { changeFilters({ q: field.value }, { defer: true }); }
    });
    document.addEventListener('submit', (event) => {
        const form = event.target;
        if (!(form instanceof HTMLFormElement)) { return; }
        if (form.id === 'decision-form') {
            event.preventDefault();
            submitDecision(form);
        } else if (form.closest('#profile')) { event.preventDefault(); }
    });
    dialog.addEventListener('cancel', (event) => {
        if (dialog.querySelector('[data-close-dialog]:disabled')) { event.preventDefault(); }
    });
    document.addEventListener('keydown', (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !dialog.open) {
            event.preventDefault();
            globalSearchInput.focus();
            globalSearchInput.select();
        } else if (event.key === 'Escape' && !dialog.open) {
            const open = ['search-results', 'notifications', 'profile', 'column-options'].find((id) => $(id) && !$(id).hidden);
            if (open) {
                focusControl(`[aria-controls="${open}"]`);
                dismissPopovers();
            }
        } else if (event.key === 'ArrowDown' && event.target === globalSearchInput && !$('search-results').hidden) {
            event.preventDefault();
            $('search-results').querySelector('a')?.focus();
        }
    });
    document.addEventListener('error', (event) => {
        if (event.target instanceof HTMLImageElement && event.target.matches('.photo img')) { event.target.remove(); }
    }, true);
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('pageshow', (event) => {
        if (!event.persisted) { return; }
        state.facets = null;
        syncRoute();
        refreshOverview();
        loadFacets();
    });

    document.querySelectorAll('[data-icon]').forEach((element) => { element.innerHTML = icon(element.getAttribute('data-icon')); });
    setTheme();
    setCompact();
    syncClock();
    setInterval(syncClock, 15000);
    syncRoute();
    refreshOverview();
    loadFacets();
    if (/iPhone|iPad|Mac/.test(navigator.platform)) { document.querySelector('kbd').textContent = '⌘ K'; }
})();
