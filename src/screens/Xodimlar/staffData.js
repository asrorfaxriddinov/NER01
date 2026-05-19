export const DEPARTMENTS = ['Abmotka', 'Elektrik', 'Elektronchik'];

// ✅ Standart xodimlar ro'yxati — barcha bo'limlarga asos
export const STANDARD_WORKERS = [
  { id: 's1', name: 'Alisher Karimov',   photo: 'https://i.pravatar.cc/80?img=1' },
  { id: 's2', name: 'Bobur Toshmatov',   photo: 'https://i.pravatar.cc/80?img=2' },
  { id: 's3', name: 'Dilshod Yusupov',   photo: 'https://i.pravatar.cc/80?img=3' },
  { id: 's4', name: 'Eldor Rahimov',     photo: 'https://i.pravatar.cc/80?img=4' },
  { id: 's5', name: 'Farrux Nazarov',    photo: 'https://i.pravatar.cc/80?img=5' },
  { id: 's6', name: 'Jasur Xoliqov',     photo: 'https://i.pravatar.cc/80?img=6' },
];

// ✅ Har bo'limga standart xodimlarning nusxasi (id unique bo'lsin)
export const makeDefaultWorkers = (deptPrefix) =>
  STANDARD_WORKERS.map(w => ({
    ...w,
    id: `${deptPrefix}_${w.id}`,
  }));

export const ABSENCE_REASONS = ["Kasallik", "Ta'til", "Ruxsatsiz", "Oilaviy sabab", "Boshqa"];
export const DURATIONS = [1, 2, 3, 4, 6, 8];

export const toKey = (d) => d.toISOString().split('T')[0];

export const fmtTime = (d) =>
  `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;

export const fmtDateKey = (key) => {
  const [y, m, d] = key.split('-');
  return `${d}.${m}.${y}`;
};