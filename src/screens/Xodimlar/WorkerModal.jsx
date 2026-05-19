import React, { useState, useEffect } from 'react';
import {
  Modal, View, Text, TextInput, TouchableOpacity,
  Image, ScrollView, StyleSheet, Pressable, Dimensions,
  BackHandler, KeyboardAvoidingView, Platform, Keyboard,
  TouchableWithoutFeedback, LayoutAnimation
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';
import { colors, spacing, radius } from '../../theme/theme';
import { ABSENCE_REASONS, fmtTime } from './staffData';

const { width: SW, height: SH } = Dimensions.get('window');

/* ─── Time Picker ─── */
function TimePicker({ hours, minutes, onChangeH, onChangeM }) {
  return (
    <View style={tp.row}>
      <View style={tp.col}>
        <Text style={tp.lbl}>Soat</Text>
        <View style={tp.control}>
          <TouchableOpacity onPress={() => onChangeH(Math.max(0, hours - 1))} style={tp.btn}><Text style={tp.arrow}>−</Text></TouchableOpacity>
          <Text style={tp.val}>{String(hours).padStart(2,'0')}</Text>
          <TouchableOpacity onPress={() => onChangeH(Math.min(23, hours + 1))} style={tp.btn}><Text style={tp.arrow}>+</Text></TouchableOpacity>
        </View>
      </View>
      <Text style={tp.colon}>:</Text>
      <View style={tp.col}>
        <Text style={tp.lbl}>Daqiqa</Text>
        <View style={tp.control}>
          <TouchableOpacity onPress={() => onChangeM(Math.max(0, minutes - 5))} style={tp.btn}><Text style={tp.arrow}>−</Text></TouchableOpacity>
          <Text style={tp.val}>{String(minutes).padStart(2,'0')}</Text>
          <TouchableOpacity onPress={() => onChangeM(Math.min(55, minutes + 5))} style={tp.btn}><Text style={tp.arrow}>+</Text></TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

/* ─── KPI Slider ─── */
function KpiSlider({ value, onChange }) {
  const clr = value >= 80 ? '#27ae60' : value >= 50 ? colors.accent : '#e74c3c';
  return (
    <View style={ks.wrap}>
      <Text style={[ks.pct, { color: clr }]}>{value}%</Text>
      <Slider
        style={{ width: SW - 80, height: 50 }}
        minimumValue={0}
        maximumValue={100}
        step={1}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor={clr}
        maximumTrackTintColor={colors.cardBorder}
        thumbTintColor={clr}
      />
      <View style={[ks.labels, { width: SW - 80 }]}>
        <Text style={ks.lbl}>0</Text>
        <Text style={ks.lbl}>50</Text>
        <Text style={ks.lbl}>100</Text>
      </View>
    </View>
  );
}

/* ─── Task Card ─── */
function TaskCard({ item, index, onEdit, onDelete }) {
  const [showMenu, setShowMenu] = useState(false);
  const isDone = item.completed === 'done';
  const clr = item.kpi >= 80 ? '#27ae60' : item.kpi >= 50 ? colors.accent : '#e74c3c';

  return (
    <>
      <Pressable onLongPress={() => setShowMenu(true)} style={[tc.card, isDone ? tc.cardDone : tc.cardFail]}>
        <View style={tc.topRow}>
          <Text style={tc.num}>#{index + 1}</Text>
          <Text style={tc.name} numberOfLines={2}>{item.task}</Text>
          <Text style={{ fontSize: 16 }}>{isDone ? '✅' : '❌'}</Text>
        </View>
        <View style={tc.metaRow}>
          <Text style={tc.meta}>🕐 {item.startTime} → {item.endTimeStr}</Text>
          <Text style={tc.meta}>{item.durationH}s {item.durationM > 0 ? `${item.durationM}d` : ''}</Text>
        </View>
        <View style={tc.kpiRow}>
          <Text style={tc.kpiLbl}>KPI</Text>
          <View style={tc.bar}><View style={[tc.barFill, { width: `${item.kpi}%`, backgroundColor: clr }]} /></View>
          <Text style={[tc.kpiPct, { color: clr }]}>{item.kpi}%</Text>
        </View>
      </Pressable>

      <Modal visible={showMenu} transparent animationType="fade" onRequestClose={() => setShowMenu(false)}>
        <Pressable style={tc.menuOverlay} onPress={() => setShowMenu(false)}>
          <View style={tc.menu}>
            <TouchableOpacity style={tc.menuBtn} onPress={() => { setShowMenu(false); onEdit(index); }}>
              <Text style={tc.menuTxtEdit}>✏️ Tahrirlash</Text>
            </TouchableOpacity>
            <View style={tc.menuDivider} />
            <TouchableOpacity style={tc.menuBtn} onPress={() => { setShowMenu(false); onDelete(index); }}>
              <Text style={tc.menuTxtDel}>🗑 O'chirish</Text>
            </TouchableOpacity>
            <View style={tc.menuDivider} />
            <TouchableOpacity style={tc.menuBtn} onPress={() => setShowMenu(false)}>
              <Text style={tc.menuTxtCancel}>Bekor qilish</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

/* ─── Task Form Modal ─── */
function TaskFormModal({ visible, initial, onClose, onSave }) {
  const [taskInput, setTaskInput] = useState(initial?.task || '');
  const [durationH, setDurationH] = useState(initial?.durationH ?? 1);
  const [durationM, setDurationM] = useState(initial?.durationM ?? 0);
  const [completed, setCompleted] = useState(initial?.completed || null);
  const [kpi, setKpi] = useState(initial?.kpi ?? 80);

  useEffect(() => {
    if (visible) {
      setTaskInput(initial?.task || '');
      setDurationH(initial?.durationH ?? 1);
      setDurationM(initial?.durationM ?? 0);
      setCompleted(initial?.completed || null);
      setKpi(initial?.kpi ?? 80);
    }
  }, [visible, initial]);

  const isEdit = !!initial;
  const canSave = taskInput.trim().length > 0 && (durationH > 0 || durationM > 0);

  const handleSave = () => {
    const totalMs = (durationH * 60 + durationM) * 60000;
    const now = initial?.startTimeRaw ? new Date(initial.startTimeRaw) : new Date();
    const endTime = now.getTime() + totalMs;
    const finalKpi = completed === 'failed' ? 0 : kpi;
    onSave({
      task: taskInput, durationH, durationM,
      startTime: fmtTime(now), startTimeRaw: now.getTime(),
      endTime, endTimeStr: fmtTime(new Date(endTime)),
      completed: isEdit ? completed : null,
      kpi: isEdit ? finalKpi : 0,
    });
  };

return (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={fm.overlay}>
        <View style={fm.box}>
          <Text style={fm.title}>{isEdit ? 'Vazifani tahrirlash' : 'Yangi vazifa'}</Text>
          <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <TextInput
              style={fm.input}
              placeholder="Topshiriqni kiriting..."
              placeholderTextColor={colors.muted}
              value={taskInput}
              onChangeText={setTaskInput}
              multiline
            />

            <Text style={fm.lbl}>Davomiylik</Text>
            <TimePicker
              hours={durationH}
              minutes={durationM}
              onChangeH={setDurationH}
              onChangeM={setDurationM}
            />

            {isEdit && (
              <>
                <Text style={[fm.lbl, { marginTop: 14 }]}>Holat</Text>
                <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                  {[
                    ['done',   '✅ Bajarildi',   '#27ae60'],
                    ['failed', '❌ Bajarilmadi', '#e74c3c'],
                    [null,     '🔄 Jarayonda',   colors.accent],
                  ].map(([v, l, c]) => (
                    <TouchableOpacity
                      key={String(v)}
                      style={[
                        fm.statusBtn,
                        completed === v && { borderColor: c, backgroundColor: c + '22' },
                      ]}
                      onPress={() => setCompleted(v)}
                    >
                      <Text style={{ color: colors.text, fontSize: 12, textAlign: 'center' }}>{l}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {completed === 'done' && (
                  <KpiSlider value={kpi} onChange={setKpi} />
                )}
                {completed === 'failed' && (
                  <View style={{ alignItems: 'center', marginVertical: 8 }}>
                    <Text style={{ color: '#e74c3c', fontSize: 36, fontWeight: 'bold' }}>0%</Text>
                  </View>
                )}
              </>
            )}

            <View style={{ flexDirection: 'row', marginTop: 16 }}>
              <TouchableOpacity style={fm.cancelBtn} onPress={onClose}>
                <Text style={fm.cancelTxt}>Bekor</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[fm.saveBtn, !canSave && fm.disabled]}
                onPress={handleSave}
                disabled={!canSave}
              >
                <Text style={fm.saveTxt}>Saqlash</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </TouchableWithoutFeedback>
  </Modal>
);
}

/* ─── Main WorkerModal ─── */
export default function WorkerModal({ worker, existing, onClose, onSave }) {
  const isPresent = worker.isPresent;
  const [taskList, setTaskList] = useState(existing?.taskList || []);
  const [activeTask, setActiveTask] = useState(existing?.activeTask || null);
  const [remaining, setRemaining] = useState(null);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showKpiModal, setShowKpiModal] = useState(false);

  const [reason, setReason] = useState(existing?.reason || '');
  const [customReason, setCustomReason] = useState('');
  const [absStatus, setAbsStatus] = useState(existing?.status || 'yaxshi');
  const [absSaved, setAbsSaved] = useState(!!(existing?.reason));

  useEffect(() => {
    const backAction = () => {
      onClose();
      return true;
    };
    const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    if (!activeTask?.endTime) return;
    const tick = () => setRemaining(Math.max(0, activeTask.endTime - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [activeTask]);

  const fmtCD = (ms) => {
    if (ms == null) return '00:00:00';
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const sc = Math.floor((ms % 60000) / 1000);
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sc).padStart(2,'0')}`;
  };

  const getAvg = () => {
    const done = taskList.filter(t => t.completed);
    if (!done.length) return null;
    return Math.round(done.reduce((s, t) => s + t.kpi, 0) / done.length);
  };

  const saveNewTask = (data) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setActiveTask(data);
    setShowTaskForm(false);
    onSave({ taskList, activeTask: data });
  };

  const finishActive = (compType, kpi) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const finished = { ...activeTask, completed: compType, kpi };
    const newList = [...taskList, finished];
    setTaskList(newList);
    setActiveTask(null);
    setShowKpiModal(false);
    onSave({ taskList: newList, activeTask: null });
  };

  const deleteTask = (index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const newList = taskList.filter((_, i) => i !== index);
    setTaskList(newList);
    onSave({ taskList: newList, activeTask });
  };

  const avg = getAvg();
  const canSaveAbs = reason.length > 0 && (reason !== 'Boshqa' || customReason.trim().length > 0);

  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={s.safe}>
        <View style={s.header}>
          <TouchableOpacity onPress={onClose}><Text style={s.close}>✕</Text></TouchableOpacity>
          <Text style={s.title}>{isPresent ? 'Ish faoliyati' : "Yo'qlik qaydi"}</Text>
          <View style={{ width: 30 }} />
        </View>

        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
            <View style={s.workerTop}>
              <Image source={{ uri: worker.photo }} style={s.avatar} />
              <Text style={s.wName}>{worker.name}</Text>
              {avg != null && (
                <View style={s.avgBadge}><Text style={s.avgTxt}>📊 Kunlik KPI: {avg}%</Text></View>
              )}
            </View>

            {isPresent ? (
              <>
                {taskList.map((t, i) => (
                  <TaskCard key={i} item={t} index={i} onEdit={(idx) => setEditingTask({index: idx, data: taskList[idx]})} onDelete={deleteTask} />
                ))}

                {activeTask && (
                  <View style={s.activeBox}>
                    <Text style={s.activeTag}>🔄 Jarayonda</Text>
                    <Text style={s.activeTaskName}>{activeTask.task}</Text>
                    <View style={s.timerRow}>
                      <Text style={s.timerBig}>{fmtCD(remaining)}</Text>
                      <Text style={s.timerSub}>{activeTask.startTime} → {activeTask.endTimeStr}</Text>
                    </View>
                    <TouchableOpacity style={s.finishBtn} onPress={() => setShowKpiModal(true)}>
                      <Text style={s.finishTxt}>Yakunlash</Text>
                    </TouchableOpacity>
                  </View>
                )}
                <View style={{ height: 100 }} />
              </>
            ) : (
              // Absence View
              <View style={{ paddingBottom: 40 }}>
                {absSaved ? (
                  <View style={s.savedBox}>
                    <InfoRow icon="⚠️" label="Sabab" value={existing?.reason || (reason === 'Boshqa' ? customReason : reason)} />
                    <InfoRow icon="📊" label="Holat" value={absStatus === 'yaxshi' ? '✅ Yaxshi' : '❌ Yomon'} />
                  </View>
                ) : (
                  <>
                    <Text style={s.lbl}>Sababni tanlang:</Text>
                    {ABSENCE_REASONS.map(r => (
                      <TouchableOpacity key={r} style={[s.reasonBtn, reason === r && s.reasonActive]} onPress={() => setReason(r)}>
                        <Text style={[s.reasonTxt, reason === r && s.reasonTxtActive]}>{r}</Text>
                      </TouchableOpacity>
                    ))}
                    {reason === 'Boshqa' && (
                      <TextInput style={s.input} placeholder="Sababni yozing..." placeholderTextColor={colors.muted} value={customReason} onChangeText={setCustomReason} />
                    )}
                    <TouchableOpacity style={[s.saveFullBtn, !canSaveAbs && s.disabled]} onPress={() => {setAbsSaved(true); onSave({reason, status: absStatus})}} disabled={!canSaveAbs}>
                      <Text style={s.saveTxt}>Saqlash</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            )}
          </ScrollView>

          {isPresent && !activeTask && (
            <TouchableOpacity style={s.fabBtn} onPress={() => setShowTaskForm(true)}>
              <Text style={s.fabTxt}>+ Yangi vazifa</Text>
            </TouchableOpacity>
          )}
        </View>

        <TaskFormModal visible={showTaskForm} onClose={() => setShowTaskForm(false)} onSave={saveNewTask} />
        {editingTask && <TaskFormModal visible initial={editingTask.data} onClose={() => setEditingTask(null)} onSave={(d) => {
          const newList = [...taskList]; newList[editingTask.index] = d; setTaskList(newList); setEditingTask(null); onSave({taskList: newList, activeTask});
        }} />}
        
        {/* KpiModal (Quick Finish) */}
        <KpiModal visible={showKpiModal} taskName={activeTask?.task} onClose={() => setShowKpiModal(false)} onSave={finishActive} />
      </SafeAreaView>
    </Modal>
  );
}

/* ─── Yordamchi Componentlar ─── */
function KpiModal({ visible, taskName, onSave, onClose }) {
  const [type, setType] = useState(null);
  const [v, setV] = useState(80);
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={fm.overlay}>
        <View style={fm.box}>
          <Text style={fm.title}>Vazifani yakunlash</Text>
          <View style={{flexDirection:'row', gap:10, marginBottom:20}}>
            <TouchableOpacity style={[fm.statusBtn, type==='done' && {backgroundColor:'#27ae6022', borderColor:'#27ae60'}]} onPress={()=>setType('done')}><Text>✅ Bo'ldi</Text></TouchableOpacity>
            <TouchableOpacity style={[fm.statusBtn, type==='failed' && {backgroundColor:'#e74c3c22', borderColor:'#e74c3c'}]} onPress={()=>setType('failed')}><Text>❌ Chala</Text></TouchableOpacity>
          </View>
          {type === 'done' && <KpiSlider value={v} onChange={setV} />}
          <View style={{flexDirection:'row', gap:10, marginTop:20}}>
            <TouchableOpacity style={fm.cancelBtn} onPress={onClose}><Text>Bekor</Text></TouchableOpacity>
            <TouchableOpacity style={[fm.saveBtn, !type && {opacity:0.5}]} disabled={!type} onPress={()=>onSave(type, type==='failed'?0:v)}><Text style={fm.saveTxt}>Saqlash</Text></TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
      <Text style={{ fontSize: 18, marginRight: 10 }}>{icon}</Text>
      <View><Text style={{ color: colors.muted, fontSize: 11 }}>{label}</Text><Text style={{ color: colors.text, fontSize: 14, fontWeight: '600' }}>{value}</Text></View>
    </View>
  );
}

/* ─── Styles ─── */
// Styles are kept similar but optimized for layouts
const tp = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  col: { alignItems: 'center' },
  lbl: { color: colors.muted, fontSize: 11, marginBottom: 6 },
  control: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bg, borderRadius: radius.md, borderWidth: 1, borderColor: colors.cardBorder },
  btn: { paddingHorizontal: 16, paddingVertical: 12 },
  arrow: { color: colors.accent, fontSize: 20, fontWeight: 'bold' },
  val: { color: colors.text, fontSize: 22, fontWeight: 'bold', minWidth: 44, textAlign: 'center' },
  colon: { color: colors.text, fontSize: 26, fontWeight: 'bold', marginHorizontal: 10, marginTop: 16 },
});

const ks = StyleSheet.create({
  wrap: { alignItems: 'center', marginVertical: 8 },
  pct: { fontSize: 40, fontWeight: 'bold', marginBottom: 4 },
  labels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 },
  lbl: { color: colors.muted, fontSize: 12 },
});

const tc = StyleSheet.create({
  card: { borderRadius: radius.md, padding: 14, marginBottom: 10, borderWidth: 1, backgroundColor: colors.card },
  cardDone: { borderColor: '#27ae6022', borderLeftWidth: 4, borderLeftColor: '#27ae60' },
  cardFail: { borderColor: '#e74c3c22', borderLeftWidth: 4, borderLeftColor: '#e74c3c' },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  num: { color: colors.muted, fontSize: 12, marginRight: 6 },
  name: { flex: 1, color: colors.text, fontSize: 14, fontWeight: '600' },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  meta: { color: colors.muted, fontSize: 12 },
  kpiRow: { flexDirection: 'row', alignItems: 'center' },
  kpiLbl: { color: colors.muted, fontSize: 11, width: 30 },
  bar: { flex: 1, height: 6, backgroundColor: colors.bg, borderRadius: 3, marginHorizontal: 8 },
  barFill: { height: '100%', borderRadius: 3 },
  kpiPct: { fontSize: 12, fontWeight: 'bold', width: 35 },
  menuOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  menu: { backgroundColor: colors.card, borderRadius: radius.lg, width: '70%', overflow: 'hidden' },
  menuBtn: { padding: 16, alignItems: 'center' },
  menuTxtEdit: { color: colors.accent, fontWeight: '600' },
  menuTxtDel: { color: '#e74c3c', fontWeight: '600' },
  menuDivider: { height: 1, backgroundColor: colors.cardBorder },
});

const fm = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 20 },
  box: { backgroundColor: colors.card, borderRadius: radius.xl, padding: 20, maxHeight: '90%' },
  title: { fontSize: 18, fontWeight: 'bold', color: colors.text, textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: colors.bg, borderRadius: radius.md, padding: 12, color: colors.text, marginBottom: 15, textAlignVertical: 'top', minHeight: 60 },
  lbl: { fontSize: 13, fontWeight: '600', color: colors.muted, marginBottom: 8 },
  statusBtn: { flex: 1, padding: 12, borderRadius: radius.md, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center' },
  saveBtn: { flex: 2, backgroundColor: colors.accent, padding: 14, borderRadius: radius.md, alignItems: 'center' },
  saveTxt: { color: '#fff', fontWeight: 'bold' },
  cancelBtn: { flex: 1, padding: 14, borderRadius: radius.md, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center' },
  disabled: { opacity: 0.5 }
});

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.cardBorder },
  close: { fontSize: 20, color: colors.muted },
  title: { fontSize: 16, fontWeight: 'bold', color: colors.text },
  scroll: { padding: 16 },
  workerTop: { alignItems: 'center', marginBottom: 20 },
  avatar: { width: 70, height: 70, borderRadius: 35, marginBottom: 10 },
  wName: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  avgBadge: { marginTop: 5, backgroundColor: colors.accent + '15', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  avgTxt: { color: colors.accent, fontSize: 12, fontWeight: '600' },
  activeBox: { backgroundColor: colors.card, padding: 20, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.accent },
  activeTag: { color: colors.accent, fontSize: 11, fontWeight: 'bold', marginBottom: 5 },
  activeTaskName: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 15 },
  timerBig: { fontSize: 36, fontWeight: 'bold', color: colors.accent, textAlign: 'center' },
  timerSub: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: 5, marginBottom: 20 },
  finishBtn: { backgroundColor: colors.accent, padding: 15, borderRadius: radius.md, alignItems: 'center' },
  finishTxt: { color: '#fff', fontWeight: 'bold' },
  fabBtn: { position: 'absolute', bottom: 20, left: 20, right: 20, backgroundColor: colors.accent, padding: 16, borderRadius: radius.xl, alignItems: 'center', elevation: 5 },
  fabTxt: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  // Absence styles
  reasonBtn: { padding: 15, borderRadius: radius.md, backgroundColor: colors.card, marginBottom: 8, borderWidth: 1, borderColor: colors.cardBorder },
  reasonActive: { borderColor: colors.accent, backgroundColor: colors.accent + '10' },
  reasonTxtActive: { color: colors.accent, fontWeight: 'bold' },
  saveFullBtn: { backgroundColor: colors.accent, padding: 16, borderRadius: radius.md, alignItems: 'center', marginTop: 10 }
});