import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';

export default function ActionModal({ visible, item, onClose, onEdit, onDelete }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={s.overlay} activeOpacity={1} onPress={onClose}>
        <View style={s.box}>
          <Text style={s.title} numberOfLines={1}>{item?.name}</Text>
          <TouchableOpacity style={s.btn} onPress={onEdit}>
            <Text style={s.btnText}>✏️  Tahrirlash</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.btn, s.deleteBtn]} onPress={onDelete}>
            <Text style={[s.btnText, { color: '#FF5555' }]}>🗑️  O'chirish</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay:   { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  box:       { backgroundColor: '#16213E', borderRadius: 16, padding: 24, width: '85%', borderWidth: 1, borderColor: '#1F2E54' },
  title:     { color: '#fff', fontSize: 15, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 },
  btn:       { backgroundColor: '#1E3050', borderRadius: 10, padding: 14, marginBottom: 10, alignItems: 'center' },
  deleteBtn: { borderWidth: 1, borderColor: 'rgba(255,85,85,0.4)' },
  btnText:   { color: '#fff', fontSize: 15 },
});