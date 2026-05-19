import React, { useState } from 'react';
import {
  Modal, View, Text, TouchableOpacity,
  FlatList, Image, StyleSheet, TextInput,
  Keyboard, TouchableWithoutFeedback, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../../theme/theme';

const AVATARS = Array.from({ length: 20 }, (_, i) => `https://i.pravatar.cc/80?img=${i + 1}`);

/* ─── Xodim qo'shish / tahrirlash modal ─── */
function WorkerFormModal({ visible, initial, onClose, onSave }) {
  const isEdit = !!initial;
  const [name, setName]   = useState(initial?.name  || '');
  const [photo, setPhoto] = useState(initial?.photo || AVATARS[0]);

  // modal ochilganda qayta init
  React.useEffect(() => {
    if (visible) {
      setName(initial?.name  || '');
      setPhoto(initial?.photo || AVATARS[0]);
    }
  }, [visible, initial]);

  const canSave = name.trim().length > 0;

  const handleSave = () => {
    if (!canSave) return;
    onSave({
      id:    initial?.id || `w_${Date.now()}`,
      name:  name.trim(),
      photo,
    });
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={f.overlay}>
          <View style={f.box}>
            <Text style={f.title}>
              {isEdit ? 'Xodimni tahrirlash' : "Yangi xodim qo'shish"}
            </Text>

            <Text style={f.lbl}>Rasm tanlang:</Text>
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
                    style={[f.avatarOpt, photo === uri && f.avatarActive]}
                  />
                </TouchableOpacity>
              )}
            />

            <Text style={f.lbl}>Ism Familiya:</Text>
            <TextInput
              style={f.input}
              placeholder="Masalan: Ahmadjon Valiev"
              placeholderTextColor={colors.muted}
              value={name}
              onChangeText={setName}
              returnKeyType="done"
              onSubmitEditing={handleSave}
              autoFocus
            />

            <View style={f.btnRow}>
              <TouchableOpacity style={f.cancelBtn} onPress={onClose}>
                <Text style={f.cancelTxt}>Bekor</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[f.saveBtn, !canSave && { opacity: 0.45 }]}
                disabled={!canSave}
                onPress={handleSave}
              >
                <Text style={f.saveTxt}>{isEdit ? 'Saqlash ✓' : "Qo'shish ✓"}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

