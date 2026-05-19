// src/screens/EnergyScreen.jsx
// Energiya monitoringi ekrani — grafik va statistika
// Push notification orqali Sexlar tabiga o'tish qo'llab-quvvatlanadi

import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Dimensions,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { colors, spacing, radius } from '../theme/theme';
import { energyData } from '../data/mockData';

const SCREEN_W = Dimensions.get('window').width;
const BAR_CHART_H = 80;

export default function EnergyScreen() {
  const route = useRoute();
  const [activeTab, setActiveTab] = useState('Umumiy');
  const tabs = ['Umumiy', 'Yuklama', 'SES', 'Sexlar'];

  // ── Push notification dan kelgan tab va ma'lumotlar ──────────────────────
  useEffect(() => {
    if (route.params?.tab) {
      setActiveTab(route.params.tab); // masalan: "Sexlar"
    }
  }, [route.params]);

  return (
    <View style={styles.root}>
      {/* Push dan kelgan ogohlantirish banner */}
      {route.params?.sex && (
        <View style={styles.alertBanner}>
          <Text style={styles.alertText}>
            ⚡ {route.params.sex}-sex: {route.params.sarf} kW — juda yuqori!
          </Text>
        </View>
      )}

      {/* Tabs */}
      <View style={styles.tabsRow}>
        {tabs.map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, activeTab === t && styles.tabActive]}
            onPress={() => setActiveTab(t)}
          >
            <Text style={[styles.tabText, activeTab === t && styles.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'Umumiy'  && <UmumiyTab />}
        {activeTab === 'Yuklama' && <YuklamaTab />}
        {activeTab === 'SES'     && <SESTab />}
        {activeTab === 'Sexlar'  && <SexlarTab highlightSex={route.params?.sex} />}
      </ScrollView>
    </View>
  );
}

// ── UMUMIY ───────────────────────────────────────────────────────────────────
function UmumiyTab() {
  const stats = [
    { icon: '⚡', label: 'Jami iste\'mol', value: energyData.totalConsumption, sub: 'bugun' },
    { icon: '🌞', label: 'SES ishlab chiqardi', value: energyData.solarProduction, sub: 'bugun' },
    { icon: '📊', label: 'Qoplash darajasi', value: `${energyData.coveragePercent}%`, sub: 'solar' },
    { icon: '🔥', label: 'Cho\'qqi quvvat', value: energyData.peakLoad, sub: '11:00 da' },
    { icon: '💰', label: 'Kunlik xarajat', value: energyData.dailyCost, sub: 'so\'m' },
    { icon: '🌿', label: 'CO₂ tejaldi', value: energyData.co2Saved, sub: 'solar orqali' },
  ];

  return (
    <>
      <View style={styles.statsGrid}>
        {stats.map(s => (
          <View key={s.label} style={styles.statBox}>
            <Text style={styles.statIcon}>{s.icon}</Text>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
            <Text style={styles.statSub}>{s.sub}</Text>
          </View>
        ))}
      </View>

      <View style={styles.analysisCard}>
        <Text style={styles.cardTitle}>📋 Tahlil</Text>
        <AnalysisRow icon="🟢" text="SES 16% qoplash — maqsad 20%" />
        <AnalysisRow icon="🟡" text="Cho'qqi quvvat kunduz 11-13 soatda" />
        <AnalysisRow icon="🔴" text="1 ta avaria qayd etilgan — tekshiruv kerak" />
        <AnalysisRow icon="✅" text={`PPR bajarilishi: ${energyData.pprExecution}`} />
      </View>
    </>
  );
}

function AnalysisRow({ icon, text }) {
  return (
    <View style={styles.analysisRow}>
      <Text>{icon}</Text>
      <Text style={styles.analysisText}>{text}</Text>
    </View>
  );
}

