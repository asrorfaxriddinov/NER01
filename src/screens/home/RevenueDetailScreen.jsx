// src/screens/RevenueDetailScreen.jsx
// Daromad tafsiloti — oylik grafik + tahlil

import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
} from 'react-native';
import { colors, spacing, radius } from '../../theme/theme';
import { revenueMonthly, strategicData } from '../../data/mockData';

export default function RevenueDetailScreen() {
  const maxVal = Math.max(...revenueMonthly.flatMap(d => [d.fact, d.plan]));
  const CHART_H = 120;

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>

      {/* Asosiy ko'rsatkich */}
      <View style={styles.heroCard}>
        <View>
          <Text style={styles.heroLabel}>Joriy oy daromad (fakt)</Text>
          <Text style={styles.heroValue}>{strategicData.revenue.fact}</Text>
          <Text style={styles.heroSub}>Plan: {strategicData.revenue.plan}</Text>
        </View>
        <View style={styles.heroRight}>
          <Text style={[styles.heroDiff, { color: colors.yellow }]}>-6.06%</Text>
          <Text style={styles.heroSubRight}>plandan farq</Text>
        </View>
      </View>

      {/* Oylik grafik */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📈 Oylik daromad (mlrd so'm)</Text>

        <View style={styles.barChart}>
          {revenueMonthly.map((item, i) => {
            const factH = (item.fact / maxVal) * CHART_H;
            const planH = (item.plan / maxVal) * CHART_H;
            return (
              <View key={i} style={styles.barGroup}>
                <View style={styles.barsRow}>
                  {/* Plan */}
                  <View style={[styles.bar, styles.planBar, { height: planH }]} />
                  {/* Fact */}
                  <View style={[
                    styles.bar,
                    { height: factH, backgroundColor: item.fact >= item.plan ? colors.green : colors.yellow },
                  ]} />
                </View>
                <Text style={styles.barLabel}>{item.month}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.cardBorder }]} />
            <Text style={styles.legendText}>Plan</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.green }]} />
            <Text style={styles.legendText}>Fakt (maqsadga yetgan)</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.yellow }]} />
            <Text style={styles.legendText}>Fakt (maqsad ostida)</Text>
          </View>
        </View>
      </View>

      {/* Jadval */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📋 Oylar bo'yicha tahlil</Text>
        <View style={styles.tableHeader}>
          <Text style={[styles.th, { flex: 1 }]}>Oy</Text>
          <Text style={styles.th}>Plan</Text>
          <Text style={styles.th}>Fakt</Text>
          <Text style={styles.th}>Farq</Text>
        </View>
        {revenueMonthly.map((row, i) => {
          const diff = row.fact - row.plan;
          return (
            <View key={i} style={styles.tableRow}>
              <Text style={[styles.td, { flex: 1, color: colors.text }]}>{row.month}</Text>
              <Text style={styles.td}>{row.plan} mlrd</Text>
              <Text style={[styles.td, { color: colors.text }]}>{row.fact} mlrd</Text>
              <Text style={[styles.td, { color: diff >= 0 ? colors.green : colors.yellow, fontWeight: '600' }]}>
                {diff >= 0 ? '+' : ''}{diff.toFixed(1)}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Tahlil */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>💡 Xulosa va tavsiyalar</Text>
        <AnalysisRow icon="📌" text="Dekabr rekordi: 13.1 mlrd — plan 97% bajarildi" color={colors.green} />
        <AnalysisRow icon="⚠️" text="Yanvar 11.5 mlrd: mavsumiy pasayish, -11.5% plandan" color={colors.yellow} />
        <AnalysisRow icon="📊" text="Fevral 12.4 mlrd: tiklanish boshlandi, ammo plan -6% oshib kelmadi" color={colors.yellow} />
        <AnalysisRow icon="🎯" text="Maqsad: Mart oyida 13+ mlrd yetkazish uchun Z-1041, Z-1038 o'z vaqtida yopilishi kerak" color={colors.accent} />
      </View>

    </ScrollView>
  );
}

function AnalysisRow({ icon, text, color }) {
  return (
    <View style={styles.analysisRow}>
      <Text style={styles.analysisIcon}>{icon}</Text>
      <Text style={[styles.analysisText, { color: color || colors.muted }]}>{text}</Text>
    </View>
  );
}

const CHART_H = 120;
const styles = StyleSheet.create({
  root:    { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: 40 },

  heroCard: {
    backgroundColor: '#1a2d1a',
    borderWidth: 1,
    borderColor: colors.green + '44',
    borderRadius: radius.md,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  heroLabel:    { color: colors.muted, fontSize: 12 },
  heroValue:    { color: colors.green, fontSize: 30, fontWeight: '800', marginVertical: 2 },
  heroSub:      { color: colors.muted, fontSize: 13 },
  heroRight:    { alignItems: 'flex-end' },
  heroDiff:     { fontSize: 24, fontWeight: '800' },
  heroSubRight: { color: colors.muted, fontSize: 11 },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: spacing.md,
  },
  cardTitle: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: spacing.md },

  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: CHART_H + 24,
    gap: 8,
    marginBottom: spacing.sm,
  },
  barGroup: { flex: 1, alignItems: 'center' },
  barsRow:  { flexDirection: 'row', alignItems: 'flex-end', gap: 3 },
  bar:      { width: 14, borderRadius: 3 },
  planBar:  { backgroundColor: colors.cardBorder },
  barLabel: { color: colors.muted, fontSize: 11, marginTop: 4 },

  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: 4 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot:  { width: 8, height: 8, borderRadius: 4 },
  legendText: { color: colors.muted, fontSize: 11 },

  tableHeader: { flexDirection: 'row', paddingBottom: 6, borderBottomWidth: 2, borderBottomColor: colors.cardBorder, marginBottom: 4 },
  th: { color: colors.muted, fontSize: 11, flex: 1.2, textAlign: 'center' },
  tableRow: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.cardBorder },
  td: { color: colors.muted, fontSize: 12, flex: 1.2, textAlign: 'center' },

  analysisRow: { flexDirection: 'row', gap: spacing.sm, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.cardBorder, alignItems: 'flex-start' },
  analysisIcon: { fontSize: 16, width: 22 },
  analysisText: { flex: 1, fontSize: 13, lineHeight: 19 },
});