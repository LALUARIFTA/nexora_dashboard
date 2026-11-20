let appState = loadState();
let selectedPaymentIds = new Set();
let currentPage = 1;
const rowsPerPage = 5;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

function persistState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  updateKPIMetrics();
}

// =========================================================================
// 2. SIDEBAR ACCORDION NAVIGATION (WITH SUB-MENUS)
// =========================================================================
const MENU_ITEMS = [
  { id: 'Dashboard', label: 'Dashboard', subs: [], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"/>' },
  { id: 'Products', label: 'Products', subs: ['Catalog Grid', 'Stock Alerts'], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>' },
  { id: 'Customers', label: 'Customers', subs: ['Client Directory', 'VIP Tiers'], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>' },
  { id: 'Vendors', label: 'Vendors', subs: ['Approved Suppliers', 'Contracts'], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 21h18M4 10h16M5 6l7-3 7 3M4 10v11m16-11v11M8 14v3m4-3v3m4-3v3"/>' },
  { id: 'Inventory', label: 'Inventory', subs: ['Warehouse Stock', 'Audit Logs'], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>' },
  { id: 'Order', label: 'Order', subs: ['Running Sales', 'Completed Orders'], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>' },
  { id: 'Report', label: 'Report', subs: ['Financial Reports', 'Export Center'], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>' },
];

const GENERAL_ITEMS = [
  { id: 'Evaluation', label: 'Evaluation', subs: ['KPI Scorecards', 'Quarterly Review'], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>' },
  { id: 'Sales by Margin', label: 'Sales by Margin', subs: ['Category Margins', 'Net Yield'], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/>' },
  { id: 'Staff', label: 'Staff', subs: ['Team Roster', 'Departments'], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>' },
  { id: 'Pricelist', label: 'Pricelist', subs: ['Standard Rates', 'Enterprise Tiers'], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>' },
  { id: 'Setup', label: 'Setup', subs: [], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>' },
  { id: 'Clock In/Out', label: 'Clock In/Out', subs: [], icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>' },
];

function handleMenuClick(menuId, hasSubs) {
  if (hasSubs) {
    const idx = appState.expandedMenus.indexOf(menuId);
    if (idx === -1) appState.expandedMenus.push(menuId);
    else appState.expandedMenus.splice(idx, 1);
  }
  switchView(menuId);
}

function renderSidebar() {
  const renderGroup = (items, containerId) => {
    const container = document.getElementById(containerId);
    container.innerHTML = items.map(item => {
      const isActive = appState.activeMenu === item.id;
      const hasSubs = item.subs && item.subs.length > 0;
      const isExpanded = appState.expandedMenus.includes(item.id);

      return `
        <div>
          <button
            onclick="handleMenuClick('${item.id}', ${hasSubs})"
            class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[12.5px] font-medium transition-all ${
              isActive
                ? 'bg-brand-900 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-brand-900'
            }"
          >
            <span class="flex items-center gap-2.5">
              <svg class="w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${item.icon}
              </svg>
              <span>${item.label}</span>
            </span>
            ${hasSubs ? `<span class="text-[11px] transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''} ${isActive ? 'text-indigo-200' : 'text-slate-400'}">›</span>` : ''}
          </button>
          ${hasSubs && isExpanded ? `
            <div class="mt-1 ml-6 pl-2.5 border-l border-slate-200 space-y-0.5">
              ${item.subs.map(sub => `
                <button
                  onclick="switchView('${item.id}', '${sub}')"
                  class="w-full text-left px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium transition-colors ${
                    appState.activeSubTab === sub && isActive
                      ? 'text-brand-600 bg-brand-50 font-semibold'
                      : 'text-slate-500 hover:text-brand-900 hover:bg-slate-50'
                  }"
                >
                  ${sub}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  };

  renderGroup(MENU_ITEMS, 'navMenuGroup');
  renderGroup(GENERAL_ITEMS, 'navGeneralGroup');
}

function switchView(menuId, subTab = '') {
  appState.activeMenu = menuId;
  appState.activeSubTab = subTab;
  renderSidebar();
  toggleMobileSidebar(false);

  const dashView = document.getElementById('dashboardView');
  const subView = document.getElementById('subModuleView');

  if (menuId === 'Dashboard') {
    dashView.classList.remove('hidden');
    subView.classList.add('hidden');
    renderAllDashboardWidgets();
  } else {
    dashView.classList.add('hidden');
    subView.classList.remove('hidden');
    renderDomainModule(menuId, subTab);
  }
}

// =========================================================================
// 3. KPI METRICS & COUNT-UP ANIMATION
// =========================================================================
function animateValue(el, endVal, prefix = '', suffix = '', decimals = 0) {
  if (!el) return;
  const duration = 520;
  const startTime = performance.now();
  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = endVal * eased;
    el.textContent = `${prefix}${current.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function updateKPIMetrics(animate = false) {
  const paymentsSum = appState.payments.reduce((acc, p) => acc + Number(p.cash || 0), 0);
  const totalProfit = appState.baseNetProfit + paymentsSum;
  const totalRecords = appState.baseRecordsOffset + appState.payments.length;
  const runningCount = appState.orders.filter(o => o.status === 'Running').length + 9; // Base 9 + 3 initial running = 12
  const pendingCount = appState.payments.filter(p => p.status === 'Pending').length + 1;

  const profitEl = document.getElementById('kpiNetProfit');
  const recordsEl = document.getElementById('kpiPaymentsCount');
  const salesEl = document.getElementById('kpiRunningSales');
  const pendingEl = document.getElementById('kpiPendingCount');

  if (animate) {
    animateValue(profitEl, totalProfit, '$', '', 2);
    animateValue(recordsEl, totalRecords, '', ' Records', 0);
    animateValue(salesEl, runningCount, '', '', 0);
    animateValue(pendingEl, pendingCount, '', '', 0);
  } else {
    profitEl.textContent = '$' + totalProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    recordsEl.textContent = `${totalRecords} Records`;
    salesEl.textContent = runningCount;
    pendingEl.textContent = pendingCount;
  }
}

// =========================================================================
// 4. SALES SUMMARY BAR CHART
// =========================================================================
function setChartTimeframe(tf) {
  appState.activeTimeframe = tf;
  appState.activeBarIndex = CHART_DATASETS[tf].defaultHighlight;
  document.querySelectorAll('.tf-btn').forEach(btn => {
    const active = btn.dataset.tf === tf;
    btn.className = active
      ? 'tf-btn px-3 py-1 rounded-full text-[11px] font-semibold bg-brand-900 text-white shadow-2xs transition-all'
      : 'tf-btn px-3 py-1 rounded-full text-[11px] font-medium text-slate-500 hover:text-slate-900 transition-all';
  });
  renderSalesChart();
}

function selectChartBar(idx) {
  appState.activeBarIndex = idx;
  renderSalesChart();
}

function renderSalesChart() {
  const dataset = CHART_DATASETS[appState.activeTimeframe];
  document.getElementById('salesSummaryTotal').textContent = dataset.total;
  const container = document.getElementById('salesBarsContainer');
  container.innerHTML = dataset.values.map((val, idx) => {
    const isHighlighted = idx === appState.activeBarIndex;
    const heightPct = Math.max(18, Math.min(96, val + 12));
    return `
      <div onclick="selectChartBar(${idx})" class="flex flex-col items-center h-full justify-end cursor-pointer group relative">
        ${isHighlighted ? `
          <div class="mb-2 px-2 py-0.5 rounded-md bg-brand-900 text-white text-[10.5px] font-bold shadow-sm relative">
            ${val}%
            <span class="w-2 h-2 bg-brand-900 rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-1"></span>
          </div>
        ` : `
          <div class="mb-2 px-1.5 py-0.5 rounded bg-slate-800 text-white text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
            ${val}%
          </div>
        `}
        <div style="height: ${heightPct}%" class="w-full max-w-[38px] rounded-t-xl chart-bar-fill ${isHighlighted ? 'bar-striped shadow-sm' : 'bg-brand-900/90 group-hover:bg-brand-600'}"></div>
        <span class="mt-2.5 text-[11px] font-semibold ${isHighlighted ? 'text-brand-900' : 'text-slate-400'}">${dataset.days[idx]}</span>
      </div>
    `;
  }).join('');
}

// =========================================================================
// 5. REPORTS STACKED CARDS + SLIDE-OVER AUDIT DRAWER
// =========================================================================
const REPORT_THEMES = {
  indigo: { bg: 'bg-[#EEF2FF]', border: 'border-l-[#4F46E5]', hover: 'hover:bg-[#E0E7FF]/70' },
  sky: { bg: 'bg-[#E0F2FE]/80', border: 'border-l-[#0284C7]', hover: 'hover:bg-[#E0F2FE]' },
  emerald: { bg: 'bg-[#DCFCE7]/75', border: 'border-l-[#10B981]', hover: 'hover:bg-[#DCFCE7]' },
  amber: { bg: 'bg-[#FEF3C7]/80', border: 'border-l-[#F59E0B]', hover: 'hover:bg-[#FEF3C7]' },
};

function renderReportsList(searchQuery = '') {
  const container = document.getElementById('reportsListContainer');
  const filtered = appState.reports.filter(r =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.dueDate.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filtered.length === 0) {
    container.innerHTML = `<div class="text-center py-8 text-[12px] text-slate-400">Tidak ada report ditemukan.</div>`;
    return;
  }

  container.innerHTML = filtered.map(rep => {
    const theme = REPORT_THEMES[rep.theme] || REPORT_THEMES.indigo;
    return `
      <div class="group flex items-center justify-between px-4 py-3 rounded-xl ${theme.bg} ${theme.hover} border-l-4 ${theme.border} transition-all">
        <div class="min-w-0 pr-2 cursor-pointer" onclick="openReportDrawer('${rep.id}')">
          <h4 class="text-[13px] font-bold text-slate-900 truncate">${rep.title}</h4>
          <p class="text-[11px] text-slate-500 mt-0.5">Due date: ${rep.dueDate}</p>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button onclick="openReportModal('${rep.id}')" title="Edit Report" class="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-slate-600 hover:text-brand-600 flex items-center justify-center text-xs shadow-2xs transition-all">✎</button>
          <button onclick="confirmDeleteReport('${rep.id}')" title="Hapus Report" class="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-full bg-white/90 hover:bg-rose-50 text-slate-600 hover:text-rose-600 flex items-center justify-center text-xs shadow-2xs transition-all">✕</button>
          <button onclick="openReportDrawer('${rep.id}')" title="Buka Detail & Audit" class="w-7 h-7 rounded-full bg-white hover:scale-105 text-slate-700 flex items-center justify-center text-xs font-semibold shadow-2xs transition-transform">↗</button>
        </div>
      </div>
    `;
  }).join('');
}

let activeDrawerReportId = null;

function openReportDrawer(id) {
  const rep = appState.reports.find(r => r.id === id);
  if (!rep) return;
  activeDrawerReportId = id;
  if (!rep.checklist) {
    rep.checklist = [
      { label: 'Verifikasi sumber data ledger', done: true },
      { label: 'Persetujuan final Administrator', done: false }
    ];
  }

  document.getElementById('drawerReportTitle').textContent = rep.title;
  document.getElementById('drawerReportDue').textContent = `Due date: ${rep.dueDate}`;
  document.getElementById('drawerVerifiedAmount').textContent = document.getElementById('kpiNetProfit').textContent;
  document.getElementById('drawerEditBtn').onclick = () => {
    closeReportDrawer();
    openReportModal(rep.id);
  };

  renderDrawerChecklist(rep);
  document.getElementById('reportDrawerBackdrop').classList.remove('hidden');
}

function renderDrawerChecklist(rep) {
  const doneCount = rep.checklist.filter(c => c.done).length;
  const pct = Math.round((doneCount / Math.max(1, rep.checklist.length)) * 100);
  document.getElementById('drawerProgressPct').textContent = `${pct}%`;

  document.getElementById('drawerChecklistContainer').innerHTML = rep.checklist.map((item, idx) => `
    <label class="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
      <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleReportChecklistItem(${idx})" class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500" />
      <span class="text-[12.5px] ${item.done ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}">${item.label}</span>
    </label>
  `).join('');
}

function toggleReportChecklistItem(idx) {
  const rep = appState.reports.find(r => r.id === activeDrawerReportId);
  if (!rep) return;
  rep.checklist[idx].done = !rep.checklist[idx].done;
  persistState();
  renderDrawerChecklist(rep);
}

function closeReportDrawer() {
  document.getElementById('reportDrawerBackdrop').classList.add('hidden');
}

function exportReportSummary() {
  closeReportDrawer();
  showToast('Ringkasan audit laporan berhasil diekspor', 'success');
}

// =========================================================================
// 6. PAYMENTS TABLE (CRUD, FILTER, SORT, PAGINATION, BULK DELETE)
// =========================================================================
function getStatusBadgeHTML(status) {
  if (status === 'Completed') {
    return `<span class="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">Completed</span>`;
  }
  if (status === 'In Progress') {
    return `<span class="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/60">In Progress</span>`;
  }
  return `<span class="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200/70">Pending</span>`;
}

function toggleFilterBar() {
  document.getElementById('paymentsFilterBar').classList.toggle('hidden');
}

function filterPaymentsByStatus(status) {
  document.getElementById('paymentsFilterBar').classList.remove('hidden');
  document.getElementById('paymentStatusFilter').value = status;
  currentPage = 1;
  renderPaymentsTable();
  scrollToPayments();
}

function scrollToPayments() {
  document.getElementById('paymentsCardSection').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function cycleSort(field) {
  const sel = document.getElementById('paymentSortSelect');
  if (field === 'cash') sel.value = sel.value === 'cash-desc' ? 'cash-asc' : 'cash-desc';
  else sel.value = sel.value === 'date-desc' ? 'default' : 'date-desc';
  renderPaymentsTable();
}

const PAYMENT_TEXT_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };

function escapePaymentText(text) {
  return text.replace(/[&<>]/g, character => PAYMENT_TEXT_ENTITIES[character]);
}

function renderPaymentsTable() {
  const globalQ = (document.getElementById('globalSearchInput')?.value || '').toLowerCase();
  const localQ = (document.getElementById('paymentSearchInput')?.value || '').toLowerCase();
  const statusFilter = document.getElementById('paymentStatusFilter')?.value || 'ALL';
  const sortBy = document.getElementById('paymentSortSelect')?.value || 'default';

  let list = appState.payments.filter(p => {
    const matchesQuery = p.code.toLowerCase().includes(localQ) || p.date.toLowerCase().includes(localQ) || p.status.toLowerCase().includes(localQ) || String(p.cash).includes(localQ);
    const matchesGlobal = !globalQ || p.code.toLowerCase().includes(globalQ) || p.status.toLowerCase().includes(globalQ) || p.date.toLowerCase().includes(globalQ);
    const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchesQuery && matchesGlobal && matchesStatus;
  });

  if (sortBy === 'cash-desc') list.sort((a, b) => b.cash - a.cash);
  if (sortBy === 'cash-asc') list.sort((a, b) => a.cash - b.cash);
  if (sortBy === 'date-desc') list.sort((a, b) => new Date(b.date) - new Date(a.date));

  const totalItems = list.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  if (currentPage > totalPages) currentPage = totalPages;

  const startIdx = (currentPage - 1) * rowsPerPage;
  const paginated = list.slice(startIdx, startIdx + rowsPerPage);

  const tbody = document.getElementById('paymentsTableBody');
  if (paginated.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="py-7 text-center text-[12px] text-slate-400">Tidak ada data pembayaran ditemukan.</td></tr>`;
  } else {
    tbody.innerHTML = paginated.map(row => {
      const isChecked = selectedPaymentIds.has(row.id);
      return `
        <tr class="group hover:bg-slate-50/90 transition-colors ${isChecked ? 'bg-brand-50/40' : ''}">
          <td class="py-2.5 pl-1 pr-2">
            <div class="flex items-center gap-2">
              <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleSinglePaymentSelect('${row.id}', this.checked)" class="w-3.5 h-3.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500 cursor-pointer" />
              <span class="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold text-[11.5px] inline-flex items-center justify-center shrink-0">${escapePaymentText(row.code)}</span>
            </div>
          </td>
          <td class="py-2.5 px-2 text-slate-600 font-medium whitespace-nowrap">${escapePaymentText(row.date)}</td>
          <td class="py-2.5 px-2 font-bold text-slate-900 whitespace-nowrap">$${Number(row.cash).toFixed(2)}</td>
          <td class="py-2.5 px-2 text-slate-500 font-medium whitespace-nowrap">$${Number(row.rounding).toFixed(2)}</td>
          <td class="py-2.5 px-2 text-right whitespace-nowrap">${getStatusBadgeHTML(row.status)}</td>
          <td class="py-2.5 pl-2 pr-1 text-right whitespace-nowrap">
            <div class="inline-flex items-center gap-1">
              <button onclick="openPaymentModal('${row.id}')" title="Edit" class="p-1 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-colors">✎</button>
              <button onclick="confirmDeletePayment('${row.id}')" title="Hapus" class="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors">✕</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  document.getElementById('paymentsPagination').innerHTML = `
    <span>Menampilkan <b>${paginated.length}</b> dari <b>${totalItems}</b> baris</span>
    <div class="inline-flex items-center gap-1">
      <button ${currentPage <= 1 ? 'disabled' : ''} onclick="changePaymentsPage(${currentPage - 1})" class="px-2 py-0.5 rounded border border-slate-200 disabled:opacity-40 hover:bg-slate-50">Prev</button>
      <span class="px-2 font-semibold text-slate-700">${currentPage}/${totalPages}</span>
      <button ${currentPage >= totalPages ? 'disabled' : ''} onclick="changePaymentsPage(${currentPage + 1})" class="px-2 py-0.5 rounded border border-slate-200 disabled:opacity-40 hover:bg-slate-50">Next</button>
    </div>
  `;
  updateBulkDeleteUI();
}

function changePaymentsPage(page) { currentPage = page; renderPaymentsTable(); }
function toggleSinglePaymentSelect(id, checked) { if (checked) selectedPaymentIds.add(id); else selectedPaymentIds.delete(id); updateBulkDeleteUI(); }
function toggleSelectAllPayments(checked) {
  if (checked) appState.payments.forEach(p => selectedPaymentIds.add(p.id));
  else selectedPaymentIds.clear();
  renderPaymentsTable();
}
function updateBulkDeleteUI() {
  const btn = document.getElementById('bulkDeleteBtn');
  const countLbl = document.getElementById('selectedCountLabel');
  if (selectedPaymentIds.size > 0) {
    btn.classList.remove('hidden'); btn.classList.add('inline-flex');
    countLbl.textContent = selectedPaymentIds.size;
  } else {
    btn.classList.add('hidden'); btn.classList.remove('inline-flex');
  }
}

// =========================================================================
// 7. CALENDAR WIDGET
// =========================================================================
function renderCalendarWidget() {
  const grid = document.getElementById('calendarDaysGrid');
  const prevMonthDays = [27, 28, 29, 30, 31];
  let cellsHTML = prevMonthDays.map(d => `<div class="py-1.5 text-slate-300 font-medium select-none">${d}</div>`).join('');

  for (let day = 1; day <= 30; day++) {
    const isSelected = day === appState.selectedCalendarDay;
    const formattedDay = day < 10 ? `0${day}` : `${day}`;
    cellsHTML += `
      <button onclick="selectCalendarDate(${day})" class="py-1.5 mx-auto w-8 h-8 rounded-lg font-semibold transition-all flex items-center justify-center ${
        isSelected ? 'bg-brand-900 text-white shadow-xs scale-105' : 'text-slate-700 hover:bg-brand-50 hover:text-brand-700'
      }">${formattedDay}</button>
    `;
  }
  grid.innerHTML = cellsHTML;
  document.getElementById('selectedCalDateLabel').textContent = `October ${appState.selectedCalendarDay}, 2024`;
  document.getElementById('selectedCalAmountLabel').textContent = CALENDAR_DAILY_AMOUNTS[appState.selectedCalendarDay] || '$18,434.76';
}

function selectCalendarDate(day) {
  appState.selectedCalendarDay = day;
  persistState();
  renderCalendarWidget();
}

// =========================================================================
// 8. MODALS & CRUD HANDLERS
// =========================================================================
function openModal(id) {
  const m = document.getElementById(id);
  m.classList.remove('hidden'); m.classList.add('flex');
}
function closeModal(id) {
  const m = document.getElementById(id);
  m.classList.add('hidden'); m.classList.remove('flex');
}

function openPaymentModal(id = null) {
  if (id) {
    const item = appState.payments.find(p => p.id === id);
    if (!item) return;
    document.getElementById('paymentModalTitle').textContent = 'Edit Payment Record';
    document.getElementById('editPaymentId').value = item.id;
    document.getElementById('payCodeInput').value = item.code;
    document.getElementById('payDateInput').value = item.date;
    document.getElementById('payCashInput').value = item.cash;
    document.getElementById('payRoundingInput').value = item.rounding;
    document.getElementById('payStatusInput').value = item.status;
  } else {
    document.getElementById('paymentModalTitle').textContent = 'Tambah Payment Record';
    document.getElementById('editPaymentId').value = '';
    document.getElementById('payCodeInput').value = String.fromCharCode(65 + (appState.payments.length % 26));
    document.getElementById('payDateInput').value = '12/15/2024';
    document.getElementById('payCashInput').value = '149.00';
    document.getElementById('payRoundingInput').value = Number(appState.settings.defaultRounding || 0.50).toFixed(2);
    document.getElementById('payStatusInput').value = 'Completed';
  }
  openModal('paymentModal');
}

function savePaymentForm(e) {
  e.preventDefault();
  const id = document.getElementById('editPaymentId').value;
  const payload = {
    code: document.getElementById('payCodeInput').value.trim().toUpperCase() || 'X',
    date: document.getElementById('payDateInput').value.trim(),
    cash: parseFloat(document.getElementById('payCashInput').value) || 0,
    rounding: parseFloat(document.getElementById('payRoundingInput').value) || 0,
    status: document.getElementById('payStatusInput').value,
  };
  if (id) {
    const idx = appState.payments.findIndex(p => p.id === id);
    if (idx !== -1) appState.payments[idx] = { ...appState.payments[idx], ...payload };
    showToast('Data pembayaran diperbarui', 'success');
  } else {
    appState.payments.unshift({ id: 'pay-' + Date.now(), ...payload });
    showToast('Payment record baru ditambahkan', 'success');
  }
  persistState();
  renderPaymentsTable();
  closeModal('paymentModal');
}

function confirmDeletePayment(id) {
  document.getElementById('confirmDeleteText').textContent = 'Hapus transaksi pembayaran ini dari daftar?';
  document.getElementById('confirmDeleteActionBtn').onclick = () => {
    appState.payments = appState.payments.filter(p => p.id !== id);
    selectedPaymentIds.delete(id);
    persistState();
    renderPaymentsTable();
    closeModal('confirmDeleteModal');
    showToast('Transaksi pembayaran dihapus', 'info');
  };
  openModal('confirmDeleteModal');
}

function bulkDeletePayments() {
  const count = selectedPaymentIds.size;
  if (count === 0) return;
  document.getElementById('confirmDeleteText').textContent = `Hapus ${count} transaksi pembayaran yang dipilih?`;
  document.getElementById('confirmDeleteActionBtn').onclick = () => {
    appState.payments = appState.payments.filter(p => !selectedPaymentIds.has(p.id));
    selectedPaymentIds.clear();
    document.getElementById('selectAllPayments').checked = false;
    persistState();
    renderPaymentsTable();
    closeModal('confirmDeleteModal');
    showToast(`${count} transaksi dihapus`, 'info');
  };
  openModal('confirmDeleteModal');
}

function openReportModal(id = null) {
  if (id) {
    const item = appState.reports.find(r => r.id === id);
    if (!item) return;
    document.getElementById('reportModalTitle').textContent = 'Edit Report';
    document.getElementById('editReportId').value = item.id;
    document.getElementById('repTitleInput').value = item.title;
    document.getElementById('repDueInput').value = item.dueDate;
    document.getElementById('repThemeInput').value = item.theme;
  } else {
    document.getElementById('reportModalTitle').textContent = 'Tambah Report Baru';
    document.getElementById('editReportId').value = '';
    document.getElementById('repTitleInput').value = '';
    document.getElementById('repDueInput').value = 'Dec 10, 2024';
    document.getElementById('repThemeInput').value = 'indigo';
  }
  openModal('reportModal');
}

function saveReportForm(e) {
  e.preventDefault();
  const id = document.getElementById('editReportId').value;
  const payload = {
    title: document.getElementById('repTitleInput').value.trim(),
    dueDate: document.getElementById('repDueInput').value.trim(),
    theme: document.getElementById('repThemeInput').value,
  };
  if (id) {
    const idx = appState.reports.findIndex(r => r.id === id);
    if (idx !== -1) appState.reports[idx] = { ...appState.reports[idx], ...payload };
    showToast('Report berhasil diperbarui', 'success');
  } else {
    appState.reports.push({
      id: 'rep-' + Date.now(),
      ...payload,
      checklist: [{ label: 'Verifikasi data laporan', done: false }]
    });
    showToast('Report baru ditambahkan', 'success');
  }
  persistState();
  renderReportsList();
  closeModal('reportModal');
}

function confirmDeleteReport(id) {
  document.getElementById('confirmDeleteText').textContent = 'Hapus kartu report ini dari daftar tugas?';
  document.getElementById('confirmDeleteActionBtn').onclick = () => {
    appState.reports = appState.reports.filter(r => r.id !== id);
    persistState();
    renderReportsList();
    closeModal('confirmDeleteModal');
    showToast('Report dihapus', 'info');
  };
  openModal('confirmDeleteModal');
}