// ── YUKLAMA ──────────────────────────────────────────────────────────────────
function YuklamaTab() {
  const maxLoad = Math.max(...energyData.hourlyLoad);
  const hours = energyData.hourlyLoad;

  return (
    <>
      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>⚡ 24 soatlik yuklama grafigi (kWt)</Text>
        <View style={styles.barChart}>
          {hours.map((val, i) => {
            const h = (val / maxLoad) * BAR_CHART_H;
            const isHigh = val >= 90;
            const isMed  = val >= 70 && val < 90;
            return (
              <View key={i} style={styles.barCol}>
                <View style={[
                  styles.bar,
                  { height: h, backgroundColor: isHigh ? colors.red : isMed ? colors.yellow : colors.green },
                ]} />
                {(i % 4 === 0) && (
                  <Text style={styles.barLabel}>{i}h</Text>
                )}
              </View>
            );
          })}
        </View>
        <View style={styles.legend}>
          <LegendItem color={colors.red}    label="Yuqori (≥90%)" />
          <LegendItem color={colors.yellow} label="O'rta (70-89%)" />
          <LegendItem color={colors.green}  label="Normal (<70%)" />
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>📊 Ko'rsatkichlar</Text>
        <InfoRow label="O'rtacha yuklama"     value="71 kWt" />
        <InfoRow label="Maksimal yuklama"     value={energyData.peakLoad} warn />
        <InfoRow label="Minimal yuklama"      value="28 kWt" />
        <InfoRow label="Yuklama koeffitsenti" value="0.82" />
      </View>
    </>
  );
}