/* ─── Asosiy Modal ─── */
export default function DailyListModal({
  dept, workers = [], onClose, onSave,
  onAddWorker, onRemoveWorker, onEditWorker,
}) {
  const [absentIds, setAbsentIds]     = useState(new Set());
  const [formVisible, setFormVisible] = useState(false);
  const [editTarget, setEditTarget]   = useState(null); // null = yangi qo'shish

  const toggle = (id) =>
    setAbsentIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const handleSave = () => {
    onSave(
      workers.filter(w => !absentIds.has(w.id)),
      workers.filter(w =>  absentIds.has(w.id))
    );
  };

  const openAdd = () => {
    setEditTarget(null);
    setFormVisible(true);
  };

  const openEdit = (worker) => {
    setEditTarget(worker);
    setFormVisible(true);
  };

  const handleFormSave = (workerData) => {
    if (editTarget) {
      onEditWorker?.(workerData);   // tahrirlash
    } else {
      onAddWorker?.(workerData);    // yangi qo'shish
    }
    setFormVisible(false);
    setEditTarget(null);
  };

  const handleRemove = (worker) => {
    Alert.alert(
      "Xodimni o'chirish",
      `${worker.name} ni ro'yxatdan o'chirasizmi?`,
      [
        { text: 'Bekor', style: 'cancel' },
        {
          text: "O'chirish",
          style: 'destructive',
          onPress: () => {
            onRemoveWorker?.(worker.id);
            setAbsentIds(prev => {
              const next = new Set(prev);
              next.delete(worker.id);
              return next;
            });
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => {
    const absent = absentIds.has(item.id);
    return (
      <View style={s.cardWrap}>
        {/* Yo'q/bor belgilash */}
        <TouchableOpacity
          style={[s.card, absent && s.absentCard]}
          onPress={() => toggle(item.id)}
        >
          <Image source={{ uri: item.photo }} style={[s.avatar, absent && s.dimImg]} />
          <Text style={[s.name, absent && s.dimText]} numberOfLines={2}>
            {item.name}
          </Text>
          {absent && <Text style={s.xMark}>✕</Text>}
        </TouchableOpacity>

        {/* Tahrirlash tugmasi */}
        <TouchableOpacity style={s.editBtn} onPress={() => openEdit(item)}>
          <Text style={s.editTxt}>✏️</Text>
        </TouchableOpacity>

        {/* O'chirish tugmasi */}
        <TouchableOpacity style={s.deleteBtn} onPress={() => handleRemove(item)}>
          <Text style={s.deleteTxt}>✕</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={s.container}>
        {/* Header */}
        <View style={s.header}>
          <Text style={s.title}>{dept}</Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={s.close}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Hint */}
        <View style={s.hint}>
          <Text style={s.hintText}>👇 Ishda yo'q xodimni belgilang</Text>
          {absentIds.size > 0 && (
            <Text style={s.absentBadge}>{absentIds.size} ta yo'q</Text>
          )}
        </View>

        {/* Xodimlar yo'q */}
        {workers.length === 0 ? (
          <View style={s.empty}>
            <Text style={s.emptyIcon}>👤</Text>
            <Text style={s.emptyTxt}>Xodimlar yo'q</Text>
            <TouchableOpacity style={s.addBigBtn} onPress={openAdd}>
              <Text style={s.addBigTxt}>＋ Xodim qo'shish</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={workers}
            keyExtractor={i => i.id}
            numColumns={3}
            contentContainerStyle={s.list}
            renderItem={renderItem}
            ListFooterComponent={
              <TouchableOpacity style={s.addRowBtn} onPress={openAdd}>
                <Text style={s.addRowTxt}>＋ Xodim qo'shish</Text>
              </TouchableOpacity>
            }
          />
        )}

        {/* Saqlash */}
        {workers.length > 0 && (
          <TouchableOpacity style={s.saveBtn} onPress={handleSave}>
            <Text style={s.saveTxt}>
              ✅ Saqlash · {workers.length - absentIds.size} ishda / {absentIds.size} yo'q
            </Text>
          </TouchableOpacity>
        )}
      </SafeAreaView>

      {/* Qo'shish / Tahrirlash modal */}
      <WorkerFormModal
        visible={formVisible}
        initial={editTarget}
        onClose={() => { setFormVisible(false); setEditTarget(null); }}
        onSave={handleFormSave}
      />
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
  title:       { color: colors.text, fontSize: 18, fontWeight: 'bold' },
  close:       { color: colors.muted, fontSize: 22, padding: 4 },
  hint: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: spacing.md, backgroundColor: colors.card,
    marginTop: 1, borderBottomWidth: 1, borderBottomColor: colors.cardBorder,
  },
  hintText:    { color: colors.accent, fontSize: 14 },
  absentBadge: { color: '#e74c3c', fontWeight: 'bold', fontSize: 14 },
  list:        { padding: spacing.sm, paddingBottom: 100 },

  cardWrap: { flex: 1, margin: 6, position: 'relative' },
  card: {
    alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.md, padding: 12,
    borderWidth: 1, borderColor: colors.cardBorder,
  },
  absentCard:  { backgroundColor: 'rgba(231,76,60,0.08)', borderColor: '#e74c3c', opacity: 0.65 },
  avatar:      { width: 58, height: 58, borderRadius: 29, marginBottom: 8 },
  dimImg:      { opacity: 0.35 },
  name:        { color: colors.text, fontSize: 12, textAlign: 'center' },
  dimText:     { color: colors.muted },
  xMark:       { position: 'absolute', top: 6, right: 8, color: '#e74c3c', fontWeight: 'bold', fontSize: 15 },

  editBtn: {
    position: 'absolute', top: -8, right: 20,
    backgroundColor: colors.accent, width: 24, height: 24,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center', zIndex: 10,
  },
  editTxt:   { fontSize: 10 },
  deleteBtn: {
    position: 'absolute', top: -8, right: -8,
    backgroundColor: '#e74c3c', width: 24, height: 24,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center', zIndex: 10,
  },
  deleteTxt: { color: '#fff', fontSize: 12, fontWeight: 'bold' },

  saveBtn:   { margin: spacing.md, backgroundColor: colors.accent, padding: 16, borderRadius: radius.lg, alignItems: 'center' },
  saveTxt:   { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  addRowBtn: { margin: 6, marginTop: 14, padding: 14, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.accent, borderStyle: 'dashed', alignItems: 'center' },
  addRowTxt: { color: colors.accent, fontWeight: '700', fontSize: 14 },
  empty:     { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { fontSize: 52, marginBottom: 12 },
  emptyTxt:  { color: colors.muted, fontSize: 15, marginBottom: 20 },
  addBigBtn: { backgroundColor: colors.accent, paddingHorizontal: 28, paddingVertical: 14, borderRadius: radius.md },
  addBigTxt: { color: '#fff', fontWeight: '700', fontSize: 15 },
});

const f = StyleSheet.create({
  overlay:      { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 24 },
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