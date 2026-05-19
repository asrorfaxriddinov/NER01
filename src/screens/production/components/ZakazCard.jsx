// src/screens/production/components/ZakazCard.jsx
// Umumiy zakaz kartochkasi — Plata va Dvigatel bo'limlarida ishlatiladi

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../../../theme/theme';
import { STATUS_CONFIG } from '../data/productionMockData';

export default function ZakazCard({ order }) {
  const st = STATUS_CONFIG[order.status] || STATUS_CONFIG.ok;

  const progressColor =
    order.progress >= 70 ? '#22c55e'
    : order.progress >= 40 ? '#f59e0b'
    : '#ef4444';

  const borderColor =
    order.deadlineDays === 0 ? '#ef444455'
    : order.deadlineDays <= 2 ? '#ef444433'
    : order.deadlineDays <= 4 ? '#f59e0b33'
    : colors.cardBorder || '#1e2d3d';

  const deadlineColor =
    order.deadlineDays === 0 ? '#ef4444'
    : order.deadlineDays <= 2 ? '#ef4444'
    : order.deadlineDays <= 4 ? '#f59e0b'
    : colors.muted || '#64748b';

  return (
    <View style={[styles.card, { borderColor }]}>
      {/* Top row: ID + mijoz | Status badge */}
      <View style={styles.topRow}>
        <View style={styles.left}>
          <Text style={styles.orderId}>{order.id}</Text>
          <Text style={styles.client}>{order.client}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: st.color + '18', borderColor: st.color + '44' }]}>
          <View style={[styles.dot, { backgroundColor: st.color }]} />
          <Text style={[styles.statusText, { color: st.color }]}>{st.label}</Text>
        </View>
      </View>

      {/* Meta: miqdor + xodim */}
      <View style={styles.metaRow}>
        <Text style={styles.meta}>📦 {order.quantity} {order.unit}</Text>
        <Text style={styles.meta}>👤 {order.assignee}</Text>
      </View>

      {/* Progress */}
      <View style={styles.progressSection}>
        <View style={styles.progressLabels}>
          <Text style={styles.progressNum}>{order.progress}% tayyor</Text>
          <View style={styles.deadlineRow}>
            <Text style={styles.clockIcon}>⏱</Text>
            <Text style={[styles.deadline, { color: deadlineColor }]}>
              {order.deadlineDays === 0 ? 'Bugun tugaydi!' : `${order.deadline} qoldi`}
            </Text>
          </View>
        </View>
        <View style={styles.track}>
          <View
            style={[
              styles.fill,
              { width: `${order.progress}%`, backgroundColor: progressColor },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card || '#111827',
    borderWidth: 1,
    borderRadius: radius.lg || 14,
    padding: spacing.md || 14,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  left: { flex: 1, marginRight: 10 },
  orderId: {
    color: colors.accent || '#38bdf8',
    fontWeight: '700',
    fontSize: 14,
  },
  client: {
    color: colors.muted || '#64748b',
    fontSize: 12,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 11, fontWeight: '600' },
  metaRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 8,
    marginBottom: 2,
  },
  meta: {
    color: colors.muted || '#64748b',
    fontSize: 11,
  },
  progressSection: { marginTop: 8 },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressNum: {
    color: colors.text || '#f1f5f9',
    fontSize: 12,
    fontWeight: '700',
  },
  deadlineRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  clockIcon: { fontSize: 11 },
  deadline: { fontSize: 12, fontWeight: '600' },
  track: {
    backgroundColor: '#1a2535',
    borderRadius: 4,
    height: 6,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 4 },
});