// ── SES ──────────────────────────────────────────────────────────────────────
function SESTab() {
  const data   = energyData.solarMonthly;
  const maxKwh = Math.max(...data.map(d => d.kwh));

  return (
    <>
      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>🌞 Oylik SES ishlab chiqarish (kWh)</Text>
        <View style={styles.hBarChart}>
          {data.map((item, i) => (
            <View key={i} style={styles.hBarRow}>
              <Text style={styles.hBarLabel}>{item.month}</Text>
              <View style={styles.hBarBg}>
                <View style={[
                  styles.hBarFill,
                  { width: `${(item.kwh / maxKwh) * 100}%` },
                  item.kwh === maxKwh && { backgroundColor: colors.green },
                ]} />
              </View>
              <Text style={styles.hBarValue}>{item.kwh}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>📋 SES holati</Text>
        <InfoRow label="O'rnatilgan quvvat"       value="120 kWt" />
        <InfoRow label="Bugungi ishlab chiqarish" value={energyData.solarProduction} />
        <InfoRow label="Qoplash darajasi"         value={`${energyData.coveragePercent}%`} />
        <InfoRow label="Maqsad"                   value="20%" warn />
        <InfoRow label="Keyingi texnik ko'rik"    value="15.03.2025" />
      </View>
    </>
  );
}

// ── SEXLAR ───────────────────────────────────────────────────────────────────
// highlightSex — push dan kelgan sex raqami, uni ajratib ko'rsatadi
function SexlarTab({ highlightSex }) {
  const data    = energyData.shopConsumption;
  const colors_ = [colors.accent, colors.green, colors.yellow, colors.red];

  return (
    <>
      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>🏭 Sexlar bo'yicha iste'mol</Text>
        {data.map((item, i) => {
          // push dan kelgan sex ni ajratib ko'rsat
          const sexRaqam = i + 1;
          const isHighlighted = highlightSex && Number(highlightSex) === sexRaqam;

          return (
            <View
              key={i}
              style={[
                styles.shopRow,
                isHighlighted && styles.shopRowHighlight,
              ]}
            >
              {isHighlighted && (
                <Text style={styles.alertDot}>🔴</Text>
              )}
              <Text style={styles.shopName}>{item.shop}</Text>
              <View style={styles.shopBarBg}>
                <View style={[
                  styles.shopBarFill,
                  { width: `${item.percent}%`, backgroundColor: colors_[i] },
                  isHighlighted && { backgroundColor: colors.red },
                ]} />
              </View>
              <Text style={styles.shopValue}>{item.kwh} kWh</Text>
              <Text style={[styles.shopPct, { color: isHighlighted ? colors.red : colors_[i] }]}>
                {item.percent}%
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>💡 Tavsiya</Text>
        <Text style={styles.tipText}>
          2-sex eng ko'p energiya sarflaydi (30%). Agar kunduz 13-15 soat orasida yuklama
          kamaytirilsa, oylik xarajat taxminan 1.8 mln so'mga qisqarishi mumkin.
        </Text>
      </View>
    </>
  );
}

// ── Umumiy komponentlar ───────────────────────────────────────────────────────
function InfoRow({ label, value, warn }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, warn && { color: colors.yellow }]}>{value}</Text>
    </View>
  );
}

function LegendItem({ color, label }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },

  // Push ogohlantirish banner
  alertBanner: {
    backgroundColor: '#FF3B3020',
    borderLeftWidth: 4,
    borderLeftColor: colors.red,
    padding: spacing.md,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    borderRadius: radius.sm,
  },
  alertText: { color: colors.red, fontSize: 13, fontWeight: '600' },
  alertDot:  { marginRight: 4 },

  tabsRow: {
    flexDirection: 'row',
    padding: spacing.md,
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  tab: {
    flex: 1, paddingVertical: 7, alignItems: 'center',
    borderRadius: radius.sm,
    backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.cardBorder,
  },
  tabActive:     { backgroundColor: colors.accent, borderColor: colors.accent },
  tabText:       { color: colors.muted, fontSize: 12 },
  tabTextActive: { color: '#000', fontWeight: '600' },

  content: { padding: spacing.md, paddingBottom: 40 },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  statBox: {
    width: '47%',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1, borderColor: colors.cardBorder,
    alignItems: 'center',
  },
  statIcon:  { fontSize: 24 },
  statValue: { color: colors.text, fontSize: 18, fontWeight: '700', marginTop: 4 },
  statLabel: { color: colors.muted, fontSize: 11, textAlign: 'center', marginTop: 2 },
  statSub:   { color: colors.cardBorder, fontSize: 10 },

  analysisCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1, borderColor: colors.cardBorder,
  },
  cardTitle:    { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: spacing.sm + 2 },
  analysisRow:  { flexDirection: 'row', gap: spacing.sm, paddingVertical: 5, alignItems: 'center' },
  analysisText: { color: colors.muted, fontSize: 13, flex: 1 },

  sectionCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1, borderColor: colors.cardBorder,
    marginBottom: spacing.md,
  },

  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: BAR_CHART_H + 20,
    gap: 2,
    marginBottom: spacing.sm,
  },
  barCol:   { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  bar:      { width: '80%', borderRadius: 2 },
  barLabel: { color: colors.muted, fontSize: 8, marginTop: 2 },

  legend:     { flexDirection: 'row', justifyContent: 'center', gap: spacing.md, marginTop: 4 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot:  { width: 8, height: 8, borderRadius: 4 },
  legendText: { color: colors.muted, fontSize: 11 },

  infoRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 7,
    borderBottomWidth: 1, borderBottomColor: colors.cardBorder,
  },
  infoLabel: { color: colors.muted, fontSize: 13 },
  infoValue: { color: colors.text, fontSize: 13, fontWeight: '500' },

  hBarChart: { gap: 10, marginBottom: 4 },
  hBarRow:   { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  hBarLabel: { color: colors.muted, fontSize: 12, width: 30 },
  hBarBg:    { flex: 1, height: 14, backgroundColor: colors.cardBorder, borderRadius: 7, overflow: 'hidden' },
  hBarFill:  { height: 14, backgroundColor: colors.accent, borderRadius: 7 },
  hBarValue: { color: colors.text, fontSize: 12, width: 40, textAlign: 'right' },

  shopRow:          { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: 8 },
  shopRowHighlight: {
    backgroundColor: '#FF3B3015',
    borderRadius: radius.sm,
    padding: 6,
    borderWidth: 1,
    borderColor: '#FF3B3040',
  },
  shopName:    { color: colors.muted, fontSize: 12, width: 36 },
  shopBarBg:   { flex: 1, height: 12, backgroundColor: colors.cardBorder, borderRadius: 6, overflow: 'hidden' },
  shopBarFill: { height: 12, borderRadius: 6 },
  shopValue:   { color: colors.text, fontSize: 11, width: 65 },
  shopPct:     { fontSize: 12, fontWeight: '700', width: 32 },

  tipText: { color: colors.muted, fontSize: 13, lineHeight: 20 },
});