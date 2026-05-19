import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '../../theme/theme';
import AlertBar from '../common/AlertBar';

// Hozircha statik — keyinchalik API dan keladi
const HEADER_STATS = [
  { label: 'Plan', value: '94%', color: colors.green  },
  { label: 'Ren.',  value: '18%', color: colors.green  },
  { label: 'KPI',   value: '88%', color: colors.yellow },
];

// Hozircha statik — keyinchalik Go backend dan keladi
// Bu yerda muammolar soni 0 bo'lsa AlertBar ko'rinmaydi
const ALERTS = [
  { message: "3 ta muddati o'tgan buyurtma", type: 'danger' },
  { message: '6 ta PPR kechikkan',           type: 'warn'   },
];

export default function Header() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 20) }]}>

      {/* Brand + Ko'rsatkichlar qatori */}
      <View style={styles.row}>
        <View>
          <Text style={styles.brand}>DFMS</Text>
          <Text style={styles.title}>COO Panel</Text>
        </View>

        <View style={styles.statsRow}>
          {HEADER_STATS.map(stat => (
            <View key={stat.label} style={styles.statBox}>
              <Text style={[styles.statValue, { color: stat.color }]}>
                {stat.value}
              </Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Alert qatorlari — har biri alohida rang */}
      {ALERTS.map((alert, i) => (
        <AlertBar
          key={i}
          message={alert.message}
          type={alert.type}
        />
      ))}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor:  '#0d1b2e',
    paddingHorizontal: spacing.lg,
    paddingBottom:     spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  row: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'space-between',
    marginBottom:   spacing.xs,
  },
  brand: {
    fontSize:      10,
    color:         colors.accent,
    letterSpacing: 1.5,
    fontWeight:    '700',
  },
  title: {
    fontSize:   18,
    fontWeight: '800',
    color:      colors.text,
  },
  statsRow: {
    flexDirection: 'row',
    gap:           8,
  },
  statBox: {
    backgroundColor:  colors.surface,
    borderRadius:     6,
    paddingHorizontal: 10,
    paddingVertical:  5,
    alignItems:       'center',
    minWidth:         52,
  },
  statValue: {
    fontSize:   12,
    fontWeight: '800',
  },
  statLabel: {
    color:     colors.muted,
    fontSize:  8,
    marginTop: 2,
  },
});