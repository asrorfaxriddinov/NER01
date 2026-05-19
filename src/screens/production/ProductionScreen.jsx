// src/screens/production/ProductionScreen.jsx
// Asosiy entry point — faqat 2 ta bo'lim kartochkasini ko'rsatadi
// Har bir kartochkaga bosganda tegishli bo'lim screeni ochiladi

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../../theme/theme';
import Header from '../../components/layout/Header';
import DeptSelectorCard from './components/DeptSelectorCard';
import { plataMockData, dvigatelMockData } from './data/productionMockData';

// Bo'limlar konfiguratsiyasi — rang, ikonka, nom
const DEPT_CONFIG = {
  plata: {
    icon: '🔲',
    title: 'Elektrotexnika va elektronika',
    // subtitle: 'bu yerga buror qo'shimcha malumot kiritsa bo'ladi',
    color: '#3b82f6',
    screen: 'PlataScreen',
  },
  dvigatel: {
    icon: '⚙️',
    title: 'Elektrodvigatellar ishlab chiqarish va ta\'mirlash sohasi',
    // subtitle: 'bu yerga buror qo'shimcha malumot kiritsa bo'ladi',
    color: '#a855f7',
    screen: 'DvigatelScreen',
  },
};

export default function ProductionScreen({ navigation }) {
  // Umumiy statistika
  const allOrders = [
    ...plataMockData.production,
    ...plataMockData.repair,
    ...dvigatelMockData.production,
    ...dvigatelMockData.repair,
  ];
  const totalCount  = allOrders.length;
  const dangerCount = allOrders.filter(o => o.status === 'danger').length;
  const warnCount   = allOrders.filter(o => o.status === 'warn').length;

  return (
    <View style={styles.root}>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Page title */}
        <Text style={styles.pageTitle}>Bizda hozirda mavjud ishlab chiqarish tarmoqlari</Text>
        <Text style={styles.pageSubtitle}>Bo'limni tanlang</Text>

        {/* Global summary */}
        <View style={styles.globalRow}>
          <View style={styles.globalChip}>
            <Text style={styles.globalNum}>{totalCount}</Text>
            <Text style={styles.globalLabel}>Jami zakaz</Text>
          </View>
          <View style={[styles.globalChip, { borderColor: '#f59e0b33' }]}>
            <Text style={[styles.globalNum, { color: '#f59e0b' }]}>{warnCount}</Text>
            <Text style={styles.globalLabel}>Diqqat</Text>
          </View>
          <View style={[styles.globalChip, { borderColor: '#ef444433' }]}>
            <Text style={[styles.globalNum, { color: '#ef4444' }]}>{dangerCount}</Text>
            <Text style={styles.globalLabel}>Kechikkan</Text>
          </View>
        </View>

        {/* Department selector cards */}
        <DeptSelectorCard
          config={DEPT_CONFIG.plata}
          orders={plataMockData}
          onPress={() => navigation.navigate('PlataScreen')}
        />
        <DeptSelectorCard
          config={DEPT_CONFIG.dvigatel}
          orders={dvigatelMockData}
          onPress={() => navigation.navigate('DvigatelScreen')}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg || '#0d1117' },
  content: { padding: spacing.lg || 16, paddingBottom: 40 },
  pageTitle: {
    color: colors.text || '#f1f5f9',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 2,
  },
  pageSubtitle: {
    color: colors.muted || '#64748b',
    fontSize: 13,
    marginBottom: spacing.lg || 16,
  },
  globalRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: spacing.lg || 16,
  },
  globalChip: {
    flex: 1,
    backgroundColor: colors.card || '#111827',
    borderWidth: 1,
    borderColor: colors.cardBorder || '#1e2d3d',
    borderRadius: radius.md || 10,
    padding: 12,
    alignItems: 'center',
  },
  globalNum: {
    color: colors.accent || '#38bdf8',
    fontSize: 20,
    fontWeight: '800',
  },
  globalLabel: {
    color: colors.muted || '#64748b',
    fontSize: 10,
    marginTop: 2,
  },
}); 