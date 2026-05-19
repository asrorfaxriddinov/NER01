import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing, radius } from '../../theme/theme';

const STATUS_BORDER = {
  ok:     colors.green,
  warn:   colors.yellow,
  danger: colors.red,
};

const STATUS_BG = {
  ok:     '#0a1a0d',
  warn:   '#1a160a',
  danger: '#1a0a0d',
};

// status yo'q bo'lsa — neytral karta
export default function MetricCard({
  icon,
  label,
  value,
  sub,
  status,
  onPress,
  style,
}) {
  const Wrapper = onPress ? TouchableOpacity : View;
  const borderColor = STATUS_BORDER[status] || colors.cardBorder;
  const bgColor     = STATUS_BG[status]     || colors.card;

  return (
    <Wrapper
      style={[styles.card, { borderColor, backgroundColor: bgColor }, style]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      {/* Yuqori qism: icon + o'q */}
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        {onPress && <Text style={styles.arrow}>›</Text>}
      </View>

      {/* Label */}
      <Text style={styles.label} numberOfLines={1}>{label}</Text>

      {/* Asosiy qiymat */}
      <Text
        style={[styles.value, { color: STATUS_BORDER[status] || colors.text }]}
        numberOfLines={2}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
      >
        {value}
      </Text>

      {/* Qo'shimcha ma'lumot */}
      {sub && <Text style={styles.sub} numberOfLines={1}>{sub}</Text>}
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  card: {
    // flex:1 olib tashlandi — tashqaridan width beriladi (gridItem)
    borderWidth:  1.5,
    borderRadius: radius.md,
    padding:      spacing.md,
    minHeight:    110,
  },
  header: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'center',
    marginBottom:   spacing.sm,
  },
  icon:  { fontSize: 22 },
  arrow: { color: colors.muted, fontSize: 20 },
  label: { color: colors.muted, fontSize: 11, marginBottom: 2 },
  value: {
    fontSize:    20,
    fontWeight:  '800',
    letterSpacing: 0.3,
    lineHeight:  26,
  },
  sub: {
    color:     colors.muted,
    fontSize:  11,
    marginTop: 4,
  },
});