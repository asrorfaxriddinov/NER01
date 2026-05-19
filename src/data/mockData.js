// src/data/mockData.js

export const strategicData = {
  revenue: { fact: '12.4 mlrd', plan: '13.2 mlrd', factNum: 12.4, planNum: 13.2 },
  margin: { value: '18%', target: '20%', valueNum: 18, targetNum: 20, status: 'ok' },
  planExecution: { value: '94%', remaining: '-6%', valueNum: 94, status: 'ok' },
  receivables: { value: '1.2 mlrd', status: 'danger', overdue: '0.4 mlrd', total: '1.2 mlrd' },
};

// Oylik daromad (grafik uchun)
export const revenueMonthly = [
  { month: 'Okt', fact: 10.2, plan: 11.0 },
  { month: 'Noy', fact: 11.8, plan: 12.0 },
  { month: 'Dek', fact: 13.1, plan: 13.5 },
  { month: 'Yan', fact: 11.5, plan: 13.0 },
  { month: 'Fev', fact: 12.4, plan: 13.2 },
];

// Rentabellik tarixi
export const marginHistory = [
  { month: 'Okt', value: 15 },
  { month: 'Noy', value: 17 },
  { month: 'Dek', value: 20 },
  { month: 'Yan', value: 16 },
  { month: 'Fev', value: 18 },
];

export const quickStats = [
  { icon: '📦', label: 'Buyurtmalar', value: '34', color: 'accent', screen: 'Orders' },
  { icon: '⚠️', label: 'Kechikkan',   value: '3',  color: 'red',    screen: 'Delayed' },
  { icon: '⚡', label: 'Yuklama',     value: '82%', color: 'green',  screen: 'Energy' },
  { icon: '🔴', label: 'Brak',        value: '2.3%',color: 'yellow', screen: 'BrakDetail' },
  { icon: '🌞', label: 'SES ish',     value: '16%', color: 'green',  screen: 'Energy' },
  { icon: '🔧', label: 'PPR risk',    value: '6',   color: 'red',    screen: 'PPR' },
];

export const topProblems = [
  {
    icon: '🔴',
    text: "Z-1031 buyurtmasi kechikkan — Almalyk",
    severity: 'danger',
    detail: "Z-1031 buyurtmasi 26-fevral muddati o'tgan. Hozirgi bajarilish 20%. Mas'ul: Sex boshlig'i Karimov. Qolgan ish: Yig'ish + sifat nazorati.",
    actions: ["Muddatni uzaytirish", "Javobgarni chaqirish", "Tezlashtirish rejasi"],
  },
  {
    icon: '🟠',
    text: "6 ta PPR o'tkazilmagan",
    severity: 'warn',
    detail: "6 ta uskunada rejalashtirilgan profilaktika o'tkazilmagan. Eng kritik: Tokar D-12 (12 kun kechikkan), Frezer F-07 (bugun bajarish kerak).",
    actions: ["PPR jadvalini ko'rish", "Mexanikga topshiriq berish"],
  },
  {
    icon: '🟡',
    text: "Debitorlik 1.2 mlrd — undirish kerak",
    severity: 'warn',
    detail: "Jami debitorlik 1.2 mlrd so'm. Muddati o'tgan qism 0.4 mlrd. Asosiy qarzdorlar: Almalyk MMC (380 mln), GazProm UZ (210 mln).",
    actions: ["Qarzdorlar ro'yxati", "Moliyaga topshiriq"],
  },
];

