// src/screens/production/plata/PlataScreen.jsx
// Plata bo'limi — ichida 2 tab: Ishlab chiqarish | Remont

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../../../theme/theme';
import { plataMockData } from '../data/productionMockData';
import ZakazCard from '../components/ZakazCard';

const DEPT_COLOR = '#3b82f6'; // Ko'k — Plata uchun

const TABS = [
  { key: 'production', label: '🏭 Ishlab chiqarish' },
  { key: 'repair',     label: '🔧 Remont' },
];

export default function PlataScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('production');

  const orders = plataMockData[activeTab] || [];
  const allOrders = [...plataMockData.production, ...plataMockData.repair];
  const dangerCount = allOrders.filter(o => o.status === 'danger').length;

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>🔲 Elektrotexnika va elektronika</Text>
        </View>
        {dangerCount > 0 && (
          <View style={styles.alertBadge}>
            <Text style={styles.alertText}>{dangerCount} ⚠️</Text>
          </View>
        )}
      </View>

      {/* Summary chips */}
      <View style={styles.summaryRow}>
        <View style={[styles.chip, { borderColor: DEPT_COLOR + '55' }]}>
          <Text style={[styles.chipNum, { color: DEPT_COLOR }]}>
            {plataMockData.production.length}
          </Text>
          <Text style={styles.chipLabel}>Ishlab chiqarish</Text>
        </View>
        <View style={[styles.chip, { borderColor: '#f59e0b55' }]}>
          <Text style={[styles.chipNum, { color: '#f59e0b' }]}>
            {plataMockData.repair.length}
          </Text>
          <Text style={styles.chipLabel}>Remont</Text>
        </View>
        <View style={[styles.chip, { borderColor: '#ef444455' }]}>
          <Text style={[styles.chipNum, { color: '#ef4444' }]}>{dangerCount}</Text>
          <Text style={styles.chipLabel}>Kechikkan</Text>
        </View>
      </View>

      {/* Tab bar */}
      <View style={styles.tabBar}>
        {TABS.map(tab => {
          const isActive = activeTab === tab.key;
          const count = plataMockData[tab.key].length;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[
                styles.tabBtn,
                isActive && { borderBottomColor: DEPT_COLOR, borderBottomWidth: 2 },
              ]}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabLabel, isActive && { color: DEPT_COLOR }]}>
                {tab.label}
              </Text>
              <View
                style={[
                  styles.countBadge,
                  isActive && { backgroundColor: DEPT_COLOR + '22' },
                ]}
              >
                <Text
                  style={[
                    styles.countText,
                    { color: isActive ? DEPT_COLOR : colors.muted || '#64748b' },
                  ]}
                >
                  {count}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Orders list */}
      <ScrollView contentContainerStyle={styles.list}>
        {orders.length === 0 ? (
          <Text style={styles.empty}>Zakaz mavjud emas</Text>
        ) : (
          orders.map(order => <ZakazCard key={order.id} order={order} />)
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg || '#0d1117' },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card || '#111827',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder || '#1e2d3d',
  },
  backBtn: { marginRight: 12, padding: 4 },
  backArrow: { color: colors.accent || '#38bdf8', fontSize: 22 },
  headerCenter: { flex: 1 },
  headerTitle: { color: colors.text || '#f1f5f9', fontSize: 17, fontWeight: '700' },
  alertBadge: {
    backgroundColor: '#ef444422',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  alertText: { color: '#ef4444', fontSize: 12, fontWeight: '700' },

  // Summary
  summaryRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.card || '#111827',
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder || '#1e2d3d',
  },
  chip: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    backgroundColor: colors.bg || '#0d1117',
  },
  chipNum: { fontSize: 18, fontWeight: '800' },
  chipLabel: { color: colors.muted || '#64748b', fontSize: 9, marginTop: 2 },

  // Tabs
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.card || '#111827',
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder || '#1e2d3d',
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 6,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabLabel: { color: colors.muted || '#64748b', fontSize: 13, fontWeight: '600' },
  countBadge: {
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
    backgroundColor: '#1a2535',
  },
  countText: { fontSize: 11, fontWeight: '700' },

  // List
  list: { padding: 16, paddingBottom: 40 },
  empty: {
    color: colors.muted || '#64748b',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
  },
});