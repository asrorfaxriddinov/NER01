// src/screens/OrderDetailScreen.jsx

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity,
} from 'react-native';
import { colors, spacing, radius } from '../../theme/theme';
import { orders, orderDetailTabs, getOrderDetail } from '../../data/mockData';

const STATUS_COLORS = { ok: colors.green, warn: colors.yellow, danger: colors.red };
const STATUS_BG     = { ok: '#1a3a1a', warn: '#3a3310', danger: '#3a1a1a' };

export default function OrderDetailScreen({ route }) {
  const { orderId } = route.params;
  const [activeTab, setActiveTab] = useState(0);

  const order  = orders.find(o => o.id === orderId);
  const detail = getOrderDetail(orderId);

  if (!order) return null;

  return (
    <View style={styles.root}>
      {/* Order header */}
      <View style={[styles.orderHeader, { backgroundColor: STATUS_BG[order.status] }]}>
        <View>
          <Text style={[styles.orderId, { color: STATUS_COLORS[order.status] }]}>{order.id}</Text>
          <Text style={styles.clientName}>{order.client} — {order.product}</Text>
        </View>
        <View style={styles.progressCircle}>
          <Text style={[styles.progressNum, { color: STATUS_COLORS[order.status] }]}>
            {order.progress}%
          </Text>
          <Text style={styles.progressSub}>bajarildi</Text>
        </View>
      </View>

      {/* Meta row */}
      <View style={styles.metaRow}>
        <MetaItem icon="📅" label="Muddat" value={order.deadline} warn={order.status === 'danger'} />
        <MetaItem icon="🏭" label="Sex"    value={order.shop} />
        <MetaItem icon="👤" label="Mas'ul" value={order.responsible.split(' ')[0]} />
        <MetaItem icon="💹" label="Margin" value={order.margin} warn={order.marginNum < 0} />
      </View>

      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll}>
        <View style={styles.tabsRow}>
          {orderDetailTabs.map((tab, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.tab, activeTab === i && styles.tabActive]}
              onPress={() => setActiveTab(i)}
            >
              <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Tab Content */}
      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 0 && <GeneralTab data={detail.general} order={order} />}
        {activeTab === 1 && <CalculationTab data={detail.calculation} />}
        {activeTab === 2 && <TimeNormsTab  data={detail.timeNorms} />}
        {activeTab === 3 && <LaborTab      data={detail.timeNorms} />}
        {activeTab === 4 && <MaterialsTab  data={detail.materials} />}
        {activeTab === 5 && <EnergyTabOrder />}
      </ScrollView>
    </View>
  );
}

// ── Sub-komponentlar ──────────────────────────────────────────────────────────

function MetaItem({ icon, label, value, warn }) {
  return (
    <View style={styles.metaItem}>
      <Text style={styles.metaIcon}>{icon}</Text>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={[styles.metaValue, warn && { color: colors.red }]}>{value}</Text>
    </View>
  );
}

function InfoRow({ label, value, highlight }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, highlight && { color: colors.accent }]}>{value}</Text>
    </View>
  );
}

function GeneralTab({ data, order }) {
  return (
    <View style={styles.tabCard}>
      <Text style={styles.tabCardTitle}>Asosiy ma'lumotlar</Text>
      <InfoRow label="Boshlanish sanasi" value={data.startDate} />
      <InfoRow label="Muddat"            value={data.deadline} />
      <InfoRow label="Murakkablik"       value={data.complexity} />
      <InfoRow label="Brigada"           value={data.brigadeSize} />
      <View style={styles.divider} />
      {/* Progress Bar */}
      <Text style={styles.progressLabel}>Bajarilish holati</Text>
      <View style={styles.bigProgressBg}>
        <View style={[styles.bigProgressFill, {
          width: `${order.progress}%`,
          backgroundColor: order.status === 'danger' ? colors.red
                         : order.status === 'warn'   ? colors.yellow
                         : colors.green,
        }]} />
      </View>
      <Text style={styles.progressCaption}>{order.progress}% — {order.remaining || 'Qoldi: '}</Text>
      <View style={styles.divider} />
      <Text style={styles.noteText}>📝 {data.notes}</Text>
    </View>
  );
}

