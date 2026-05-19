import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { STATUS_CFG } from './Pprconfig';

export default function EquipCard({ item, onPress, onLongPress }) {
  const cfg = STATUS_CFG[item.status];
  return (
    <TouchableOpacity
      style={[s.card, { backgroundColor: cfg.bg, borderColor: cfg.color + '44' }]}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={1000}
      activeOpacity={0.75}
    >
      <Text style={s.icon}>{cfg.icon}</Text>

      <View style={s.mid}>
        <Text style={s.name}>{item.name}</Text>
        <Text style={s.sub}>{item.shop} · {item.type}</Text>
        <Text style={[s.next, { color: cfg.color }]}>{item.deadline}</Text>
        {item.managers?.length > 0 && (
          <View style={s.chips}>
            {item.managers.map((m, i) => (
              <View key={i} style={s.chip}>
                <Text style={s.chipText}>{m}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={s.badge}>
        <Text style={[s.badgeText, { color: cfg.color, borderColor: cfg.color }]}>
          {cfg.label}
        </Text>
        <Text style={s.crit}>{item.criticality}</Text>
      </View>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card:      { flexDirection: 'row', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, gap: 10, alignItems: 'flex-start' },
  icon:      { fontSize: 22, marginTop: 2 },
  mid:       { flex: 1, gap: 3 },
  name:      { color: '#fff', fontSize: 14, fontWeight: '600' },
  sub:       { color: '#888', fontSize: 12 },
  next:      { fontSize: 12, fontWeight: '600' },
  chips:     { flexDirection: 'row', flexWrap: 'wrap', gap: 5, marginTop: 4 },
  chip:      { backgroundColor: 'rgba(0,163,255,0.12)', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1, borderColor: 'rgba(0,163,255,0.25)' },
  chipText:  { color: '#00A3FF', fontSize: 10 },
  badge:     { alignItems: 'flex-end', gap: 4 },
  badgeText: { borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, fontSize: 11, fontWeight: '600' },
  crit:      { color: '#888', fontSize: 10 },
});