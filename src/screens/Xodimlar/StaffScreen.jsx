import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, BackHandler, Modal, TextInput,
  Keyboard, TouchableWithoutFeedback,
} from 'react-native';
import { colors, spacing, radius } from '../../theme/theme';
import { DEPARTMENTS, makeDefaultWorkers } from './staffData';
import DepartmentView from './DepartmentView';

const DEFAULT_ICONS = ['⚙️', '⚡', '🔌', '🏭', '🔧', '🪛', '📦', '🔩', '🛠️', '💡'];
const PRESET_ICONS  = ['⚙️','⚡','🔌','🏭','🔧','🪛','📦','🔩','🛠️','💡','🖥️','📋','🚜','🔬','⚗️','🧰'];

// ✅ Boshlang'ich bo'limlar — har biriga standart xodimlar nusxasi
const BASE_DEPTS = DEPARTMENTS.map((name, i) => ({
  name,
  icon: DEFAULT_ICONS[i] || '🏭',
}));

const buildInitialWorkers = () => {
  const result = {};
  DEPARTMENTS.forEach(name => {
    result[name] = makeDefaultWorkers(name);
  });
  return result;
};

/* ─── Add Department Modal ─── */
function AddDeptModal({ visible, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('🏭');
  const inputRef = useRef(null);

  useEffect(() => {
    if (visible) {
      setName('');
      setIcon('🏭');
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [visible]);

  const canAdd = name.trim().length > 0;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={m.overlay}>
          <View style={m.box}>
            <Text style={m.title}>Yangi guruh qo'shish</Text>

            <Text style={m.lbl}>Ikonka tanlang:</Text>
            <View style={m.iconGrid}>
              {PRESET_ICONS.map(ic => (
                <TouchableOpacity
                  key={ic}
                  style={[m.iconBtn, icon === ic && m.iconBtnActive]}
                  onPress={() => setIcon(ic)}
                >
                  <Text style={m.iconTxt}>{ic}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={m.lbl}>Guruh nomi:</Text>
            <TextInput
              ref={inputRef}
              style={m.input}
              placeholder="Masalan: Mexanik, Payvandchi..."
              placeholderTextColor={colors.muted}
              value={name}
              onChangeText={setName}
              returnKeyType="done"
              onSubmitEditing={() => canAdd && onAdd(name.trim(), icon)}
            />

            <View style={m.btnRow}>
              <TouchableOpacity style={m.cancelBtn} onPress={onClose}>
                <Text style={m.cancelTxt}>Bekor</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[m.addBtn, !canAdd && m.addBtnOff]}
                disabled={!canAdd}
                onPress={() => onAdd(name.trim(), icon)}
              >
                <Text style={m.addTxt}>Qo'shish ✓</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

/* ─── Main Screen ─── */
export default function StaffScreen() {
  const [depts, setDepts]             = useState(BASE_DEPTS);
  const [activeDept, setActiveDept]   = useState(null);
  const [attendance, setAttendance]   = useState({});
  const [workersData, setWorkersData] = useState(buildInitialWorkers);
  const [showAdd, setShowAdd]         = useState(false);

  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (activeDept) { setActiveDept(null); return true; }
      return false;
    });
    return () => handler.remove();
  }, [activeDept]);

  const updateAttendance = (dept, dateKey, data) =>
    setAttendance(prev => ({
      ...prev,
      [dept]: { ...(prev[dept] || {}), [dateKey]: data },
    }));

  // ✅ Xodim qo'shish
  const addWorker = (dept, worker) =>
    setWorkersData(prev => ({
      ...prev,
      [dept]: [...(prev[dept] || []), worker],
    }));

  // ✅ Xodim o'chirish
  const removeWorker = (dept, workerId) =>
    setWorkersData(prev => ({
      ...prev,
      [dept]: (prev[dept] || []).filter(w => w.id !== workerId),
    }));

  // ✅ Xodim tahrirlash
  const editWorker = (dept, updatedWorker) =>
    setWorkersData(prev => ({
      ...prev,
      [dept]: (prev[dept] || []).map(w =>
        w.id === updatedWorker.id ? updatedWorker : w
      ),
    }));

  // ✅ Yangi bo'lim — standart xodimlar nusxasi bilan
  const handleAddDept = (name, icon) => {
    if (depts.some(d => d.name.toLowerCase() === name.toLowerCase())) return;
    setDepts(prev => [...prev, { name, icon }]);
    setWorkersData(prev => ({
      ...prev,
      [name]: makeDefaultWorkers(name),  // ✅ standart xodimlar
    }));
    setShowAdd(false);
  };

  if (activeDept) {
    return (
      <DepartmentView
        dept={activeDept}
        attendance={attendance[activeDept] || {}}
        workers={workersData[activeDept] || []}
        onAddWorker={(w) => addWorker(activeDept, w)}
        onRemoveWorker={(id) => removeWorker(activeDept, id)}
        onEditWorker={(w) => editWorker(activeDept, w)}
        onUpdate={(dk, d) => updateAttendance(activeDept, dk, d)}
        onBack={() => setActiveDept(null)}
      />
    );
  }

  return (
    <>
      <ScrollView style={s.container} contentContainerStyle={s.content}>
        <View style={s.topRow}>
          <Text style={s.pageTitle}>Xodimlar bo'limlari</Text>
          <TouchableOpacity style={s.addBtn} onPress={() => setShowAdd(true)}>
            <Text style={s.addBtnTxt}>＋ Guruh</Text>
          </TouchableOpacity>
        </View>

        {depts.map(dept => {
          const count = (workersData[dept.name] || []).length;
          return (
            <TouchableOpacity
              key={dept.name}
              style={s.card}
              onPress={() => setActiveDept(dept.name)}
            >
              <Text style={s.icon}>{dept.icon}</Text>
              <View style={s.body}>
                <Text style={s.deptName}>{dept.name}</Text>
                <Text style={s.sub}>{count} ta xodim</Text>
              </View>
              <Text style={s.arrow}>›</Text>
            </TouchableOpacity>
          );
        })}

        {depts.length === 0 && (
          <View style={s.empty}>
            <Text style={s.emptyIcon}>🏭</Text>
            <Text style={s.emptyTxt}>Hali bo'limlar yo'q</Text>
            <Text style={s.emptySub}>Yuqoridagi «＋ Guruh» tugmasini bosing</Text>
          </View>
        )}
      </ScrollView>

      <AddDeptModal
        visible={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={handleAddDept}
      />
    </>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content:   { padding: spacing.md, paddingTop: spacing.lg },
  topRow:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.md },
  pageTitle: { color: colors.text, fontSize: 22, fontWeight: 'bold' },
  addBtn:    { backgroundColor: colors.accent, paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.md },
  addBtnTxt: { color: '#fff', fontWeight: '700', fontSize: 14 },
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.card, padding: 18,
    borderRadius: radius.lg, marginBottom: 12,
    borderWidth: 1, borderColor: colors.cardBorder,
  },
  icon:     { fontSize: 28, marginRight: 14 },
  body:     { flex: 1 },
  deptName: { color: colors.text, fontSize: 18, fontWeight: '600' },
  sub:      { color: colors.muted, fontSize: 13, marginTop: 3 },
  arrow:    { color: colors.muted, fontSize: 26 },
  empty:    { alignItems: 'center', marginTop: 80 },
  emptyIcon:{ fontSize: 52, marginBottom: 12 },
  emptyTxt: { color: colors.text, fontSize: 17, fontWeight: '600' },
  emptySub: { color: colors.muted, fontSize: 13, marginTop: 6, textAlign: 'center' },
});

const m = StyleSheet.create({
  overlay:      { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 24 },
  box:          { backgroundColor: colors.card, borderRadius: radius.xl, padding: 20, borderWidth: 1, borderColor: colors.cardBorder },
  title:        { color: colors.text, fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 },
  lbl:          { color: colors.muted, fontSize: 12, fontWeight: '600', marginBottom: 8 },
  iconGrid:     { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  iconBtn:      { width: 42, height: 42, borderRadius: radius.md, borderWidth: 1, borderColor: colors.cardBorder, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  iconBtnActive:{ borderColor: colors.accent, backgroundColor: colors.accent + '20' },
  iconTxt:      { fontSize: 20 },
  input:        { backgroundColor: colors.bg, borderRadius: radius.md, padding: 12, color: colors.text, fontSize: 15, borderWidth: 1, borderColor: colors.cardBorder, marginBottom: 18 },
  btnRow:       { flexDirection: 'row', gap: 10 },
  cancelBtn:    { flex: 1, padding: 14, borderRadius: radius.md, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center' },
  cancelTxt:    { color: colors.text, fontWeight: '600' },
  addBtn:       { flex: 2, backgroundColor: colors.accent, padding: 14, borderRadius: radius.md, alignItems: 'center' },
  addBtnOff:    { opacity: 0.45 },
  addTxt:       { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});