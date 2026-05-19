// src/screens/production/components/DeptSelectorCard.jsx
// ProductionScreen da ko'rinadigan bo'lim tanlash kartochkasi

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../../../theme/theme';

export default function DeptSelectorCard({ config, orders, onPress }) {
  // orders = { production: [...], repair: [...] }
  const allOrders = [...orders.production, ...orders.repair];
  const totalCount   = allOrders.length;
  const dangerCount  = allOrders.filter(o => o.status === 'danger').length;
  const avgProgress  = totalCount > 0
    ? Math.round(allOrders.reduce((s, o) => s + o.progress, 0) / totalCount)
    : 0;

  return (
    <TouchableOpacity
      style={[styles.card, { borderColor: config.color + '44', backgroundColor: config.color + '0d' }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* Title row */}
      <View style={styles.titleRow}>
        <Text style={styles.icon}>{config.icon}</Text>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: config.color }]}>{config.title}</Text>
          <Text style={styles.subtitle}>{config.subtitle}</Text>
        </View>
        <Text style={[styles.arrow, { color: config.color }]}>›</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={[styles.statNum, { color: config.color }]}>{totalCount}</Text>
          <Text style={styles.statLabel}>Jami zakaz</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={[styles.statNum, { color: '#ef4444' }]}>{dangerCount}</Text>
          <Text style={styles.statLabel}>Kechikkan</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={[styles.statNum, { color: '#22c55e' }]}>{avgProgress}%</Text>
          <Text style={styles.statLabel}>O'rtacha tayyor</Text>
        </View>
      </View>

      {/* Mini progress bar */}
      <View style={styles.miniTrack}>
        <View
          style={[
            styles.miniFill,
            { width: `${avgProgress}%`, backgroundColor: config.color },
          ]}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.lg || 14,
    padding: spacing.md || 14,
    marginBottom: spacing.md || 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  icon: { fontSize: 28, marginRight: 12 },
  title: { fontSize: 18, fontWeight: '800' },
  subtitle: { color: colors.muted || '#64748b', fontSize: 12, marginTop: 2 },
  arrow: { fontSize: 24, fontWeight: '300' },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stat: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 18, fontWeight: '700' },
  statLabel: { color: colors.muted || '#64748b', fontSize: 10, marginTop: 2 },
  divider: {
    width: 1,
    height: 32,
    backgroundColor: colors.cardBorder || '#1e2d3d',
  },
  miniTrack: {
    height: 4,
    backgroundColor: '#1a2535',
    borderRadius: 2,
    overflow: 'hidden',
  },
  miniFill: { height: '100%', borderRadius: 2 },
});