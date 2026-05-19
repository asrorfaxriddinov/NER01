import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../theme/theme';

const statusColors = {
  ok: colors.green,
  warn: colors.yellow,
  danger: colors.red,
  risk: colors.yellow,
  progress: colors.accent,
  done: colors.green,
  overdue: colors.red,
};

export default function StatusDot({ status, size = 8 }) {
  return (
    <View
      style={[
        styles.dot,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: statusColors[status] || colors.muted,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  dot: {
    marginRight: 8,
  },
});