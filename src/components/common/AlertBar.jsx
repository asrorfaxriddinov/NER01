import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing, radius } from '../../theme/theme';

// type: 'danger' | 'warn' | 'info'
const TYPE_CONFIG = {
  danger: {
    bg:     '#1a0a0a',
    border: colors.red    || '#FF3D57',
    text:   '#ff8a9a',
    icon:   '🔴',
  },
  warn: {
    bg:     '#1a150a',
    border: colors.yellow || '#FFD600',
    text:   '#ffd97a',
    icon:   '⚠️',
  },
  info: {
    bg:     '#0a0f1a',
    border: colors.accent || '#00C2FF',
    text:   '#7ad4ff',
    icon:   'ℹ️',
  },
};

export default function AlertBar({ message, messages, type = 'danger', onPress }) {
  // Bitta yoki bir nechta xabar qabul qiladi
  const items = messages || (message ? [message] : []);
  if (items.length === 0) return null;

  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG.danger;
  const Wrapper = onPress ? TouchableOpacity : View;

  return (
    <Wrapper
      style={[styles.container, { backgroundColor: cfg.bg, borderColor: cfg.border + '55' }]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <Text style={styles.icon}>{cfg.icon}</Text>
      <View style={styles.textWrap}>
        {items.map((msg, i) => (
          <Text key={i} style={[styles.text, { color: cfg.text }]}>
            {msg}
          </Text>
        ))}
      </View>
      {onPress && <Text style={[styles.arrow, { color: cfg.border }]}>›</Text>}
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  icon:    { fontSize: 13 },
  textWrap:{ flex: 1 },
  text:    { fontSize: 11, lineHeight: 16 },
  arrow:   { fontSize: 18, fontWeight: '700' },
});