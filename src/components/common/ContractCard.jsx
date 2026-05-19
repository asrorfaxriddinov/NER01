import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, fontSize } from '../../theme/theme';

export const ContractCard = ({ item, onPress, onLongPress, onPDF }) => (
  <TouchableOpacity 
    style={styles.card} 
    onPress={onPress} 
    onLongPress={onLongPress} 
    activeOpacity={0.8}
  >
    <View style={styles.top}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name} numberOfLines={1}>{item.contract_name}</Text>
        <Text style={styles.number}>№ {item.contract_number}</Text>
      </View>
      <TouchableOpacity style={styles.pdf} onPress={onPDF}>
        <Ionicons name="document-text" size={24} color={colors.accent} />
      </TouchableOpacity>
    </View>
    <View style={styles.footer}>
      <Text style={styles.footerText}><Ionicons name="person" /> {item.responsible_person}</Text>
      <Text style={styles.footerText}><Ionicons name="calendar" /> {item.contract_deadline}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, padding: spacing.lg, borderRadius: radius.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.cardBorder },
  name: { color: colors.text, fontSize: fontSize.lg, fontWeight: 'bold' },
  number: { color: colors.accent, fontSize: fontSize.sm, marginTop: 4 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.cardBorder, paddingTop: spacing.sm },
  footerText: { color: colors.muted, fontSize: fontSize.xs },
  pdf: { backgroundColor: 'rgba(0,194,255,0.1)', padding: 8, borderRadius: radius.md }
});