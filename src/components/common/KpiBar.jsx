import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../theme/theme';

export default function KpiBar({ score }) {
  // Score qiymatini 0 va 100 oralig'ida ushlab turish (Xatolikni oldini olish uchun)
  const validScore = Math.min(Math.max(score, 0), 100);

  // Ranglarni aniqlash (Theme'dan rang kelmasa, standart ranglarni qo'shib ketdim)
  const barColor =
    validScore >= 90 
      ? (colors.green || '#34D399') 
      : validScore >= 80 
        ? (colors.yellow || '#FBBF24') 
        : (colors.red || '#F87171');

  return (
    <View style={styles.track}>
      {/* ProgressBar'ning to'lishi */}
      <View 
        style={[
          styles.fill, 
          { 
            width: `${validScore}%`, 
            backgroundColor: barColor 
          }
        ]} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flex: 1,
    backgroundColor: '#1a2535', // Track (orqa fon) rangi
    borderRadius: 4,
    height: 6,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
});