// ─── BUYURTMALAR ────────────────────────────────────────────────────────────
export const orders = [
  { id: 'Z-1041', client: 'UzAuto',    product: 'Elektr panel №4',   progress: 92, margin: '+18%', marginNum: 18, status: 'ok',     deadline: '28.02', shop: '1-sex', responsible: 'Toshmatov A.' },
  { id: 'Z-1038', client: 'Texnopark', product: 'Transformator T-2', progress: 74, margin: '+12%', marginNum: 12, status: 'ok',     deadline: '02.03', shop: '2-sex', responsible: 'Yusupov B.' },
  { id: 'Z-1035', client: 'GazProm',   product: 'Nasos agregati',    progress: 45, margin: '+8%',  marginNum: 8,  status: 'warn',   deadline: '01.03', shop: '3-sex', responsible: 'Rahimov S.' },
  { id: 'Z-1031', client: 'Almalyk',   product: 'Dvigatel D-380',    progress: 20, margin: '-3%',  marginNum: -3, status: 'danger', deadline: '26.02', shop: '1-sex', responsible: 'Karimov F.' },
  { id: 'Z-1029', client: 'SanoatEn',  product: 'Kabel lotiok',      progress: 88, margin: '+15%', marginNum: 15, status: 'ok',     deadline: '05.03', shop: '2-sex', responsible: 'Nazarov D.' },
  { id: 'Z-1027', client: 'MetallUz',  product: 'Shifobaxsh panel',  progress: 60, margin: '+5%',  marginNum: 5,  status: 'warn',   deadline: '03.03', shop: '3-sex', responsible: 'Mirzaev K.' },
];

export const orderDetailTabs = [
  "Umumiy ma'lumot",
  'Kalkulyatsiya',
  'Vaqt normalari',
  'Haqiqiy mehnat sarfi',
  'Materiallar',
  'Energiya',
];

// Buyurtma detail ma'lumotlari
export const getOrderDetail = (orderId) => ({
  general: {
    startDate: '10.01.2025',
    deadline: orders.find(o => o.id === orderId)?.deadline || '—',
    complexity: 'Yuqori',
    brigadeSize: '8 kishi',
    notes: 'Mijoz alohida sifat talablari qo\'ygan. ISO 9001 sertifikat talab etiladi.',
  },
  calculation: {
    totalCost: '580 mln',
    materialsCost: '320 mln',
    laborCost: '180 mln',
    energyCost: '45 mln',
    overheads: '35 mln',
    plannedProfit: orders.find(o => o.id === orderId)?.margin || '0%',
  },
  timeNorms: [
    { operation: 'Zagotovka', norm: '24 soat', actual: '26 soat', deviation: '+2h' },
    { operation: 'Yig\'ish',  norm: '16 soat', actual: '14 soat', deviation: '-2h' },
    { operation: 'Payvandlash', norm: '8 soat', actual: '9 soat', deviation: '+1h' },
    { operation: 'Sifat nazorati', norm: '4 soat', actual: '—', deviation: '—' },
  ],
  materials: [
    { name: 'Mis kabel 4mm', planned: '120 m', actual: '118 m', status: 'ok' },
    { name: 'Metall list 3mm', planned: '45 kg', actual: '47 kg', status: 'warn' },
    { name: 'Izolatsiya lenta', planned: '30 m', actual: '30 m', status: 'ok' },
    { name: 'Bolt M12',        planned: '200 dona', actual: '195 dona', status: 'ok' },
  ],
});

// ─── ENERGIYA ────────────────────────────────────────────────────────────────
export const energyData = {
  totalConsumption: '5,400 kWh',
  solarProduction: '870 kWh',
  coveragePercent: 16,
  accidents: 1,
  peakLoad: '320 kWt',
  pprExecution: '94%',
  dailyCost: '8.1 mln so\'m',
  co2Saved: '435 kg',
  // 24 soatlik yuklama (0-23 soat)
  hourlyLoad: [40,35,30,45,70,90,100,95,85,88,92,80,75,82,90,88,75,60,50,45,40,38,35,30],
  // Oylik SES ishlab chiqarish
  solarMonthly: [
    { month: 'Okt', kwh: 620 },
    { month: 'Noy', kwh: 480 },
    { month: 'Dek', kwh: 390 },
    { month: 'Yan', kwh: 510 },
    { month: 'Fev', kwh: 870 },
  ],
  // Sexlar bo'yicha iste'mol
  shopConsumption: [
    { shop: '1-sex', kwh: 1800, percent: 33 },
    { shop: '2-sex', kwh: 1620, percent: 30 },
    { shop: '3-sex', kwh: 1080, percent: 20 },
    { shop: 'Enrx.', kwh: 900,  percent: 17 },
  ],
};

