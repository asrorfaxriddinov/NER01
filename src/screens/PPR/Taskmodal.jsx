import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  Modal, ScrollView, StyleSheet, Platform, Keyboard
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { MANAGERS, getStatusByDate } from './Pprconfig';

const EMPTY = { name: '', shop: '', type: '', criticality: 'Yuqori', managers: [], deadline: new Date() };

export default function TaskModal({ visible, editData, onClose, onSave }) {
  const [form, setForm]             = useState(EMPTY);
  const [showDate, setShowDate]     = useState(false);
  const [managerModal, setManagerModal] = useState(false);

  useEffect(() => {
    if (editData) {
      setForm({ ...editData, deadline: new Date(editData.deadlineRaw || Date.now()) });
    } else {
      setForm(EMPTY);
    }
  }, [editData, visible]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const toggleManager = (m) =>
    set('managers', form.managers.includes(m)
      ? form.managers.filter(x => x !== m)
      : [...form.managers, m]);

  const handleSave = () => {
    if (!form.name || !form.shop) return;
    const deadlineStr = form.deadline.toLocaleDateString('uz-UZ');
    const deadlineRaw = form.deadline.toISOString();
    onSave({
      ...form,
      deadline: deadlineStr,
      deadlineRaw,
      status: getStatusByDate(deadlineRaw),
      id: editData?.id || Date.now().toString(),
    });
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={s.overlay}>
        <View style={s.sheet}>
          <View style={s.handle} />
          <Text style={s.title}>{editData ? 'Tahrirlash' : 'Yangi vazifa'}</Text>

          <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

            <Text style={s.label}>NOMI *</Text>
            <TextInput style={s.input} value={form.name} onChangeText={v => set('name', v)}
              placeholder="Mashinaning nomi..." placeholderTextColor="#444" />

            <Text style={s.label}>SEX *</Text>
            <TextInput style={s.input} value={form.shop} onChangeText={v => set('shop', v)}
              placeholder="Masalan: Sex №1" placeholderTextColor="#444" />

            <Text style={s.label}>TURI</Text>
            <TextInput style={s.input} value={form.type} onChangeText={v => set('type', v)}
              placeholder="Masalan: Kompressor" placeholderTextColor="#444" />

            <Text style={s.label}>KRITIKLIK</Text>
            <View style={s.row}>
              {['Yuqori', "O'rta", 'Past'].map(c => (
                <TouchableOpacity key={c}
                  style={[s.chip, form.criticality === c && s.chipActive]}
                  onPress={() => set('criticality', c)}>
                  <Text style={[s.chipText, form.criticality === c && { color: '#fff' }]}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={s.label}>MUDDAT</Text>
            <TouchableOpacity style={s.inputRow}
              onPress={() => { Keyboard.dismiss(); setShowDate(true); }}>
              <Text style={s.inputText}>{form.deadline.toLocaleDateString('uz-UZ')}</Text>
              <Text>📅</Text>
            </TouchableOpacity>
            {showDate && (
              <DateTimePicker value={form.deadline} mode="date" display="default"
                onChange={(e, d) => { setShowDate(false); if (d) set('deadline', d); }} />
            )}

            <Text style={s.label}>MAS'UL SHAXSLAR</Text>
            <TouchableOpacity style={s.inputRow} onPress={() => setManagerModal(true)}>
              <Text style={s.inputText}>
                {form.managers.length > 0 ? form.managers.join(', ') : 'Tanlash →'}
              </Text>
              <Text>👥</Text>
            </TouchableOpacity>
            {form.managers.length > 0 && (
              <View style={s.chips}>
                {form.managers.map((m, i) => (
                  <View key={i} style={s.managerChip}>
                    <Text style={s.managerChipText}>{m}</Text>
                    <TouchableOpacity onPress={() => toggleManager(m)}>
                      <Text style={{ color: '#00A3FF', marginLeft: 4 }}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            <View style={{ height: 20 }} />
          </ScrollView>

          <TouchableOpacity style={s.saveBtn} onPress={handleSave}>
            <Text style={s.saveBtnText}>✓ Saqlash</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Manager multi-select */}
      <Modal visible={managerModal} transparent animationType="fade">
        <TouchableOpacity style={s.miniOverlay} activeOpacity={1} onPress={() => setManagerModal(false)}>
          <View style={s.miniBox}>
            <Text style={s.miniTitle}>Mas'ul shaxslarni tanlang</Text>
            {MANAGERS.map(m => {
              const active = form.managers.includes(m);
              return (
                <TouchableOpacity key={m} style={[s.managerRow, active && s.managerRowActive]}
                  onPress={() => toggleManager(m)}>
                  <Text style={{ fontSize: 20 }}>{active ? '✅' : '⬜'}</Text>
                  <Text style={[s.managerText, active && { color: '#fff' }]}>{m}</Text>
                </TouchableOpacity>
              );
            })}
            <TouchableOpacity style={s.confirmBtn} onPress={() => setManagerModal(false)}>
              <Text style={s.confirmText}>Tasdiqlash ({form.managers.length})</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay:        { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet:          { backgroundColor: '#121B2E', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '90%' },
  handle:         { width: 40, height: 4, backgroundColor: '#1F2E54', borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  title:          { color: '#00A3FF', fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  label:          { color: '#555', fontSize: 11, fontWeight: 'bold', marginBottom: 6 },
  input:          { backgroundColor: '#16213E', borderRadius: 10, padding: 13, color: '#fff', borderWidth: 1, borderColor: '#1F2E54', marginBottom: 14 },
  inputRow:       { backgroundColor: '#16213E', borderRadius: 10, padding: 13, flexDirection: 'row', justifyContent: 'space-between', borderWidth: 1, borderColor: '#1F2E54', marginBottom: 14 },
  inputText:      { color: '#fff', flex: 1 },
  row:            { flexDirection: 'row', gap: 8, marginBottom: 14 },
  chip:           { flex: 1, backgroundColor: '#16213E', borderRadius: 8, padding: 10, alignItems: 'center', borderWidth: 1, borderColor: '#1F2E54' },
  chipActive:     { backgroundColor: '#00A3FF', borderColor: '#00A3FF' },
  chipText:       { color: '#888', fontSize: 13 },
  chips:          { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  managerChip:    { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,163,255,0.12)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: 'rgba(0,163,255,0.3)' },
  managerChipText:{ color: '#00A3FF', fontSize: 12 },
  saveBtn:        { backgroundColor: '#2D4373', borderRadius: 14, padding: 18, alignItems: 'center', marginTop: 8 },
  saveBtnText:    { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  // Mini modal
  miniOverlay:    { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center' },
  miniBox:        { width: '85%', backgroundColor: '#16213E', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#1F2E54' },
  miniTitle:      { color: '#00A3FF', fontSize: 15, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 },
  managerRow:     { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: '#1F2E54', paddingHorizontal: 4 },
  managerRowActive:{ backgroundColor: 'rgba(0,163,255,0.08)', borderRadius: 8 },
  managerText:    { color: '#888', fontSize: 15 },
  confirmBtn:     { backgroundColor: '#00A3FF', borderRadius: 10, padding: 13, alignItems: 'center', marginTop: 14 },
  confirmText:    { color: '#fff', fontWeight: 'bold' },
});