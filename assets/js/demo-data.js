const STORAGE_KEY = 'nexora_enterprise_suite_v2';

const DEFAULT_STATE = {
  activeMenu: 'Dashboard',
  activeSubTab: '',
  expandedMenus: [],
  activeTimeframe: '1 Day',
  activeBarIndex: 2,
  selectedCalendarDay: 17,
  baseNetProfit: 124769.99,
  baseRecordsOffset: 26,
  settings: {
    companyName: 'NEXORA',
    officeBranch: 'Head Office',
    userName: 'Elena Vance',
    userEmail: 'elena@nexora.io',
    defaultRounding: 0.50
  },
  payments: [
    { id: 'pay-1', code: 'A', date: '12/14/2024', cash: 149.00, rounding: 0.50, status: 'Completed' },
    { id: 'pay-2', code: 'B', date: '12/14/2024', cash: 149.00, rounding: 0.50, status: 'In Progress' },
    { id: 'pay-3', code: 'C', date: '12/14/2024', cash: 149.00, rounding: 0.50, status: 'Completed' },
    { id: 'pay-4', code: 'D', date: '12/14/2024', cash: 149.00, rounding: 0.50, status: 'Pending' },
    { id: 'pay-5', code: 'E', date: '12/14/2024', cash: 149.00, rounding: 0.50, status: 'In Progress' },
  ],
  reports: [
    {
      id: 'rep-1', title: 'Net Sales Report', dueDate: 'Nov 26, 2024', theme: 'indigo',
      checklist: [
        { label: 'Validasi jurnal penjualan harian', done: true },
        { label: 'Rekonsiliasi pajak & rounding POS', done: true },
        { label: 'Persetujuan tanda tangan CFO', done: false }
      ]
    },
    {
      id: 'rep-2', title: 'Payments Review', dueDate: 'Nov 28, 2024', theme: 'sky',
      checklist: [
        { label: 'Audit transaksi gateway settlement', done: true },
        { label: 'Verifikasi status pembayaran Pending', done: false }
      ]
    },
    {
      id: 'rep-3', title: 'Build Dashboard', dueDate: 'Nov 30, 2024', theme: 'emerald',
      checklist: [
        { label: 'Integrasi KPI real-time & kalender MTD', done: true },
        { label: 'Uji responsivitas tablet & mobile', done: true }
      ]
    },
    {
      id: 'rep-4', title: 'Optimize Exports', dueDate: 'Dec 5, 2024', theme: 'amber',
      checklist: [
        { label: 'Kompresi ekspor CSV & JSON batch', done: true },
        { label: 'Jadwalkan backup mingguan otomatis', done: false }
      ]
    },
  ],
  products: [
    { id: 'PRD-101', name: 'Nexora Cloud Core License', category: 'Enterprise SaaS', price: 490.00, stock: 128, status: 'Active', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80' },
    { id: 'PRD-102', name: 'Quantum POS Terminal X2', category: 'Hardware', price: 320.00, stock: 44, status: 'Active', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80' },
    { id: 'PRD-103', name: 'AI Margin Analytics Add-on', category: 'Intelligence', price: 149.00, stock: 310, status: 'Active', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80' },
    { id: 'PRD-104', name: 'Secure Vault Ledger Node', category: 'Security', price: 780.00, stock: 12, status: 'Low Stock', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&q=80' },
  ],
  customers: [
    { id: 'CUS-01', name: 'Aether Dynamics Corp', contact: 'Liam Vance', email: 'liam@aetherdynamics.com', tier: 'Enterprise', spent: 48200.00, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
    { id: 'CUS-02', name: 'Vanguard Retail Group', contact: 'Sophia Chen', email: 's.chen@vanguardretail.io', tier: 'VIP', spent: 29450.50, avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80' },
    { id: 'CUS-03', name: 'Solstice Logistics Ltd', contact: 'Noah Patel', email: 'noah@solsticelogistics.co', tier: 'Enterprise', spent: 61890.00, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
  ],
  orders: [
    { id: 'ORD-8821', customer: 'Aether Dynamics Corp', items: '4x Cloud Core License', total: 1960.00, status: 'Running', date: 'Oct 17, 2024' },
    { id: 'ORD-8822', customer: 'Vanguard Retail Group', items: '10x Quantum POS X2', total: 3200.00, status: 'Running', date: 'Oct 17, 2024' },
    { id: 'ORD-8823', customer: 'Solstice Logistics Ltd', items: '2x Secure Vault Node', total: 1560.00, status: 'Delivered', date: 'Oct 16, 2024' },
    { id: 'ORD-8824', customer: 'Horizon BioLabs', items: '6x AI Margin Add-on', total: 894.00, status: 'Running', date: 'Oct 16, 2024' },
  ],
  clockLogs: [
    { date: 'Oct 17, 2024', clockIn: '08:54 AM', clockOut: 'Active Shift', duration: 'In Progress', status: 'On Duty' },
    { date: 'Oct 16, 2024', clockIn: '08:58 AM', clockOut: '05:12 PM', duration: '8h 14m', status: 'Completed' },
    { date: 'Oct 15, 2024', clockIn: '09:01 AM', clockOut: '05:05 PM', duration: '8h 04m', status: 'Completed' },
  ],
  isClockedIn: true
};

const CHART_DATASETS = {
  '1 Day': { total: '$1,804.55', days: ['S', 'M', 'T', 'W', 'T', 'F', 'S'], values: [24, 44, 74, 33, 62, 38, 19], defaultHighlight: 2 },
  '1 Week': { total: '$14,920.80', days: ['S', 'M', 'T', 'W', 'T', 'F', 'S'], values: [38, 61, 82, 55, 76, 68, 42], defaultHighlight: 2 },
  '1 Month': { total: '$68,410.00', days: ['S', 'M', 'T', 'W', 'T', 'F', 'S'], values: [48, 52, 69, 88, 72, 64, 51], defaultHighlight: 3 },
  '1 Year': { total: '$842,190.40', days: ['S', 'M', 'T', 'W', 'T', 'F', 'S'], values: [56, 67, 79, 71, 91, 84, 62], defaultHighlight: 4 }
};

const CALENDAR_DAILY_AMOUNTS = {
  1: '$9,210.40', 2: '$11,430.00', 3: '$8,940.15', 4: '$14,120.50', 5: '$12,875.00',
  6: '$10,330.20', 7: '$7,890.00', 8: '$13,540.80', 9: '$15,210.00', 10: '$11,980.45',
  11: '$16,420.10', 12: '$14,890.00', 13: '$9,750.30', 14: '$12,610.00', 15: '$17,340.90',
  16: '$15,920.00', 17: '$18,434.76', 18: '$13,780.25', 19: '$14,510.00', 20: '$11,290.60',
  21: '$16,840.00', 22: '$15,120.40', 23: '$12,490.00', 24: '$19,210.85', 25: '$14,670.00',
  26: '$13,950.20', 27: '$10,840.00', 28: '$15,730.50', 29: '$17,110.00', 30: '$16,480.90'
};