// ─── PPR ─────────────────────────────────────────────────────────────────────
export const pprEquipment = [
  { id: 'E-01', name: 'Tokar D-12',     shop: '1-sex',   status: 'overdue', next: 'Kechikkan 12 kun', lastPPR: '10.01.2025', type: 'Tokarlik', criticality: 'Yuqori' },
  { id: 'E-02', name: 'Frezer F-07',    shop: '2-sex',   status: 'danger',  next: 'Bugun bajarish',  lastPPR: '15.01.2025', type: 'Frezerlash', criticality: 'Kritik' },
  { id: 'E-03', name: 'Press P-03',     shop: '3-sex',   status: 'ok',      next: '8 kun qoldi',     lastPPR: '01.02.2025', type: 'Press',     criticality: 'O\'rta' },
  { id: 'E-04', name: 'Kompressor K-02',shop: 'Enerxona',status: 'warn',    next: '3 kun qoldi',     lastPPR: '05.02.2025', type: 'Kompressor', criticality: 'Yuqori' },
  { id: 'E-05', name: 'Kran K-5t',      shop: '1-sex',   status: 'ok',      next: '14 kun qoldi',    lastPPR: '12.02.2025', type: 'Ko\'tarish', criticality: 'O\'rta' },
  { id: 'E-06', name: 'Nasos N-04',     shop: 'Enerxona',status: 'warn',    next: '5 kun qoldi',     lastPPR: '03.02.2025', type: 'Nasos',     criticality: 'Yuqori' },
];

export const pprStats = {
  total: 24,
  done: 18,
  overdue: 2,
  danger: 1,
  warn: 3,
  executionPercent: 94,
};

// ─── KADRLAR ─────────────────────────────────────────────────────────────────
export const staffData = {
  totalStaff: 142,
  present: 128,
  absent: 8,
  sick: 4,
  vacation: 2,
  productivity: '+8%',
  deviation: '12%',
  vacancies: '2/3',
  disciplineCases: '1',
  avgSalary: '4.2 mln',
  overtimeHours: '84 soat',
};

export const staffByShop = [
  { shop: '1-sex', total: 38, present: 34, absent: 4 },
  { shop: '2-sex', total: 42, present: 38, absent: 4 },
  { shop: '3-sex', total: 36, present: 32, absent: 4 },
  { shop: 'Enrx.',  total: 14, present: 12, absent: 2 },
  { shop: 'Admin',  total: 12, present: 12, absent: 0 },
];

export const hrTasks = [
  { task: 'Kompetentsiya matritsasi',  status: 'done',     deadline: 'Bajarildi' },
  { task: 'Samaradorlikni baholash',   status: 'progress', deadline: '10 kun' },
  { task: "O'qitish rejasi",           status: 'progress', deadline: '15 kun' },
  { task: 'Kadrlar rezervi',           status: 'risk',     deadline: '5 kun' },
  { task: 'Mehnat intizomi auditi',    status: 'overdue',  deadline: 'Kechikkan' },
];

export const productivityHistory = [
  { week: '1-h', value: 72 },
  { week: '2-h', value: 78 },
  { week: '3-h', value: 75 },
  { week: '4-h', value: 82 },
  { week: '5-h', value: 80 },
  { week: '6-h', value: 85 },
];

