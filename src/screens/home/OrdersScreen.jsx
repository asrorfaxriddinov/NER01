// src/screens/OrdersScreen.jsx

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, TextInput,
} from 'react-native';
import { colors, spacing, radius } from '../../theme/theme';
import { orders } from '../../data/mockData';

const STATUS_FILTERS = ['Hammasi', 'ok', 'warn', 'danger'];
const STATUS_LABELS  = { ok: '✅ Normal', warn: '⚠️ Diqqat', danger: '🔴 Kritik', Hammasi: 'Hammasi' };
const STATUS_COLORS  = { ok: colors.green, warn: colors.yellow, danger: colors.red };

export default function OrdersScreen({ navigation }) {
  const [filter, setFilter] = useState('Hammasi');
  const [search, setSearch] = useState('');

  const filtered = orders.filter(o => {
    const matchStatus = filter === 'Hammasi' || o.status === filter;
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
                        o.client.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}
    >
      <View style={styles.cardTop}>
        <View>
          <Text style={styles.orderId}>{item.id}</Text>
          <Text style={styles.clientName}>{item.client}</Text>
        </View>
        <View style={styles.cardRight}>
          <View style={[styles.statusDot, { backgroundColor: STATUS_COLORS[item.status] || colors.muted }]} />
          <Text style={[styles.deadlineText, item.status === 'danger' && { color: colors.red }]}>
            {item.deadline}
          </Text>
        </View>
      </View>

      <Text style={styles.productName}>{item.product}</Text>

      {/* Progress bar */}
      <View style={styles.progressRow}>
        <View style={styles.progressBg}>
          <View style={[
            styles.progressFill,
            {
              width: `${item.progress}%`,
              backgroundColor: item.status === 'danger' ? colors.red
                             : item.status === 'warn'   ? colors.yellow
                             : colors.green,
            },
          ]} />
        </View>
        <Text style={styles.progressText}>{item.progress}%</Text>
      </View>

      <View style={styles.cardBottom}>
        <Text style={styles.shopText}>🏭 {item.shop}</Text>
        <Text style={styles.shopText}>👤 {item.responsible}</Text>
        <Text style={[styles.marginText, { color: item.marginNum < 0 ? colors.red : colors.green }]}>
          Margin: {item.margin}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.root}>
      {/* Search */}
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="ID yoki mijoz nomi..."
          placeholderTextColor={colors.muted}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Filters */}
      <View style={styles.filterRow}>
        {STATUS_FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && { color: colors.text }]}>
              {STATUS_LABELS[f]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Stats row */}
      <View style={styles.statsRow}>
        <Text style={styles.statsText}>Jami: {filtered.length} ta buyurtma</Text>
        <Text style={[styles.statsText, { color: colors.red }]}>
          Kritik: {orders.filter(o => o.status === 'danger').length}
        </Text>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    margin: spacing.md,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  searchIcon:  { fontSize: 16, marginRight: spacing.sm },
  searchInput: { flex: 1, color: colors.text, paddingVertical: 10, fontSize: 14 },

  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  filterBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.sm,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  filterBtnActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  filterText: { color: colors.muted, fontSize: 12 },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  statsText: { color: colors.muted, fontSize: 12 },

  list: { paddingHorizontal: spacing.md, paddingBottom: 30 },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm + 2,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  orderId:     { color: colors.accent, fontSize: 14, fontWeight: '700' },
  clientName:  { color: colors.muted, fontSize: 12, marginTop: 2 },
  cardRight:   { alignItems: 'flex-end', gap: 4 },
  statusDot:   { width: 8, height: 8, borderRadius: 4 },
  deadlineText:{ color: colors.muted, fontSize: 12 },
  productName: { color: colors.text, fontSize: 13, marginBottom: spacing.sm },

  progressRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  progressBg:  { flex: 1, height: 6, backgroundColor: colors.cardBorder, borderRadius: 3, overflow: 'hidden' },
  progressFill:{ height: 6, borderRadius: 3 },
  progressText:{ color: colors.muted, fontSize: 12, width: 36 },

  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 4,
  },
  shopText:   { color: colors.muted, fontSize: 11 },
  marginText: { fontSize: 12, fontWeight: '600' },
});