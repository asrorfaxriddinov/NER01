import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Modal, Pressable } from 'react-native';
import { pprEquipment, pprStats } from '../../data/mockData';
import { STATUS_CFG, FILTERS, FILTER_LABELS } from './Pprconfig';
import EquipCard from './Equipcard';
import TaskModal from './Taskmodal';
import ActionModal from './Actionmodal';

export default function PPRScreen() {
  const [items, setItems]           = useState(pprEquipment);
  const [filter, setFilter]         = useState('Hammasi');
  const [detailItem, setDetailItem] = useState(null);
  const [selected, setSelected]     = useState(null);  // long-press
  const [taskModal, setTaskModal]   = useState(false);
  const [editData, setEditData]     = useState(null);
  const [actionModal, setActionModal] = useState(false);

  const filtered = filter === 'Hammasi' ? items : items.filter(e => e.status === filter);

  // Qo'shish yoki tahrirlash
  const handleSave = (data) => {
    setItems(prev =>
      prev.find(i => i.id === data.id)
        ? prev.map(i => i.id === data.id ? data : i)
        : [data, ...prev]
    );
  };

  const openEdit = () => {
    setEditData(selected);
    setActionModal(false);
    setTaskModal(true);
  };

  const handleDelete = () => {
    setItems(prev => prev.filter(i => i.id !== selected.id));
    setActionModal(false);
  };

  const onLongPress = (item) => {
    setSelected(item);
    setActionModal(true);
  };

  return (
    <View style={s.root}>

      {/* Filter + Qo'shish */}
      <View style={s.toolbar}>
        <View style={s.filters}>
          {FILTERS.map(f => (
            <TouchableOpacity key={f}
              style={[s.fBtn, filter === f && s.fBtnActive]}
              onPress={() => setFilter(f)}>
              <Text style={[s.fText, filter === f && { color: '#fff' }]}>
                {FILTER_LABELS[f]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={s.addBtn}
          onPress={() => { setEditData(null); setTaskModal(true); }}>
          <Text style={s.addBtnText}>+ Qo'shish</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        contentContainerStyle={{ padding: 14, paddingBottom: 30 }}
        renderItem={({ item }) => (
          <EquipCard
            item={item}
            onPress={() => setDetailItem(item)}
            onLongPress={() => onLongPress(item)}
          />
        )}
      />

      {/* Task add/edit modal */}
      <TaskModal
        visible={taskModal}
        editData={editData}
        onClose={() => setTaskModal(false)}
        onSave={handleSave}
      />

      {/* Action modal (long-press) */}
      <ActionModal
        visible={actionModal}
        item={selected}
        onClose={() => setActionModal(false)}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      {/* Detail modal */}
      <Modal visible={!!detailItem} transparent animationType="slide"
        onRequestClose={() => setDetailItem(null)}>
        <Pressable style={s.overlay} onPress={() => setDetailItem(null)}>
          <Pressable style={s.sheet} onPress={() => {}}>
            <View style={s.handle} />
            {detailItem && (() => {
              const cfg = STATUS_CFG[detailItem.status];
              return (
                <>
                  <View style={s.sheetHeader}>
                    <Text style={{ fontSize: 26 }}>{cfg.icon}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={s.sheetTitle}>{detailItem.name}</Text>
                      <Text style={s.sheetSub}>{detailItem.shop} · {detailItem.type}</Text>
                    </View>
                    <Text style={[s.badge, { color: cfg.color, borderColor: cfg.color }]}>{cfg.label}</Text>
                  </View>

                  <View style={s.grid}>
                    {[
                      ['⏰', 'Muddat',     detailItem.deadline,    cfg.color],
                      ['⚠️', 'Kritiklik',  detailItem.criticality, '#fff'],
                      ['🏭', 'Sex',         detailItem.shop,        '#fff'],
                      ['👥', "Mas'ullar",  detailItem.managers?.join(', ') || '—', '#00A3FF'],
                    ].map(([icon, label, val, color]) => (
                      <View key={label} style={s.detailBox}>
                        <Text style={{ fontSize: 18 }}>{icon}</Text>
                        <Text style={s.detailLabel}>{label}</Text>
                        <Text style={[s.detailVal, { color }]}>{val}</Text>
                      </View>
                    ))}
                  </View>

                  <TouchableOpacity style={s.closeBtn} onPress={() => setDetailItem(null)}>
                    <Text style={s.closeBtnText}>Yopish</Text>
                  </TouchableOpacity>
                </>
              );
            })()}
          </Pressable>
        </Pressable>
      </Modal>

    </View>
  );
}

const s = StyleSheet.create({
  root:         { flex: 1, backgroundColor: '#0A111F' },
  toolbar:      { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8, gap: 8 },
  filters:      { flexDirection: 'row', gap: 6, flex: 1, flexWrap: 'wrap' },
  fBtn:         { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, backgroundColor: '#16213E', borderWidth: 1, borderColor: '#1F2E54' },
  fBtnActive:   { backgroundColor: '#00A3FF', borderColor: '#00A3FF' },
  fText:        { color: '#888', fontSize: 11 },
  addBtn:       { backgroundColor: '#00A3FF', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  addBtnText:   { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  // Detail modal
  overlay:      { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet:        { backgroundColor: '#121B2E', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24, paddingBottom: 36 },
  handle:       { width: 40, height: 4, backgroundColor: '#1F2E54', borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  sheetHeader:  { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  sheetTitle:   { color: '#fff', fontSize: 16, fontWeight: '700' },
  sheetSub:     { color: '#888', fontSize: 12 },
  badge:        { borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, fontSize: 11, fontWeight: '600' },
  grid:         { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  detailBox:    { width: '47%', backgroundColor: '#0A111F', borderRadius: 10, padding: 12 },
  detailLabel:  { color: '#888', fontSize: 11, marginTop: 2 },
  detailVal:    { fontSize: 13, fontWeight: '600', marginTop: 2 },
  closeBtn:     { backgroundColor: '#1F2E54', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  closeBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});