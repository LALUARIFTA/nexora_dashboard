// =========================================================================
// 9. BESPOKE DOMAIN MODULES (PRODUCTS, CUSTOMERS, ORDERS, CLOCK IN/OUT, SETUP)
// =========================================================================
function renderDomainModule(moduleName, subTab = '') {
  const container = document.getElementById('subModuleView');
  const breadcrumb = subTab ? `${moduleName} / <span class="text-slate-600">${subTab}</span>` : moduleName;

  // 1) CLOCK IN / OUT ATTENDANCE TRACKER
  if (moduleName === 'Clock In/Out') {
    container.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4 animate-stagger">
        <div>
          <h1 class="text-[22px] font-bold text-slate-900">Attendance & Shift Clock In/Out</h1>
          <p class="text-[12.5px] text-slate-500 mt-0.5">Catat kehadiran shift tim operasional Head Office secara real-time.</p>
        </div>
        <button onclick="switchView('Dashboard')" class="px-4 py-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-[12.5px] font-semibold text-slate-700">← Dashboard</button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-stagger delay-1">
        <div class="lg:col-span-5 rounded-2xl bg-brand-900 p-6 text-white shadow-card flex flex-col justify-between">
          <div>
            <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${appState.isClockedIn ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}">
              ${appState.isClockedIn ? '● Sedang Bertugas (Clocked In)' : '○ Shift Berakhir'}
            </span>
            <div id="liveDigitalClock" class="text-[34px] font-extrabold tracking-tight mt-4">--:--:--</div>
            <p class="text-[12px] text-indigo-200/80 mt-1">Head Office • Jakarta / Mataram Standard Time</p>
          </div>
          <div class="mt-6 pt-5 border-t border-white/10 flex gap-3">
            <button onclick="toggleClockShift()" class="flex-1 py-2.5 px-4 rounded-xl font-bold text-[13px] transition-all ${
              appState.isClockedIn ? 'bg-rose-600 hover:bg-rose-700 text-white' : 'bg-emerald-500 hover:bg-emerald-600 text-slate-950'
            }">
              ${appState.isClockedIn ? 'Clock Out Sekarang' : 'Clock In Shift Baru'}
            </button>
          </div>
        </div>

        <div class="lg:col-span-7 rounded-2xl bg-white border border-slate-100 p-5 shadow-card">
          <h3 class="text-[14px] font-bold text-slate-900 mb-3">Riwayat Absensi Shift</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-[12.5px]">
              <thead>
                <tr class="text-[11px] text-slate-400 border-b border-slate-100">
                  <th class="py-2">Tanggal</th><th class="py-2">Clock In</th><th class="py-2">Clock Out</th><th class="py-2">Durasi</th><th class="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${appState.clockLogs.map(log => `
                  <tr>
                    <td class="py-2.5 font-semibold text-slate-800">${log.date}</td>
                    <td class="py-2.5 text-slate-600">${log.clockIn}</td>
                    <td class="py-2.5 text-slate-600">${log.clockOut}</td>
                    <td class="py-2.5 font-medium text-slate-700">${log.duration}</td>
                    <td class="py-2.5 text-right">${getStatusBadgeHTML(log.status === 'On Duty' ? 'In Progress' : 'Completed')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    startLiveClock();
    return;
  }

  // 2) ORDERS (RUNNING SALES) MODULE
  if (moduleName === 'Order') {
    container.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4 animate-stagger">
        <div>
          <div class="text-[11.5px] font-semibold text-brand-600 mb-1"><button onclick="switchView('Dashboard')" class="hover:underline">Dashboard</button> / ${breadcrumb}</div>
          <h1 class="text-[22px] font-bold text-slate-900">Order & Running Sales Pipeline</h1>
          <p class="text-[12.5px] text-slate-500 mt-0.5">Ubah status order untuk memperbarui angka Running Sales di Dashboard secara otomatis.</p>
        </div>
        <div class="flex gap-2">
          <button onclick="addNewRunningOrder()" class="px-4 py-2 rounded-full bg-brand-900 hover:bg-brand-800 text-white text-[12.5px] font-semibold">+ Buat Order Baru</button>
        </div>
      </div>

      <div class="rounded-2xl bg-white border border-slate-100 p-5 shadow-card animate-stagger delay-1 overflow-x-auto">
        <table class="w-full text-left text-[12.5px]">
          <thead>
            <tr class="text-[11px] text-slate-400 border-b border-slate-100">
              <th class="py-2.5">Order ID</th><th class="py-2.5">Customer</th><th class="py-2.5">Items</th><th class="py-2.5">Tanggal</th><th class="py-2.5">Total</th><th class="py-2.5 text-right">Status Pipeline</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${appState.orders.map(ord => `
              <tr class="hover:bg-slate-50">
                <td class="py-3 font-bold text-brand-700">${ord.id}</td>
                <td class="py-3 font-semibold text-slate-900">${ord.customer}</td>
                <td class="py-3 text-slate-600">${ord.items}</td>
                <td class="py-3 text-slate-500">${ord.date}</td>
                <td class="py-3 font-bold text-slate-900">$${ord.total.toFixed(2)}</td>
                <td class="py-3 text-right">
                  <select onchange="updateOrderStatus('${ord.id}', this.value)" class="px-2.5 py-1 rounded-full text-[11.5px] font-semibold border border-slate-200 bg-white">
                    <option value="Running" ${ord.status === 'Running' ? 'selected' : ''}>Running</option>
                    <option value="Delivered" ${ord.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                  </select>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    return;
  }

  // 3) CUSTOMERS & STAFF DIRECTORY
  if (moduleName === 'Customers' || moduleName === 'Staff' || moduleName === 'Vendors') {
    container.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4 animate-stagger">
        <div>
          <div class="text-[11.5px] font-semibold text-brand-600 mb-1"><button onclick="switchView('Dashboard')" class="hover:underline">Dashboard</button> / ${breadcrumb}</div>
          <h1 class="text-[22px] font-bold text-slate-900">${moduleName} Directory</h1>
          <p class="text-[12.5px] text-slate-500 mt-0.5">Manajemen relasi mitra, akun korporat, dan kontribusi pendapatan.</p>
        </div>
        <button onclick="switchView('Dashboard')" class="px-4 py-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-[12.5px] font-semibold text-slate-700">← Kembali</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 animate-stagger delay-1">
        ${appState.customers.map(c => `
          <div class="card-interactive rounded-2xl bg-white border border-slate-100 p-5 shadow-card flex items-center gap-4">
            <img
              src="${c.avatar}"
              alt="${c.contact}"
              onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 rx=%2250%22 fill=%22%234F46E5%22/><text x=%2250%22 y=%2258%22 font-size=%2236%22 font-family=%22sans-serif%22 font-weight=%22bold%22 fill=%22white%22 text-anchor=%22middle%22>NX</text></svg>';"
              class="w-14 h-14 rounded-full object-cover ring-2 ring-brand-50 shrink-0"
            />
            <div class="min-w-0">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-50 text-brand-700">${c.tier}</span>
              <h4 class="text-[14px] font-bold text-slate-900 truncate mt-1">${c.name}</h4>
              <p class="text-[11.5px] text-slate-500 truncate">${c.contact} • ${c.email}</p>
              <p class="text-[12.5px] font-extrabold text-brand-900 mt-1.5">Total: $${c.spent.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  // 4) SETUP & WORKSPACE CONFIGURATION
  if (moduleName === 'Setup') {
    container.innerHTML = `
      <div class="max-w-2xl space-y-5 animate-stagger">
        <div>
          <h1 class="text-[22px] font-bold text-slate-900">Workspace Setup & Preferences</h1>
          <p class="text-[12.5px] text-slate-500 mt-0.5">Konfigurasi identitas profil administrator dan parameter standar transaksi.</p>
        </div>
        <form onsubmit="saveWorkspaceSettings(event)" class="rounded-2xl bg-white border border-slate-100 p-6 shadow-card space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-[11.5px] font-semibold text-slate-700 mb-1">Nama Administrator</label>
              <input id="setUserName" type="text" value="${appState.settings.userName}" class="w-full px-3.5 py-2 text-[13px] rounded-xl border border-slate-200 focus:border-brand-600 focus:outline-none" />
            </div>
            <div>
              <label class="block text-[11.5px] font-semibold text-slate-700 mb-1">Email Administrator</label>
              <input id="setUserEmail" type="email" value="${appState.settings.userEmail}" class="w-full px-3.5 py-2 text-[13px] rounded-xl border border-slate-200 focus:border-brand-600 focus:outline-none" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-[11.5px] font-semibold text-slate-700 mb-1">Cabang Kantor</label>
              <input id="setOfficeBranch" type="text" value="${appState.settings.officeBranch}" class="w-full px-3.5 py-2 text-[13px] rounded-xl border border-slate-200 focus:border-brand-600 focus:outline-none" />
            </div>
            <div>
              <label class="block text-[11.5px] font-semibold text-slate-700 mb-1">Default Rounding ($)</label>
              <input id="setDefaultRound" type="number" step="0.01" value="${appState.settings.defaultRounding}" class="w-full px-3.5 py-2 text-[13px] rounded-xl border border-slate-200 focus:border-brand-600 focus:outline-none" />
            </div>
          </div>
          <div class="pt-3 border-t border-slate-100 flex justify-end">
            <button type="submit" class="px-5 py-2 rounded-full bg-brand-900 hover:bg-brand-800 text-white text-[12.5px] font-semibold">Simpan Konfigurasi</button>
          </div>
        </form>
      </div>
    `;
    return;
  }

  // 5) DEFAULT: PRODUCTS / INVENTORY / PRICELIST / REPORT / MARGIN CATALOG CRUD
  const filteredProds = subTab === 'Stock Alerts'
    ? appState.products.filter(p => p.status === 'Low Stock' || p.stock < 25)
    : appState.products;

  container.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-stagger">
      <div>
        <div class="flex items-center gap-2 text-[11.5px] font-semibold text-brand-600 mb-1">
          <button onclick="switchView('Dashboard')" class="hover:underline">Dashboard</button>
          <span>/</span>
          <span class="text-slate-400">${breadcrumb}</span>
        </div>
        <h1 class="text-[22px] font-bold tracking-tight text-slate-900">${moduleName} Management</h1>
        <p class="text-[12.5px] text-slate-500 mt-0.5">Kelola katalog produk, harga jual, dan level stok inventaris secara real-time.</p>
      </div>
      <div class="flex items-center gap-2.5">
        <button onclick="switchView('Dashboard')" class="px-4 py-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-[12.5px] font-semibold text-slate-700">← Dashboard</button>
        <button onclick="openProductModal()" class="px-4 py-2 rounded-full bg-brand-900 hover:bg-brand-800 text-white text-[12.5px] font-semibold">+ Tambah Item</button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-stagger delay-1">
      ${filteredProds.map(prod => `
        <div class="card-interactive rounded-2xl bg-white border border-slate-100 overflow-hidden shadow-card flex flex-col justify-between">
          <div>
            <div class="h-36 w-full bg-slate-100 overflow-hidden relative">
              <img
                src="${prod.img}"
                alt="${prod.name}"
                onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 200%22><rect width=%22400%22 height=%22200%22 fill=%22%23EEF2FF%22/><text x=%22200%22 y=%22108%22 font-size=%2220%22 font-family=%22sans-serif%22 font-weight=%22bold%22 fill=%22%231E1B4B%22 text-anchor=%22middle%22>NEXORA PRODUCT</text></svg>';"
                class="w-full h-full object-cover"
              />
              <span class="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-white/95 text-brand-900 shadow-2xs">${prod.id}</span>
            </div>
            <div class="p-4">
              <p class="text-[11px] font-semibold text-brand-600">${prod.category}</p>
              <h3 class="text-[14px] font-bold text-slate-900 mt-0.5">${prod.name}</h3>
              <div class="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                <span class="text-[15px] font-extrabold text-slate-900">$${Number(prod.price).toFixed(2)}</span>
                <div class="flex items-center gap-1.5 text-[11.5px] text-slate-600">
                  <button onclick="adjustProductStock('${prod.id}', -1)" class="w-5 h-5 rounded bg-slate-100 hover:bg-slate-200 font-bold">-</button>
                  <span>Stok: <b>${prod.stock}</b></span>
                  <button onclick="adjustProductStock('${prod.id}', 1)" class="w-5 h-5 rounded bg-slate-100 hover:bg-slate-200 font-bold">+</button>
                </div>
              </div>
            </div>
          </div>
          <div class="px-4 pb-4 flex items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${prod.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">${prod.status}</span>
            <div class="flex items-center gap-2 text-[11.5px] font-semibold">
              <button onclick="openProductModal('${prod.id}')" class="text-brand-600 hover:underline">Edit</button>
              <button onclick="deleteProductItem('${prod.id}')" class="text-rose-600 hover:underline">Hapus</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// Product CRUD Helpers
function openProductModal(id = null) {
  if (id) {
    const item = appState.products.find(p => p.id === id);
    if (!item) return;
    document.getElementById('entityModalTitle').textContent = 'Edit Item Produk';
    document.getElementById('editEntityId').value = item.id;
    document.getElementById('entNameInput').value = item.name;
    document.getElementById('entCatInput').value = item.category;
    document.getElementById('entPriceInput').value = item.price;
    document.getElementById('entStockInput').value = item.stock;
    document.getElementById('entStatusInput').value = item.status;
    document.getElementById('entImgInput').value = item.img;
  } else {
    document.getElementById('entityModalTitle').textContent = 'Tambah Item Produk';
    document.getElementById('editEntityId').value = '';
    document.getElementById('entNameInput').value = '';
    document.getElementById('entCatInput').value = 'Enterprise SaaS';
    document.getElementById('entPriceInput').value = '249.00';
    document.getElementById('entStockInput').value = '40';
    document.getElementById('entStatusInput').value = 'Active';
    document.getElementById('entImgInput').value = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80';
  }
  openModal('entityModal');
}

function saveProductForm(e) {
  e.preventDefault();
  const id = document.getElementById('editEntityId').value;
  const payload = {
    name: document.getElementById('entNameInput').value.trim(),
    category: document.getElementById('entCatInput').value.trim(),
    price: parseFloat(document.getElementById('entPriceInput').value) || 0,
    stock: parseInt(document.getElementById('entStockInput').value, 10) || 0,
    status: document.getElementById('entStatusInput').value,
    img: document.getElementById('entImgInput').value.trim() || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80'
  };
  if (id) {
    const idx = appState.products.findIndex(p => p.id === id);
    if (idx !== -1) appState.products[idx] = { ...appState.products[idx], ...payload };
    showToast('Item produk diperbarui', 'success');
  } else {
    appState.products.unshift({ id: `PRD-${105 + appState.products.length}`, ...payload });
    showToast('Item produk baru ditambahkan', 'success');
  }
  persistState();
  closeModal('entityModal');
  renderDomainModule(appState.activeMenu, appState.activeSubTab);
}

function adjustProductStock(id, delta) {
  const prod = appState.products.find(p => p.id === id);
  if (!prod) return;
  prod.stock = Math.max(0, prod.stock + delta);
  prod.status = prod.stock < 20 ? 'Low Stock' : 'Active';
  persistState();
  renderDomainModule(appState.activeMenu, appState.activeSubTab);
}

function deleteProductItem(id) {
  appState.products = appState.products.filter(p => p.id !== id);
  persistState();
  renderDomainModule(appState.activeMenu, appState.activeSubTab);
  showToast('Item produk dihapus', 'info');
}

// Orders & Clock In/Out Helpers
function updateOrderStatus(orderId, newStatus) {
  const ord = appState.orders.find(o => o.id === orderId);
  if (ord) {
    ord.status = newStatus;
    persistState();
    showToast(`Status ${orderId} diubah menjadi ${newStatus}`, 'success');
  }
}

function addNewRunningOrder() {
  const num = 8825 + appState.orders.length;
  appState.orders.unshift({
    id: `ORD-${num}`,
    customer: 'Nexus Global Ventures',
    items: '3x Nexora Cloud Core License',
    total: 1470.00,
    status: 'Running',
    date: 'Oct 17, 2024'
  });
  persistState();
  renderDomainModule('Order', appState.activeSubTab);
  showToast(`Order baru ORD-${num} ditambahkan ke Running Sales`, 'success');
}

let clockInterval = null;
function startLiveClock() {
  clearInterval(clockInterval);
  const update = () => {
    const el = document.getElementById('liveDigitalClock');
    if (!el) return;
    el.textContent = new Date().toLocaleTimeString('en-US', { hour12: false });
  };
  update();
  clockInterval = setInterval(update, 1000);
}

function toggleClockShift() {
  const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  if (appState.isClockedIn) {
    appState.isClockedIn = false;
    if (appState.clockLogs[0]) {
      appState.clockLogs[0].clockOut = nowTime;
      appState.clockLogs[0].duration = '8h 10m';
      appState.clockLogs[0].status = 'Completed';
    }
    showToast(`Clock Out berhasil dicatat pada ${nowTime}`, 'info');
  } else {
    appState.isClockedIn = true;
    appState.clockLogs.unshift({
      date: 'Oct 18, 2024',
      clockIn: nowTime,
      clockOut: 'Active Shift',
      duration: 'In Progress',
      status: 'On Duty'
    });
    showToast(`Clock In shift dimulai pada ${nowTime}`, 'success');
  }
  persistState();
  renderDomainModule('Clock In/Out');
}

function saveWorkspaceSettings(e) {
  e.preventDefault();
  appState.settings.userName = document.getElementById('setUserName').value.trim() || 'Elena Vance';
  appState.settings.userEmail = document.getElementById('setUserEmail').value.trim() || 'elena@nexora.io';
  appState.settings.officeBranch = document.getElementById('setOfficeBranch').value.trim() || 'Head Office';
  appState.settings.defaultRounding = parseFloat(document.getElementById('setDefaultRound').value) || 0.50;
  persistState();
  applyUserIdentityLabels();
  showToast('Pengaturan workspace berhasil disimpan', 'success');
}

function applyUserIdentityLabels() {
  document.getElementById('sidebarUserName').textContent = appState.settings.userName;
  document.getElementById('topbarUserName').textContent = appState.settings.userName;
  document.getElementById('topbarUserEmail').textContent = appState.settings.userEmail;
  document.getElementById('sidebarOfficeLabel').textContent = appState.settings.officeBranch;
}

// =========================================================================
// 10. REAL CSV/JSON FILE IMPORT & EXPORT, TOP POPOVERS, AND UTILITIES
// =========================================================================
const PAYMENT_STATUSES = ['Completed', 'In Progress', 'Pending'];

function readPaymentCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  if (/^code\s*,/i.test(lines[0])) lines.shift();
  return lines.filter(line => line.trim()).map(line => {
    const [code, date, cash, rounding, status] = line.split(',').map(field => field.trim());
    return { code, date, cash: cash ? Number(cash) : NaN, rounding: rounding ? Number(rounding) : 0.50, status: status || 'Completed' };
  });
}

async function handleFileImport(event) {
  const input = event.target;
  const file = input.files[0];
  if (!file) return;

  try {
    const text = await file.text();
    const isJSON = file.name.toLowerCase().endsWith('.json');
    const parsed = isJSON ? JSON.parse(text) : readPaymentCSV(text);
    const rows = Array.isArray(parsed) ? parsed : parsed?.payments;
    if (!Array.isArray(rows) || rows.length === 0) throw new Error('Empty or invalid payments list');

    const imported = rows.map(({ code, date, cash, rounding, status }) => {
      if (typeof code !== 'string' || !code.trim() || typeof date !== 'string' || !date.trim() ||
          !Number.isFinite(cash) || !Number.isFinite(rounding) || !PAYMENT_STATUSES.includes(status)) {
        throw new Error('Invalid payment record');
      }
      return { id: `pay-${crypto.randomUUID()}`, code: code.trim(), date: date.trim(), cash, rounding, status };
    });

    appState.payments = imported.concat(appState.payments);
    currentPage = 1;
    persistState();
    renderPaymentsTable();
    closeModal('dataModal');
    showToast(`File "${file.name}" berhasil diimpor`, 'success');
  } catch {
    showToast('Format file tidak valid. Gunakan CSV atau JSON.', 'info');
  } finally {
    input.value = '';
  }
}

function exportPaymentsCSV() {
  const header = 'code,date,cash,rounding,status\n';
  const rows = appState.payments.map(p => `${p.code},${p.date},${p.cash.toFixed(2)},${p.rounding.toFixed(2)},${p.status}`).join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nexora-payments-export.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  closeModal('dataModal');
  showToast('File CSV berhasil diunduh', 'success');
}

function exportDashboardJSON() {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(appState, null, 2));
  const a = document.createElement('a');
  a.setAttribute('href', dataStr);
  a.setAttribute('download', 'nexora-workspace-snapshot.json');
  document.body.appendChild(a);
  a.click();
  a.remove();
  closeModal('dataModal');
  showToast('Snapshot JSON berhasil diunduh', 'success');
}

function resetAllData() {
  localStorage.removeItem(STORAGE_KEY);
  appState = structuredClone(DEFAULT_STATE);
  selectedPaymentIds.clear();
  currentPage = 1;
  closeModal('dataModal');
  applyUserIdentityLabels();
  renderAllDashboardWidgets(true);
  showToast('Seluruh data dikembalikan ke default awal', 'info');
}

function toggleTopPopover(id) {
  document.querySelectorAll('.top-popover').forEach(p => {
    if (p.id !== id) p.classList.add('hidden');
  });
  document.getElementById(id).classList.toggle('hidden');
}

function markPopoverRead(type) {
  if (type === 'mail') document.getElementById('mailUnreadDot').classList.add('hidden');
  if (type === 'notif') document.getElementById('notifUnreadDot').classList.add('hidden');
  document.querySelectorAll('.top-popover').forEach(p => p.classList.add('hidden'));
  showToast('Semua notifikasi ditandai sudah dibaca', 'success');
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.top-popover') && !e.target.closest('button[onclick^="toggleTopPopover"]')) {
    document.querySelectorAll('.top-popover').forEach(p => p.classList.add('hidden'));
  }
});

function handleGlobalSearch(val) {
  renderReportsList(val);
  renderPaymentsTable();
}

function toggleMobileSidebar(open) {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('mobileOverlay');
  const toggle = document.getElementById('openMobileNav');
  const wasOpen = toggle.getAttribute('aria-expanded') === 'true';
  sidebar.classList.toggle('-translate-x-full', !open);
  sidebar.classList.toggle('invisible', !open);
  overlay.classList.toggle('hidden', !open);
  toggle.setAttribute('aria-expanded', String(open));
  if (open) document.getElementById('closeMobileNav').focus();
  else if (wasOpen) toggle.focus();
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  const badgeColor = type === 'success' ? 'bg-emerald-500' : 'bg-brand-600';
  toast.className = 'pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-brand-900 text-white text-[12.5px] font-medium shadow-lg border border-white/10 transform translate-y-2 opacity-0 transition-all duration-300';
  toast.innerHTML = `<span class="w-2 h-2 rounded-full ${badgeColor} shrink-0"></span><span></span>`;
  toast.lastElementChild.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.remove('translate-y-2', 'opacity-0'));
  setTimeout(() => {
    toast.classList.add('translate-y-2', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.getElementById('openMobileNav').getAttribute('aria-expanded') === 'true') {
    toggleMobileSidebar(false);
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
    const searchInput = document.getElementById('globalSearchInput');
    if (searchInput) { e.preventDefault(); searchInput.focus(); }
  }
});

// =========================================================================
// 11. BOOTSTRAP
// =========================================================================
function renderAllDashboardWidgets(animateCounters = false) {
  applyUserIdentityLabels();
  renderSidebar();
  updateKPIMetrics(animateCounters);
  renderSalesChart();
  renderReportsList();
  renderPaymentsTable();
  renderCalendarWidget();
}

window.addEventListener('DOMContentLoaded', () => {
  renderAllDashboardWidgets(!matchMedia('(prefers-reduced-motion: reduce)').matches);
});
