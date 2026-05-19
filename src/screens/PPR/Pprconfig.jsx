// Rang va status konfiguratsiyasi
export const STATUS_CFG = {
  overdue: { color: '#FF4444', bg: '#3a1a1a', label: 'Kechikkan', icon: '🔴' },
  danger:  { color: '#FF4444', bg: '#3a1a1a', label: 'Bugun!',    icon: '🚨' },
  warn:    { color: '#FFB800', bg: '#3a3310', label: 'Yaqin',      icon: '⚠️' },
  ok:      { color: '#4CAF50', bg: '#1a3a1a', label: 'Normal',     icon: '✅' },
};

export const FILTERS = ['Hammasi', 'overdue', 'danger', 'warn', 'ok'];
export const FILTER_LABELS = {
  Hammasi: 'Barchasi', overdue: 'Kechikkan',
  danger: 'Kritik', warn: 'Diqqat', ok: 'Normal',
};

export const MANAGERS = ['Istam Ibragimov', "Azam Jo'rayev", 'Fazliddin'];

// Sana asosida status aniqlash
export const getStatusByDate = (deadlineStr) => {
  const deadline = new Date(deadlineStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  deadline.setHours(0, 0, 0, 0);
  const diff = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
  if (diff < 0)  return 'overdue';
  if (diff === 0) return 'danger';
  if (diff <= 3)  return 'warn';
  return 'ok';
};