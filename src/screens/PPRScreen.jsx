// src/screens/PPRScreen.jsx

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, Modal, Pressable,
} from 'react-native';
import { colors, spacing, radius } from '../theme/theme';
import { pprEquipment, pprStats } from '../data/mockData';

const STATUS_CONFIG = {
  overdue: { color: colors.red,    bg: '#3a1a1a', label: 'Kechikkan',    icon: '🔴' },
  danger:  { color: colors.red,    bg: '#3a1a1a', label: 'Bugun!',        icon: '🚨' },
  warn:    { color: colors.yellow, bg: '#3a3310', label: 'Yaqin',         icon: '⚠️' },
  ok:      { color: colors.green,  bg: '#1a3a1a', label: 'Normal',        icon: '✅' },
};

export default function PPRScreen() {
  const [selectedEquip, setSelectedEquip] = useState(null);
  const [filterStatus, setFilterStatus] = useState('Hammasi');

  const filters = ['Hammasi', 'overdue', 'danger', 'warn', 'ok'];
  const filterLabels = { Hammasi: 'Barchasi', overdue: 'Kechikkan', danger: 'Kritik', warn: 'Diqqat', ok: 'Normal' };

  const filtered = filterStatus === 'Hammasi'
    ? pprEquipment
    : pprEquipment.filter(e => e.status === filterStatus);

  return (
    <View style={styles.root}>
      {/* Stats */}
      <View style={styles.statsRow}>
        <StatBox value={`${pprStats.done}/${pprStats.total}`} label="Bajarildi"   color={colors.green} />
        <StatBox value={pprStats.overdue}  label="Kechikkan"  color={colors.red} />
        <StatBox value={pprStats.danger}   label="Kritik"     color={colors.red} />
        <StatBox value={`${pprStats.executionPercent}%`} label="Ijro"  color={colors.accent} />
      </View>

      {/* Progress */}
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>Umumiy ijro</Text>
          <Text style={[styles.progressPct, { color: colors.accent }]}>{pprStats.executionPercent}%</Text>
        </View>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${pprStats.executionPercent}%` }]} />
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filterRow}>
        {filters.map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filterStatus === f && styles.filterBtnActive]}
            onPress={() => setFilterStatus(f)}
          >
            <Text style={[styles.filterText, filterStatus === f && { color: colors.text }]}>
              {filterLabels[f]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const cfg = STATUS_CONFIG[item.status];
          return (
            <TouchableOpacity
              style={[styles.card, { backgroundColor: cfg.bg, borderColor: cfg.color + '44' }]}
              onPress={() => setSelectedEquip(item)}
              activeOpacity={0.75}
            >
              <View style={styles.cardLeft}>
                <Text style={styles.equipIcon}>{cfg.icon}</Text>
              </View>
              <View style={styles.cardMid}>
                <Text style={styles.equipName}>{item.name}</Text>
                <Text style={styles.equipShop}>{item.shop} · {item.type}</Text>
                <Text style={[styles.equipNext, { color: cfg.color }]}>{item.next}</Text>
              </View>
              <View style={styles.cardRight}>
                <View style={[styles.statusBadge, { borderColor: cfg.color }]}>
                  <Text style={[styles.statusBadgeText, { color: cfg.color }]}>{cfg.label}</Text>
                </View>
                <Text style={styles.criticalityText}>{item.criticality}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* Equipment Detail Modal */}
      <Modal
        visible={!!selectedEquip}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedEquip(null)}
      >
        <Pressable style={styles.overlay} onPress={() => setSelectedEquip(null)}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <View style={styles.handle} />

            {selectedEquip && (() => {
              const cfg = STATUS_CONFIG[selectedEquip.status];
              return (
                <>
                  <View style={styles.sheetHeader}>
                    <Text style={styles.sheetIcon}>{cfg.icon}</Text>
                    <View>
                      <Text style={styles.sheetTitle}>{selectedEquip.name}</Text>
                      <Text style={styles.sheetSub}>{selectedEquip.shop} · {selectedEquip.type}</Text>
                    </View>
                    <View style={[styles.statusBadge, { borderColor: cfg.color, marginLeft: 'auto' }]}>
                      <Text style={[styles.statusBadgeText, { color: cfg.color }]}>{cfg.label}</Text>
                    </View>
                  </View>

                  <View style={styles.detailGrid}>
                    <DetailBox icon="⏰" label="Keyingi PPR"       value={selectedEquip.next}    color={cfg.color} />
                    <DetailBox icon="📅" label="Oxirgi PPR"        value={selectedEquip.lastPPR} color={colors.muted} />
                    <DetailBox icon="⚠️" label="Kritiklik darajasi" value={selectedEquip.criticality} color={colors.text} />
                    <DetailBox icon="🏭" label="Sex"               value={selectedEquip.shop}    color={colors.text} />
                  </View>

                  <Text style={styles.actionsLabel}>HARAKATLAR</Text>
                  {['PPR bajarildi deb belgilash', "Mexanikka topshiriq berish", 'PPR sanasini qayta belgilash'].map((a, i) => (
                    <TouchableOpacity key={i} style={styles.actionBtn}>
                      <Text style={styles.actionText}>{a}</Text>
                      <Text style={{ color: colors.muted }}>›</Text>
                    </TouchableOpacity>
                  ))}
                </>
              );
            })()}

            <TouchableOpacity style={styles.closeBtn} onPress={() => setSelectedEquip(null)}>
              <Text style={styles.closeBtnText}>Yopish</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function StatBox({ value, label, color }) {
  return (
    <View style={styles.statBox}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function DetailBox({ icon, label, value, color }) {
  return (
    <View style={styles.detailBox}>
      <Text style={styles.detailIcon}>{icon}</Text>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={[styles.detailValue, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },

  statsRow: {
    flexDirection: 'row',
    padding: spacing.md,
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  statBox:   { flex: 1, backgroundColor: colors.card, borderRadius: radius.md, padding: 10, alignItems: 'center', borderWidth: 1, borderColor: colors.cardBorder },
  statValue: { fontSize: 18, fontWeight: '800' },
  statLabel: { color: colors.muted, fontSize: 10, marginTop: 2 },

  progressSection: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.cardBorder },
  progressHeader:  { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressTitle:   { color: colors.muted, fontSize: 13 },
  progressPct:     { fontSize: 13, fontWeight: '700' },
  progressBg:      { height: 8, backgroundColor: colors.cardBorder, borderRadius: 4, overflow: 'hidden' },
  progressFill:    { height: 8, backgroundColor: colors.accent, borderRadius: 4 },

  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  filterBtn: {
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: radius.sm,
    backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.cardBorder,
  },
  filterBtnActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  filterText:      { color: colors.muted, fontSize: 11 },

  list: { paddingHorizontal: spacing.md, paddingBottom: 30 },
  card: {
    flexDirection: 'row',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    gap: spacing.sm,
    alignItems: 'center',
  },
  cardLeft:  { width: 30, alignItems: 'center' },
  cardMid:   { flex: 1, gap: 2 },
  cardRight: { alignItems: 'flex-end', gap: 4 },
  equipIcon: { fontSize: 22 },
  equipName: { color: colors.text, fontSize: 14, fontWeight: '600' },
  equipShop: { color: colors.muted, fontSize: 12 },
  equipNext: { fontSize: 12, fontWeight: '600' },
  statusBadge: { borderWidth: 1, borderRadius: radius.sm, paddingHorizontal: 8, paddingVertical: 3 },
  statusBadgeText: { fontSize: 11, fontWeight: '600' },
  criticalityText: { color: colors.muted, fontSize: 10 },

  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: spacing.lg, paddingBottom: 36 },
  handle: { width: 40, height: 4, backgroundColor: colors.cardBorder, borderRadius: 2, alignSelf: 'center', marginBottom: spacing.md },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md },
  sheetIcon:   { fontSize: 28 },
  sheetTitle:  { color: colors.text, fontSize: 16, fontWeight: '700' },
  sheetSub:    { color: colors.muted, fontSize: 12 },
  detailGrid:  { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  detailBox:   { width: '47%', backgroundColor: colors.bg, borderRadius: radius.sm, padding: spacing.sm + 2 },
  detailIcon:  { fontSize: 18 },
  detailLabel: { color: colors.muted, fontSize: 11, marginTop: 2 },
  detailValue: { fontSize: 13, fontWeight: '600', marginTop: 2 },
  actionsLabel:{ color: colors.muted, fontSize: 11, letterSpacing: 1, marginBottom: spacing.sm },
  actionBtn: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.cardBorder,
  },
  actionText: { color: colors.accent, fontSize: 14 },
  closeBtn: { marginTop: spacing.lg, backgroundColor: colors.cardBorder, borderRadius: radius.md, paddingVertical: 12, alignItems: 'center' },
  closeBtnText: { color: colors.text, fontSize: 14, fontWeight: '600' },
});