// ─── KPI ─────────────────────────────────────────────────────────────────────
export const kpiData = [
  { id: 1, name: 'Toshmatov A.',         role: 'Bosh elektrik', score: 96, trend: '+4', department: 'Elektr' },
  { id: 2, name: 'Nazarov D.',           role: 'Energetik',     score: 92, trend: '+2', department: 'Energiya' },
  { id: 3, name: "Abdullayev G'.",       role: "Dvigatellar boshlig'i", score: 88, trend: '-1', department: 'Ishlab chiq.' },
  { id: 4, name: 'Mirzayeva N.',         role: 'Iqtisodchi',    score: 85, trend: '+5', department: 'Moliya' },
  { id: 5, name: 'Xoliqova S.',          role: 'HR',            score: 78, trend: '-3', department: 'Kadrlar' },
  { id: 6, name: 'Rahimov S.',           role: '3-sex boshlig\'i', score: 74, trend: '-6', department: 'Ishlab chiq.' },
];

export const kpiCategories = [
  { label: 'Ishlab chiqarish', weight: '30%', avgScore: 85 },
  { label: 'Sifat',            weight: '20%', avgScore: 91 },
  { label: 'Tejamkorlik',      weight: '20%', avgScore: 78 },
  { label: 'Xavfsizlik',       weight: '15%', avgScore: 94 },
  { label: 'Intizom',          weight: '15%', avgScore: 88 },
];

// ─── VAZIFALAR ───────────────────────────────────────────────────────────────
export const initialTasks = [
  { id: 1, task: 'Elektr qalqonlari reestri',  responsible: 'Bosh energetik', deadline: '10 kun', status: 'progress', report: 'Yozma hisobot',      priority: 'high' },
  { id: 2, task: 'Ishlab chiqarish xaritasi',  responsible: "Sex boshlig'i",  deadline: '30 kun', status: 'progress', report: 'Sxema + hisobot',    priority: 'medium' },
  { id: 3, task: 'Zararli buyurtmalar tahlili',responsible: 'Iqtisodchi',      deadline: '15 kun', status: 'risk',     report: 'Tahliliy jadval',    priority: 'high' },
  { id: 4, task: 'HR kompetentsiya matritsasi',responsible: 'HR',              deadline: '20 kun', status: 'done',     report: 'Matritsa',           priority: 'medium' },
  { id: 5, task: 'PPR foto-fiksatsiya',        responsible: 'Mexanik',         deadline: '7 kun',  status: 'overdue',  report: 'Foto + hisobot',     priority: 'critical' },
  { id: 6, task: 'Energiya auditi',            responsible: 'Bosh energetik',  deadline: '25 kun', status: 'progress', report: 'Audit hisoboti',     priority: 'medium' },
  { id: 7, task: 'Brak tahlili (2.3%)',        responsible: 'Sifat nazorati',  deadline: '5 kun',  status: 'risk',     report: 'Statistika + sabab', priority: 'high' },
];

export const meetingRules = [
  "Har yig'ilish 5 ta yangi topshiriq bilan yakunlanadi",
  '5 ta bajarilgan topshiriq yopiladi',
  '3 ta muammo tahlil qilinadi',
];

// ─── BRAK STATISTIKA ─────────────────────────────────────────────────────────
export const brakData = {
  currentPercent: 2.3,
  targetPercent: 1.5,
  totalUnits: 480,
  brakUnits: 11,
  costOfBrak: '24.8 mln',
  history: [
    { month: 'Okt', percent: 1.8 },
    { month: 'Noy', percent: 2.1 },
    { month: 'Dek', percent: 1.6 },
    { month: 'Yan', percent: 2.8 },
    { month: 'Fev', percent: 2.3 },
  ],
  byShop: [
    { shop: '1-sex', percent: 1.2, units: 3 },
    { shop: '2-sex', percent: 3.1, units: 5 },
    { shop: '3-sex', percent: 2.8, units: 3 },
  ],
  reasons: [
    { reason: 'Material sifati', count: 4, percent: 36 },
    { reason: "Operator xatosi",  count: 3, percent: 27 },
    { reason: 'Asbob eskirishi',  count: 2, percent: 18 },
    { reason: 'Boshqa',          count: 2, percent: 18 },
  ],
};