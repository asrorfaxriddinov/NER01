import React, { useState } from 'react';
import {
  ScrollView, View, Text, StyleSheet,
  TouchableOpacity, Modal, Pressable,
} from 'react-native';
import { colors, spacing, radius, fontSize } from '../../theme/theme';
import { strategicData, quickStats, topProblems } from '../../data/mockData';
import Header from '../../components/layout/Header';
import MetricCard from '../../components/common/MetricCard';

export default function DashboardScreen({ navigation }) {
  const [selectedProblem, setSelectedProblem] = useState(null);

  const strategicCards = [
    {
      icon: '💰', label: 'Daromad (fakt)',
      value: strategicData.revenue.fact,
      sub: `Plan: ${strategicData.revenue.plan}`,
      status: 'warn',
      screen: 'RevenueDetail',
    },
    {
      icon: '📊', label: 'Rentabellik',
      value: strategicData.margin.value,
      sub: `Maqsad: ${strategicData.margin.target}`,
      status: 'ok',
      screen: 'MarginDetail',
    },
    {
      icon: '🏭', label: 'Plan bajarish',
      value: strategicData.planExecution.value,
      sub: strategicData.planExecution.remaining,
      status: 'ok',
      screen: 'Orders',
    },
    {
      icon: '📁', label: 'Debitorlik',
      value: strategicData.receivables.value,
      sub: "Muddati o'tgan",
      status: 'danger',
      screen: 'ReceivablesDetail',
    },
  ];

  // Status ranglari
  const statusColors = {
    ok:     colors.green,
    warn:   colors.yellow,
    danger: colors.red,
  };

  return (
    <View style={styles.root}>
      <Header />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* ── Strategik ko'rsatkichlar ── */}
        <SectionLabel text="Strategik ko'rsatkichlar" />
        <View style={styles.grid2}>
          {strategicCards.map(card => (
            <View key={card.label} style={styles.gridItem}>
              <MetricCard
                icon={card.icon}
                label={card.label}
                value={card.value}
                sub={card.sub}
                status={card.status}
                onPress={() => navigation.navigate(card.screen)}
              />
            </View>
          ))}
        </View>

        {/* ── Tezkor ko'rsatkichlar ── */}
        <SectionLabel text="Tezkor ko'rsatkichlar" style={{ marginTop: spacing.xl }} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickRow}
        >
          {quickStats.map(stat => (
            <TouchableOpacity
              key={stat.label}
              style={styles.quickCard}
              activeOpacity={0.7}
              onPress={() => navigation.navigate(stat.screen)}
            >
              <Text style={styles.quickIcon}>{stat.icon}</Text>
              <Text style={[styles.quickValue, { color: colors[stat.color] || colors.text }]}>
                {stat.value}
              </Text>
              <Text style={styles.quickLabel} numberOfLines={2}>{stat.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Top-3 muammo ── */}
        <SectionLabel text="Diqqat talab etuvchi masalalar" style={{ marginTop: spacing.xl }} />
        {topProblems.map((problem, index) => (
          <TouchableOpacity
            key={index}
            style={styles.problemCard}
            activeOpacity={0.75}
            onPress={() => setSelectedProblem(problem)}
          >
            {/* Chiziq rangi status bo'yicha */}
            <View style={[styles.problemLine, { backgroundColor: statusColors[problem.status] || colors.yellow }]} />

            <View style={styles.problemContent}>
              <View style={styles.problemTop}>
                <Text style={styles.problemIcon}>{problem.icon}</Text>
                <Text style={styles.problemText}>{problem.text}</Text>
              </View>
              {problem.detail && (
                <Text style={styles.problemSub} numberOfLines={1}>{problem.detail}</Text>
              )}
            </View>

            <Text style={styles.arrowIcon}>›</Text>
          </TouchableOpacity>
        ))}

        <View style={{ height: spacing.xl }} />
      </ScrollView>

      {/* ── Muammo Modal ── */}
      <Modal
        visible={!!selectedProblem}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedProblem(null)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setSelectedProblem(null)}>
          <Pressable style={styles.modalSheet} onPress={() => {}}>
            <View style={styles.modalHandle} />

            <View style={styles.modalHeader}>
              <Text style={styles.modalIcon}>{selectedProblem?.icon}</Text>
              <Text style={styles.modalTitle}>{selectedProblem?.text}</Text>
            </View>

            <Text style={styles.modalDetail}>{selectedProblem?.detail}</Text>

            {selectedProblem?.actions?.length > 0 && (
              <>
                <Text style={styles.modalActionsLabel}>Harakatlar</Text>
                {selectedProblem.actions.map((action, i) => (
                  <TouchableOpacity key={i} style={styles.modalActionBtn}>
                    <Text style={styles.modalActionText}>{action}</Text>
                    <Text style={{ color: colors.muted, fontSize: 18 }}>›</Text>
                  </TouchableOpacity>
                ))}
              </>
            )}

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setSelectedProblem(null)}
            >
              <Text style={styles.closeBtnText}>Yopish</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

// ── Kichik yordamchi komponent ─────────────────────────────────────────────
function SectionLabel({ text, style }) {
  return (
    <View style={[labelStyles.row, style]}>
      <View style={labelStyles.line} />
      <Text style={labelStyles.text}>{text}</Text>
    </View>
  );
}

const labelStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm + 4,
    gap: spacing.sm,
  },
  line: {
    width: 3,
    height: 14,
    backgroundColor: colors.accent,
    borderRadius: 2,
  },
  text: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});

const styles = StyleSheet.create({
  root:    { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: spacing.xl },

  // 2-ustunli grid
  grid2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm + 2,
  },
  gridItem: {
    width: '48.5%',
  },

  // Gorizontal scroll quick cards
  quickRow: {
    paddingRight: spacing.lg,
    gap: spacing.sm,
  },
  quickCard: {
    width: 90,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.md,
    padding: spacing.sm + 2,
    alignItems: 'center',
  },
  quickIcon:  { fontSize: 22 },
  quickValue: { fontSize: 15, fontWeight: '700', marginTop: 4 },
  quickLabel: { color: colors.muted, fontSize: 10, marginTop: 2, textAlign: 'center', lineHeight: 14 },

  // Muammo kartasi
  problemCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  problemLine: {
    width: 3,
    alignSelf: 'stretch',
    borderRadius: 2,
    marginRight: spacing.sm + 2,
  },
  problemContent: { flex: 1 },
  problemTop:  { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  problemIcon: { fontSize: 16, marginTop: 1 },
  problemText: { color: colors.text, fontSize: 13, flex: 1, lineHeight: 18 },
  problemSub:  { color: colors.muted, fontSize: 11, marginTop: 3, marginLeft: 24 },
  arrowIcon:   { color: colors.muted, fontSize: 22, paddingLeft: spacing.xs },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: spacing.lg,
    paddingBottom: 40,
  },
  modalHandle: {
    width: 36, height: 4,
    backgroundColor: colors.cardBorder,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  modalIcon:   { fontSize: 22, marginTop: 2 },
  modalTitle:  { color: colors.text, fontSize: 15, fontWeight: '700', flex: 1, lineHeight: 22 },
  modalDetail: { color: colors.muted, fontSize: 13, lineHeight: 20, marginBottom: spacing.lg },

  modalActionsLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  modalActionBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  modalActionText: { color: colors.accent, fontSize: 14 },

  closeBtn: {
    marginTop: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.sm + 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  closeBtnText: { color: colors.text, fontSize: 14, fontWeight: '600' },
});