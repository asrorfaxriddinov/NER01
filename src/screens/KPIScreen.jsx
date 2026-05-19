// src/screens/KPIScreen.jsx

import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme/theme';
import { kpiData } from '../data/mockData';
import Header from '../components/layout/Header';
import KpiBar from '../components/common/KpiBar';

export default function KPIScreen() {
  return (
    <View style={styles.root}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>

        <Text style={styles.sectionLabel}>RAHBARLAR KPI REYTINGI</Text>
        {kpiData.map((item, i) => {
          const scoreColor =
            item.score >= 90 ? colors.green : item.score >= 80 ? colors.yellow : colors.red;
          return (
            <View key={i} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.cardLeft}>
                  <View style={styles.rankBadge}>
                    <Text style={styles.rankText}>{i + 1}</Text>
                  </View>
                  <View>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.role}>{item.role}</Text>
                  </View>
                </View>
                <Text style={[styles.score, { color: scoreColor }]}>{item.score}%</Text>
              </View>
              <View style={styles.barRow}>
                <KpiBar score={item.score} />
              </View>
            </View>
          );
        })}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 20 },
  sectionLabel: {
    color: colors.muted,
    fontSize: 11,
    letterSpacing: 1,
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm + 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  rankBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: { color: colors.accent, fontWeight: '800', fontSize: 13 },
  name: { color: colors.text, fontWeight: '600', fontSize: 13 },
  role: { color: colors.muted, fontSize: 11, marginTop: 2 },
  score: { fontSize: 18, fontWeight: '800' },
  barRow: { flexDirection: 'row' },
});
