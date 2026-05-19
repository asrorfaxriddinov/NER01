import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  Image, StyleSheet, Modal, TextInput,
  Keyboard, TouchableWithoutFeedback, FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../../theme/theme';
import { toKey, fmtDateKey } from './staffData';
import DailyListModal from './DailyListModal';
import WorkerModal from './WorkerModal';

/* ─── Add Worker Modal ─── */
const AVATARS = Array.from({ length: 20 }, (_, i) => `https://i.pravatar.cc/80?img=${i + 1}`);

function AddWorkerModal({ visible, onClose, onSave }) {
  const [name, setName]   = useState('');
  const [photo, setPhoto] = useState(AVATARS[0]);
  const inputRef          = useRef(null);

  useEffect(() => {
    if (visible) {
      setName('');
      setPhoto(AVATARS[0]);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [visible]);

  const canSave = name.trim().length > 0;

  const handleSave = () => {
    if (!canSave) return;
    onSave({ id: `w_${Date.now()}`, name: name.trim(), photo });
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={aw.overlay}>
          <View style={aw.box}>
            <Text style={aw.title}>Yangi xodim qo'shish</Text>

            <Text style={aw.lbl}>Rasm tanlang:</Text>
            <FlatList
              data={AVATARS}
              horizontal
              keyExtractor={i => i}
              showsHorizontalScrollIndicator={false}
              style={{ marginBottom: 14 }}
              renderItem={({ item: uri }) => (
                <TouchableOpacity onPress={() => setPhoto(uri)} style={{ marginRight: 8 }}>
                  <Image
                    source={{ uri }}
                    style={[aw.avatarOpt, photo === uri && aw.avatarActive]}
                  />
                </TouchableOpacity>
              )}
            />

            <Text style={aw.lbl}>Ism Familiya:</Text>
            <TextInput
              ref={inputRef}
              style={aw.input}
              placeholder="Masalan: Ahmadjon Valiev"
              placeholderTextColor={colors.muted}
              value={name}
              onChangeText={setName}
              returnKeyType="done"
              onSubmitEditing={handleSave}
            />

            <View style={aw.btnRow}>
              <TouchableOpacity style={aw.cancelBtn} onPress={onClose}>
                <Text style={aw.cancelTxt}>Bekor</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[aw.saveBtn, !canSave && { opacity: 0.45 }]}
                disabled={!canSave}
                onPress={handleSave}
              >
                <Text style={aw.saveTxt}>Qo'shish ✓</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

/* ─── Main Component ─── */
export default function DepartmentView({
  dept, attendance, workers = [],
  onAddWorker, onRemoveWorker, onUpdate, onBack,
}) {
  const todayKey = toKey(new Date());
  const [dateKey, setDateKey]           = useState(todayKey);
  const [showDailyModal, setShowDailyModal] = useState(false);
  const [showCal, setShowCal]           = useState(false);
  const [activeWorker, setActiveWorker] = useState(null);
  const [showAddWorker, setShowAddWorker] = useState(false);

  // ✅ Bo'limga kirganda avtomatik ro'yxat ochilsin
  useEffect(() => {
    setShowDailyModal(true);
  }, []);

  const dayData = attendance[dateKey];
  const present = dayData?.present || [];
  const absent  = dayData?.absent  || [];
  const tasks   = dayData?.tasks   || {};

  const saveDailyList = (presentW, absentW) => {
    onUpdate(todayKey, { present: presentW, absent: absentW, tasks: {} });
    setShowDailyModal(false);
  };

  const saveTask = (workerId, data) => {
    onUpdate(dateKey, { ...dayData, tasks: { ...tasks, [workerId]: data } });
  };

  return (
    <SafeAreaView style={s.container} edges={['bottom']}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={onBack} style={s.backBtn}>
          <Text style={s.back}>‹ Orqaga</Text>
        </TouchableOpacity>
        <Text style={s.title}>{dept}</Text>
        <TouchableOpacity style={s.addWorkerBtn} onPress={() => setShowAddWorker(true)}>
          <Text style={s.addWorkerTxt}>＋</Text>
        </TouchableOpacity>
      </View>

      {/* Actions row */}
      <View style={s.topRow}>
        <TouchableOpacity style={s.primaryBtn} onPress={() => setShowDailyModal(true)}>
          <Text style={s.primaryTxt}>📋 Bugungi ro'yxat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.dateBtn} onPress={() => setShowCal(true)}>
          <Text style={s.dateTxt}>📅 {fmtDateKey(dateKey)}</Text>
        </TouchableOpacity>
      </View>

      {/* Xodimlar yo'q */}
      {workers.length === 0 && (
        <View style={s.noWorkers}>
          <Text style={s.noWorkersIcon}>👤</Text>
          <Text style={s.noWorkersTxt}>Bu bo'limda xodimlar yo'q</Text>
          <TouchableOpacity style={s.noWorkersBtn} onPress={() => setShowAddWorker(true)}>
            <Text style={s.noWorkersBtnTxt}>＋ Xodim qo'shish</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Xodimlar bor */}
      {workers.length > 0 && (
        <>
          {dayData ? (
            <ScrollView contentContainerStyle={{ padding: spacing.md }}>
              <WorkerSection
                title={`✅ Ishda bor (${present.length})`}
                titleColor={colors.text}
                workers={present} tasks={tasks} isPresent
                onPress={w => setActiveWorker({ ...w, isPresent: true })}
              />
              <WorkerSection
                title={`❌ Ishda yo'q (${absent.length})`}
                titleColor="#e74c3c"
                workers={absent} tasks={tasks} isPresent={false}
                onPress={w => setActiveWorker({ ...w, isPresent: false })}
              />
            </ScrollView>
          ) : (
            <View style={s.empty}>
              <Text style={s.emptyIcon}>📭</Text>
              <Text style={s.emptyTxt}>Ro'yxat to'ldirilmagan</Text>
              <Text style={s.emptyHint}>«Bugungi ro'yxat» tugmasini bosing</Text>
            </View>
          )}
        </>
      )}

      {/* Modals */}
      {showDailyModal && (
        <DailyListModal
          dept={dept}
          workers={workers}
          onClose={() => setShowDailyModal(false)}
          onSave={saveDailyList}
          onAddWorker={onAddWorker}
          onRemoveWorker={onRemoveWorker}
        />
      )}
      {activeWorker && (
        <WorkerModal
          worker={activeWorker}
          existing={tasks[activeWorker.id]}
          onClose={() => setActiveWorker(null)}
          onSave={(d) => saveTask(activeWorker.id, d)}
        />
      )}
      {showCal && (
        <CalendarModal
          selected={dateKey}
          onSelect={(d) => { setDateKey(d); setShowCal(false); }}
          onClose={() => setShowCal(false)}
        />
      )}
      <AddWorkerModal
        visible={showAddWorker}
        onClose={() => setShowAddWorker(false)}
        onSave={onAddWorker}
      />
    </SafeAreaView>
  );
}

/* ─── Worker Section ─── */
function getAvgKpi(taskData) {
  const list = taskData?.taskList || [];
  const done = list.filter(t => t.completed);
  if (!done.length) return null;
  return Math.round(done.reduce((s, t) => s + t.kpi, 0) / done.length);
}

function WorkerSection({ title, titleColor, workers, tasks, isPresent, onPress }) {
  if (!workers.length) return null;
  return (
    <View style={{ marginBottom: 8 }}>
      <Text style={[ws.sectionTitle, { color: titleColor }]}>{title}</Text>
      {workers.map(w => {
        const task     = tasks[w.id];
        const avg      = isPresent ? getAvgKpi(task) : null;
        const hasActive = task?.activeTask;
        const kpiColor = avg != null
          ? (avg >= 80 ? '#27ae60' : avg >= 50 ? colors.accent : '#e74c3c')
          : null;
        return (
          <TouchableOpacity
            key={w.id}
            style={[ws.row, task && (isPresent ? ws.rowHasTask : ws.rowHasAbsence)]}
            onPress={() => onPress(w)}
          >
            <Image source={{ uri: w.photo }} style={ws.avatar} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={ws.name}>{w.name}</Text>
              {isPresent && hasActive && (
                <Text style={ws.taskPreview} numberOfLines={1}>📌 {task.activeTask.task}</Text>
              )}
              {!isPresent && task?.reason && (
                <Text style={ws.taskPreview} numberOfLines={1}>⚠️ {task.reason}</Text>
              )}
            </View>
            {avg != null && (
              <View style={[ws.kpiBadge, { borderColor: kpiColor }]}>
                <Text style={[ws.kpiTxt, { color: kpiColor }]}>{avg}%</Text>
              </View>
            )}
            <Text style={{ color: colors.muted, fontSize: 20, marginLeft: 6 }}>›</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

/* ─── Calendar Modal ─── */
function CalendarModal({ selected, onSelect, onClose }) {
  const today = new Date();
  const [yr, setYr] = useState(today.getFullYear());
  const [mo, setMo] = useState(today.getMonth());
  const MONTHS = ['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr'];
  const DAYS   = ['Du','Se','Ch','Pa','Ju','Sh','Ya'];
  const firstRaw  = new Date(yr, mo, 1).getDay();
  const firstDay  = (firstRaw + 6) % 7;
  const daysCount = new Date(yr, mo + 1, 0).getDate();
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysCount }, (_, i) => i + 1)];
  const goBack = () => mo === 0 ? (setMo(11), setYr(y => y - 1)) : setMo(m => m - 1);
  const goFwd  = () => {
    if (new Date(yr, mo + 1, 1) > today) return;
    mo === 11 ? (setMo(0), setYr(y => y + 1)) : setMo(m => m + 1);
  };
  const pick = (d) => {
    if (!d) return;
    const date = new Date(yr, mo, d);
    if (date > today) return;
    onSelect(toKey(date));
  };
  return (
    <Modal visible animationType="fade" transparent onRequestClose={onClose}>
      <View style={cal.overlay}>
        <View style={cal.box}>
          <View style={cal.nav}>
            <TouchableOpacity onPress={goBack}><Text style={cal.navArrow}>‹</Text></TouchableOpacity>
            <Text style={cal.monthTxt}>{MONTHS[mo]} {yr}</Text>
            <TouchableOpacity onPress={goFwd}><Text style={cal.navArrow}>›</Text></TouchableOpacity>
          </View>
          <View style={cal.grid}>
            {DAYS.map(d => <Text key={d} style={cal.dayLabel}>{d}</Text>)}
            {cells.map((d, i) => {
              if (!d) return <View key={`e${i}`} style={cal.cell} />;
              const isFuture = new Date(yr, mo, d) > today;
              const key  = toKey(new Date(yr, mo, d));
              const isSel = key === selected;
              return (
                <TouchableOpacity
                  key={i}
                  style={[cal.cell, isSel && cal.selCell]}
                  onPress={() => pick(d)}
                  disabled={isFuture}
                >
                  <Text style={[cal.dayNum, isFuture && cal.dimDay, isSel && cal.selDay]}>{d}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <TouchableOpacity style={cal.closeBtn} onPress={onClose}>
            <Text style={cal.closeTxt}>Yopish</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

/* ─── Styles ─── */
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: spacing.md, backgroundColor: colors.card,
    borderBottomWidth: 1, borderBottomColor: colors.cardBorder,
  },
  backBtn:      { minWidth: 80 },
  back:         { color: colors.accent, fontSize: 16 },
  title:        { color: colors.text, fontSize: 18, fontWeight: 'bold' },
  addWorkerBtn: { backgroundColor: colors.accent, width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  addWorkerTxt: { color: '#fff', fontSize: 22, lineHeight: 26 },
  topRow: {
    flexDirection: 'row', padding: spacing.md,
    backgroundColor: colors.card,
    borderBottomWidth: 1, borderBottomColor: colors.cardBorder,
  },
  primaryBtn:  { flex: 1, backgroundColor: colors.accent, padding: 12, borderRadius: radius.md, alignItems: 'center', marginRight: 10 },
  primaryTxt:  { color: '#fff', fontWeight: '600', fontSize: 14 },
  dateBtn:     { backgroundColor: colors.bg, borderWidth: 1, borderColor: colors.cardBorder, padding: 12, borderRadius: radius.md, alignItems: 'center' },
  dateTxt:     { color: colors.text, fontSize: 13 },
  empty:       { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIcon:   { fontSize: 48, marginBottom: 12 },
  emptyTxt:    { color: colors.text, fontSize: 17, fontWeight: '600' },
  emptyHint:   { color: colors.muted, fontSize: 13, marginTop: 6 },
  noWorkers:   { flex: 1, alignItems: 'center', justifyContent: 'center' },
  noWorkersIcon:   { fontSize: 52, marginBottom: 12 },
  noWorkersTxt:    { color: colors.muted, fontSize: 15, marginBottom: 16 },
  noWorkersBtn:    { backgroundColor: colors.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: radius.md },
  noWorkersBtnTxt: { color: '#fff', fontWeight: '700' },
});

const ws = StyleSheet.create({
  sectionTitle: { fontSize: 15, fontWeight: '700', marginBottom: 10, marginTop: 4 },
  row: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.card, padding: 14,
    borderRadius: radius.md, marginBottom: 8,
    borderWidth: 1, borderColor: colors.cardBorder,
  },
  rowHasTask:    { backgroundColor: 'rgba(39,174,96,0.10)', borderColor: '#27ae60' },
  rowHasAbsence: { backgroundColor: 'rgba(231,76,60,0.10)', borderColor: '#e74c3c' },
  avatar:   { width: 46, height: 46, borderRadius: 23 },
  name:     { color: colors.text, fontSize: 15, fontWeight: '600' },
  taskPreview: { color: colors.muted, fontSize: 12, marginTop: 2 },
  kpiBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 14, borderWidth: 1.5, backgroundColor: 'transparent' },
  kpiTxt:   { fontSize: 13, fontWeight: 'bold' },
});

const cal = StyleSheet.create({
  overlay:  { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', alignItems: 'center' },
  box:      { backgroundColor: colors.card, borderRadius: radius.lg, padding: 16, width: 320, borderWidth: 1, borderColor: colors.cardBorder },
  nav:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  navArrow: { color: colors.accent, fontSize: 24, paddingHorizontal: 8 },
  monthTxt: { color: colors.text, fontSize: 16, fontWeight: '700' },
  grid:     { flexDirection: 'row', flexWrap: 'wrap' },
  dayLabel: { width: `${100/7}%`, textAlign: 'center', color: colors.muted, fontSize: 12, paddingVertical: 6, fontWeight: '600' },
  cell:     { width: `${100/7}%`, alignItems: 'center', paddingVertical: 7 },
  selCell:  { backgroundColor: colors.accent, borderRadius: 20 },
  dayNum:   { color: colors.text, fontSize: 14 },
  dimDay:   { color: colors.cardBorder },
  selDay:   { color: '#fff', fontWeight: 'bold' },
  closeBtn: { marginTop: 12, backgroundColor: colors.bg, padding: 12, borderRadius: radius.md, alignItems: 'center', borderWidth: 1, borderColor: colors.cardBorder },
  closeTxt: { color: colors.text, fontWeight: '600' },
});

const aw = StyleSheet.create({
  overlay:      { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 24 },
  box:          { backgroundColor: colors.card, borderRadius: radius.xl, padding: 20, borderWidth: 1, borderColor: colors.cardBorder },
  title:        { color: colors.text, fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 },
  lbl:          { color: colors.muted, fontSize: 12, fontWeight: '600', marginBottom: 8 },
  avatarOpt:    { width: 52, height: 52, borderRadius: 26, borderWidth: 2, borderColor: 'transparent' },
  avatarActive: { borderColor: colors.accent },
  input:        { backgroundColor: colors.bg, borderRadius: radius.md, padding: 12, color: colors.text, fontSize: 15, borderWidth: 1, borderColor: colors.cardBorder, marginBottom: 18 },
  btnRow:       { flexDirection: 'row', gap: 10 },
  cancelBtn:    { flex: 1, padding: 14, borderRadius: radius.md, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center' },
  cancelTxt:    { color: colors.text, fontWeight: '600' },
  saveBtn:      { flex: 2, backgroundColor: colors.accent, padding: 14, borderRadius: radius.md, alignItems: 'center' },
  saveTxt:      { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});