function CalculationTab({ data }) {
  const items = [
    { label: 'Jami narx',     value: data.totalCost,    icon: '💰' },
    { label: 'Materiallar',   value: data.materialsCost, icon: '🔩' },
    { label: 'Mehnat haqi',   value: data.laborCost,     icon: '👷' },
    { label: 'Energiya',      value: data.energyCost,    icon: '⚡' },
    { label: 'Umumxarajatlar',value: data.overheads,     icon: '📋' },
    { label: 'Rejalangan foyda', value: data.plannedProfit, icon: '📈' },
  ];
  return (
    <View style={styles.tabCard}>
      <Text style={styles.tabCardTitle}>Kalkulyatsiya</Text>
      {items.map((item, i) => (
        <View key={i} style={[styles.calcRow, i === items.length - 1 && styles.calcRowLast]}>
          <Text style={styles.calcIcon}>{item.icon}</Text>
          <Text style={styles.calcLabel}>{item.label}</Text>
          <Text style={[styles.calcValue,
            item.label.includes('foyda') && { color: colors.green, fontWeight: '700' }
          ]}>{item.value}</Text>
        </View>
      ))}
    </View>
  );
}

function TimeNormsTab({ data }) {
  return (
    <View style={styles.tabCard}>
      <Text style={styles.tabCardTitle}>Vaqt normalari</Text>
      <View style={styles.tableHeader}>
        <Text style={[styles.th, { flex: 2 }]}>Operatsiya</Text>
        <Text style={styles.th}>Norma</Text>
        <Text style={styles.th}>Haqiqiy</Text>
        <Text style={styles.th}>Og'ish</Text>
      </View>
      {data.map((row, i) => (
        <View key={i} style={styles.tableRow}>
          <Text style={[styles.td, { flex: 2 }]}>{row.operation}</Text>
          <Text style={styles.td}>{row.norm}</Text>
          <Text style={[styles.td, row.actual === '—' && { color: colors.muted }]}>{row.actual}</Text>
          <Text style={[styles.td, {
            color: row.deviation.startsWith('+') ? colors.red
                 : row.deviation.startsWith('-') ? colors.green
                 : colors.muted,
          }]}>{row.deviation}</Text>
        </View>
      ))}
    </View>
  );
}

function LaborTab({ data }) {
  return (
    <View style={styles.tabCard}>
      <Text style={styles.tabCardTitle}>Haqiqiy mehnat sarfi</Text>
      {data.map((row, i) => (
        <View key={i} style={styles.laborCard}>
          <Text style={styles.laborOp}>{row.operation}</Text>
          <View style={styles.laborRow}>
            <Text style={styles.laborLabel}>Bajarildi:</Text>
            <Text style={[styles.laborValue, { color: row.actual === '—' ? colors.muted : colors.text }]}>
              {row.actual || '—'}
            </Text>
          </View>
        </View>
      ))}
      <Text style={styles.noteText}>📌 Batafsil soatlab hisobot yoqish uchun "Hisobot" bo'limiga o'ting.</Text>
    </View>
  );
}

