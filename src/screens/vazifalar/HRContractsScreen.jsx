import React, { useState, useCallback, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  ActivityIndicator, RefreshControl, Modal, Alert,
  Animated, TouchableWithoutFeedback, Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { apiGet, apiDelete } from '../../services/apiClient';

const LIMIT = 10;
const { width } = Dimensions.get('window');

export default function HRContractsScreen() {
  const navigation = useNavigation();

  const [contracts, setContracts]   = useState([]);
  const [page, setPage]             = useState(1);
  const [hasMore, setHasMore]       = useState(true);
  const [loading, setLoading]       = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError]           = useState('');

  const [menuVisible, setMenuVisible]     = useState(false);
  const [selectedItem, setSelectedItem]   = useState(null);
  const [deleting, setDeleting]           = useState(false);
  const menuAnim                          = useRef(new Animated.Value(0)).current;

  const getItemId = (item) => item?.id || item?.ID || item?.contract_id;

  const openPDF = (url) => {
    if (!url || url === "string" || url === "") {
      return Alert.alert("Fayl topilmadi", "Ushbu shartnomaning PDF fayli yuklanmagan.");
    }
    Linking.openURL(url).catch(err => {
      Alert.alert("Xatolik", "Faylni ochib bo'lmadi.");
    });
  };

  const showMenu = (item) => {
    setSelectedItem(item);
    setMenuVisible(true);
    Animated.spring(menuAnim, { toValue: 1, useNativeDriver: true, tension: 80, friction: 8 }).start();
  };

  const hideMenu = () => {
    Animated.timing(menuAnim, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => {
      setMenuVisible(false);
      setSelectedItem(null);
    });
  };

  const fetchContracts = useCallback(async (pageNum = 1, reset = false) => {
    setLoading(true);
    setError('');
    try {
      const data = await apiGet(`/api/contract/all_contract?limit=${LIMIT}&page=${pageNum}`);
      const list = data?.contract || [];
      if (reset) setContracts(list);
      else setContracts(prev => [...prev, ...list]);
      setHasMore(list.length === LIMIT);
      setPage(pageNum);
    } catch (e) {
      setError(e.message || "Ma'lumot yuklanmadi");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { fetchContracts(1, true); }, [fetchContracts]));

  const onRefresh = () => { setRefreshing(true); fetchContracts(1, true); };
  const loadMore = () => { if (!loading && hasMore) fetchContracts(page + 1, false); };

  const handleDelete = () => {
    const itemId = getItemId(selectedItem);
    hideMenu();
    setTimeout(() => {
      if (!itemId) return Alert.alert('Xatolik', 'ID topilmadi.');
      Alert.alert('O\'chirish', `Shartnomani o'chirmoqchimisiz?`, [
        { text: 'Bekor qilish', style: 'cancel' },
        {
          text: 'O\'chirish', style: 'destructive',
          onPress: async () => {
            setDeleting(true);
            try {
              await apiDelete(`/api/contract/contract_delete/${itemId}`);
              setContracts(prev => prev.filter(c => getItemId(c) !== itemId));
            } catch (e) { Alert.alert('Xatolik', e.message); }
            finally { setDeleting(false); }
          },
        },
      ]);
    }, 400);
  };

  const renderItem = ({ item }) => (
    <View style={s.cardWrapper}>
      <TouchableOpacity
        style={s.card}
        onPress={() => navigation.navigate('ContractDetail', { contract: item })}
        onLongPress={() => showMenu(item)}
        delayLongPress={500}
        activeOpacity={0.9}
      >
        <View style={s.cardTop}>
          <View style={{ flex: 1, paddingRight: 10 }}>
            <Text style={s.cardName} numberOfLines={2}>{item.contract_name}</Text>
            <Text style={s.cardNum}>№ {item.contract_number}</Text>
          </View>
          <TouchableOpacity style={s.pdfButton} onPress={() => openPDF(item.contract_file_url)}>
            <Ionicons name="document-text" size={32} color="#00A3FF" />
            <Text style={s.pdfText}>PDF</Text>
          </TouchableOpacity>
        </View>
        <View style={s.divider} />
        <View style={s.cardBottom}>
          <View style={s.infoRow}>
            <Ionicons name="person-outline" size={13} color="#888" />
            <Text style={s.infoText} numberOfLines={1}>{item.responsible_person}</Text>
          </View>
          <View style={s.infoRow}>
            <Ionicons name="calendar-outline" size={13} color="#888" />
            <Text style={s.infoText}>{item.contract_deadline}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={s.container}>
      <View style={s.header}>
        <Text style={s.title}>Shartnomalar</Text>
        <TouchableOpacity style={s.addButton} onPress={() => navigation.navigate('ContractModal', { mode: 'create' })}>
          <Ionicons name="add" size={20} color="#fff" />
          <Text style={s.addButtonText}>Yangi</Text>
        </TouchableOpacity>
      </View>

      {deleting && (
        <View style={s.deletingOverlay}>
          <ActivityIndicator color="#e74c3c" size="small" />
          <Text style={s.deletingText}>O'chirilmoqda...</Text>
        </View>
      )}

      <FlatList
        data={contracts}
        keyExtractor={(item, index) => String(getItemId(item) || index)}
        renderItem={renderItem}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#00A3FF" />}
        contentContainerStyle={{ paddingBottom: 40 }}
      />

      <Modal visible={menuVisible} transparent animationType="fade">
        <TouchableWithoutFeedback onPress={hideMenu}>
          <View style={s.menuOverlay}>
            <TouchableWithoutFeedback>
              <Animated.View style={[s.menuBox, { opacity: menuAnim, transform: [{ scale: menuAnim }] }]}>
                <Text style={s.menuTitle}>{selectedItem?.contract_name}</Text>
                <TouchableOpacity style={s.menuBtn} onPress={() => { hideMenu(); navigation.navigate('ContractModal', { contract: selectedItem, mode: 'edit' }); }}>
                  <Ionicons name="create-outline" size={22} color="#00A3FF" />
                  <Text style={s.menuBtnText}>Tahrirlash</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.menuBtn} onPress={handleDelete}>
                  <Ionicons name="trash-outline" size={22} color="#e74c3c" />
                  <Text style={[s.menuBtnText, { color: '#e74c3c' }]}>O'chirish</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.closeBtn} onPress={hideMenu}>
                  <Text style={s.closeBtnText}>Bekor qilish</Text>
                </TouchableOpacity>
              </Animated.View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A111F', paddingHorizontal: 15, paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#00A3FF', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 10 },
  addButtonText: { color: '#fff', fontWeight: 'bold', marginLeft: 5 },
  cardWrapper: { marginBottom: 12 },
  card: { backgroundColor: '#16213E', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#1F2E54' },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardName: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cardNum: { color: '#00A3FF', fontSize: 13, marginTop: 4, fontWeight: '600' },
  pdfButton: { alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,163,255,0.1)', padding: 10, borderRadius: 14, minWidth: 60, borderWidth: 1, borderColor: 'rgba(0,163,255,0.2)' },
  pdfText: { color: '#00A3FF', fontSize: 10, fontWeight: 'bold', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#1F2E54', marginVertical: 12 },
  cardBottom: { gap: 8 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  infoText: { color: '#aaa', fontSize: 13 },
  menuOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', alignItems: 'center' },
  menuBox: { width: width * 0.8, backgroundColor: '#121B2E', borderRadius: 24, padding: 20, borderWidth: 1, borderColor: '#1F2E54' },
  menuTitle: { color: '#fff', fontWeight: 'bold', textAlign: 'center', marginBottom: 20, fontSize: 16 },
  menuBtn: { flexDirection: 'row', paddingVertical: 15, alignItems: 'center', gap: 15, borderBottomWidth: 1, borderBottomColor: '#1F2E54' },
  menuBtnText: { color: '#fff', fontSize: 16, fontWeight: '500' },
  closeBtn: { marginTop: 15, padding: 15, alignItems: 'center', backgroundColor: '#1F2E54', borderRadius: 12 },
  closeBtnText: { color: '#888', fontWeight: 'bold' },
  deletingOverlay: { flexDirection: 'row', backgroundColor: '#2a1010', padding: 10, borderRadius: 10, marginBottom: 10, alignItems: 'center', justifyContent: 'center' },
  deletingText: { color: '#e74c3c', marginLeft: 10, fontWeight: 'bold' }
});