function MaterialsTab({ data }) {
  const statusColors = { ok: colors.green, warn: colors.yellow, danger: colors.red };
  return (
    <View style={styles.tabCard}>
      <Text style={styles.tabCardTitle}>Materiallar holati</Text>
      {data.map((item, i) => (
        <View key={i} style={styles.materialRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.materialName}>{item.name}</Text>
            <Text style={styles.materialSub}>Plan: {item.planned} | Fakt: {item.actual}</Text>
          </View>
          <View style={[styles.materialStatus, { borderColor: statusColors[item.status] }]}>
            <Text style={[styles.materialStatusText, { color: statusColors[item.status] }]}>
              {item.status === 'ok' ? 'Norma' : 'Ortiq'}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function EnergyTabOrder() {
  return (
    <View style={styles.tabCard}>
      <Text style={styles.tabCardTitle}>Buyurtma energiya sarfi</Text>
      <View style={styles.energyStatRow}>
        <EnergyStatBox icon="⚡" label="Jami sarflangan" value="280 kWh" />
        <EnergyStatBox icon="💰" label="Qiymati"        value="1.12 mln" />
      </View>
      <View style={styles.energyStatRow}>
        <EnergyStatBox icon="🔌" label="Quvvat (o'rt.)" value="14 kWt" />
        <EnergyStatBox icon="📊" label="Normaga nisbat" value="+8%" warn />
      </View>
      <Text style={styles.noteText}>📝 Energiya sarfi umumiy zavod hisobidan hisoblangan.</Text>
    </View>
  );
}

function EnergyStatBox({ icon, label, value, warn }) {
  return (
    <View style={styles.energyBox}>
      <Text style={styles.energyBoxIcon}>{icon}</Text>
      <Text style={styles.energyBoxLabel}>{label}</Text>
      <Text style={[styles.energyBoxValue, warn && { color: colors.yellow }]}>{value}</Text>
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },

  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  orderId:     { fontSize: 20, fontWeight: '800', letterSpacing: 1 },
  clientName:  { color: colors.muted, fontSize: 13, marginTop: 2 },
  progressCircle: { alignItems: 'center' },
  progressNum: { fontSize: 22, fontWeight: '800' },
  progressSub: { color: colors.muted, fontSize: 11 },

  metaRow: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  metaItem:  { flex: 1, alignItems: 'center', paddingVertical: spacing.sm + 2 },
  metaIcon:  { fontSize: 16 },
  metaLabel: { color: colors.muted, fontSize: 10, marginTop: 2 },
  metaValue: { color: colors.text, fontSize: 12, fontWeight: '600', marginTop: 2 },

  tabsScroll: { maxHeight: 44, borderBottomWidth: 1, borderBottomColor: colors.cardBorder },
  tabsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    paddingVertical: 8,
  },
  tab: {
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  tabActive:     { backgroundColor: colors.accent, borderColor: colors.accent },
  tabText:       { color: colors.muted, fontSize: 12 },
  tabTextActive: { color: '#000', fontWeight: '600' },

  content:     { padding: spacing.lg, paddingBottom: 40 },
  tabCard:     { backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.md, borderWidth: 1, borderColor: colors.cardBorder },
  tabCardTitle:{ color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: spacing.md },

  infoRow:   { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: colors.cardBorder },
  infoLabel: { color: colors.muted, fontSize: 13 },
  infoValue: { color: colors.text, fontSize: 13, fontWeight: '500' },

  divider: { height: 1, backgroundColor: colors.cardBorder, marginVertical: spacing.md },
  progressLabel: { color: colors.muted, fontSize: 12, marginBottom: 6 },
  bigProgressBg: { height: 10, backgroundColor: colors.cardBorder, borderRadius: 5, overflow: 'hidden', marginBottom: 4 },
  bigProgressFill: { height: 10, borderRadius: 5 },
  progressCaption: { color: colors.muted, fontSize: 12 },
  noteText: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: spacing.sm },

  calcRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: colors.cardBorder, gap: spacing.sm },
  calcRowLast: { borderBottomWidth: 0 },
  calcIcon:  { fontSize: 16, width: 24 },
  calcLabel: { color: colors.muted, fontSize: 13, flex: 1 },
  calcValue: { color: colors.text, fontSize: 13, fontWeight: '500' },

  tableHeader: { flexDirection: 'row', paddingBottom: 6, borderBottomWidth: 2, borderBottomColor: colors.cardBorder, marginBottom: 4 },
  th: { color: colors.muted, fontSize: 11, flex: 1, textAlign: 'center' },
  tableRow: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.cardBorder },
  td: { color: colors.text, fontSize: 12, flex: 1, textAlign: 'center' },

  laborCard: { backgroundColor: colors.bg, borderRadius: radius.sm, padding: spacing.sm + 2, marginBottom: 8 },
  laborOp:   { color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 4 },
  laborRow:  { flexDirection: 'row', gap: spacing.sm },
  laborLabel:{ color: colors.muted, fontSize: 12 },
  laborValue:{ color: colors.text, fontSize: 12 },

  materialRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.cardBorder, gap: spacing.sm },
  materialName: { color: colors.text, fontSize: 13 },
  materialSub:  { color: colors.muted, fontSize: 11, marginTop: 2 },
  materialStatus: { borderWidth: 1, borderRadius: radius.sm, paddingHorizontal: 8, paddingVertical: 3 },
  materialStatusText: { fontSize: 11, fontWeight: '600' },

  energyStatRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
  energyBox: { flex: 1, backgroundColor: colors.bg, borderRadius: radius.sm, padding: spacing.sm + 2, alignItems: 'center' },
  energyBoxIcon: { fontSize: 20 },
  energyBoxLabel: { color: colors.muted, fontSize: 11, marginTop: 2 },
  energyBoxValue: { color: colors.text, fontSize: 15, fontWeight: '700', marginTop: 2 },
});