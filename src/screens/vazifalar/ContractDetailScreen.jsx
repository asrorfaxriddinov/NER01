import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, SafeAreaView, Modal, StyleSheet,
  ActivityIndicator, Alert, RefreshControl, Dimensions,
  KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { apiPost, apiGet, apiDelete, apiPut } from '../../services/apiClient';

const { width } = Dimensions.get('window');

const CURRENCIES = [
  { label: "So'm", symbol: "so'm" },
  { label: 'Dollar', symbol: '$'    },
  { label: 'Euro',   symbol: '€'    },
];

const LIMIT = 100;

export default function ContractDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const contract = route.params?.contract || {};
  const contractId = contract?.id || contract?.ID || contract?.contract_id || null;

  // Ma'lumotlar holati
  const [insideContracts, setInsideContracts] = useState([]);
  const [loadingList, setLoadingList] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Form va Edit holati
  const [itemName, setItemName] = useState('');
  const [price, setPrice] = useState('');
  const [isEditing, setIsEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  // Modallar holati
  const [currModal, setCurrModal] = useState(false);
  const [actionModal, setActionModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Ma'lumotlarni yuklash
  const fetchInsideContracts = useCallback(async () => {
    if (!contractId) return;
    setLoadingList(true);
    try {
      const data = await apiGet(`/api/contract/all_insidecontract?limit=${LIMIT}&page=1`);
      const mine = (data?.all || []).filter(item => String(item.contract_id) === String(contractId));
      setInsideContracts(mine);
    } catch (e) {
      Alert.alert("Xato", "Ma'lumotlarni yuklab bo'lmadi");
    } finally {
      setLoadingList(false);
      setRefreshing(false);
    }
  }, [contractId]);

  useEffect(() => {
    fetchInsideContracts();
  }, [fetchInsideContracts]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchInsideContracts();
  };

  const handlePressSave = () => {
    if (!itemName.trim() || !price.trim()) {
      return Alert.alert("Xato", "Nomi va narxini kiriting");
    }
    setCurrModal(true);
  };

  const executeSave = async (symbol) => {
    setCurrModal(false);
    setSaving(true);
    try {
      const body = {
        contract_id: String(contractId),
        name: itemName.trim(),
        price: `${price.trim()} ${symbol}`,
        situation: isEditing ? selectedItem?.situation : "false"
      };

      if (isEditing) {
        await apiPut('/api/contract/insidecontract_update', {
          ...body,
          id: String(isEditing)
        });
        setIsEditing(null);
      } else {
        await apiPost('/api/contract/inside_contract', body);
      }

      setItemName('');
      setPrice('');
      setSelectedItem(null);
      fetchInsideContracts();
    } catch (e) {
      Alert.alert("Xato", "Saqlashda xatolik: " + e.message);
    } finally {
      setSaving(false);
    }
  };

  const onEditSelect = () => {
    setActionModal(false);
    setIsEditing(selectedItem.id);
    setItemName(selectedItem.name);
    const numOnly = selectedItem.price.replace(/[^\d.]/g, '');
    setPrice(numOnly);
  };

  const onDeleteSelect = async () => {
    if (!selectedItem?.id) return;
    setActionModal(false);
    Alert.alert("O'chirish", "Ushbu bandni o'chirmoqchimisiz?", [
      { text: "Bekor qilish", style: "cancel" },
      { 
        text: "O'chirish", 
        style: "destructive", 
        onPress: async () => {
          try {
            await apiDelete(`/api/contract/insidecontract_delete/${selectedItem.id}`);
            setInsideContracts(prev => prev.filter(i => i.id !== selectedItem.id));
          } catch (e) {
            Alert.alert("Xato", "O'chirishda xatolik yuz berdi");
          }
        }
      }
    ]);
  };

  const toggleSituation = async (item) => {
    const nextValue = item.situation === "true" ? "false" : "true";
    setInsideContracts(prev => prev.map(i => i.id === item.id ? { ...i, situation: nextValue } : i));

    try {
      await apiPut('/api/contract/insidecontract_update', {
        id: String(item.id),
        contract_id: String(item.contract_id),
        name: item.name,
        price: item.price,
        situation: nextValue
      });
    } catch (e) {
      Alert.alert("Xato", "Holatni o'zgartirib bo'lmadi.");
      fetchInsideContracts();
    }
  };

  return (
    <SafeAreaView style={s.wrap}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={s.title} numberOfLines={1}>{contract.contract_name || 'Tafsilotlar'}</Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={[s.formCard, isEditing && s.formEditActive]}>
          <Text style={s.formLabel}>{isEditing ? "TAHRIRLASH REJIMI" : "YANGI QO'SHISH"}</Text>
          <TextInput 
            style={s.input} 
            placeholder="Mahsulot yoki xizmat nomi" 
            placeholderTextColor="#555" 
            value={itemName} 
            onChangeText={setItemName} 
          />
          <TextInput 
            style={s.input} 
            placeholder="Narxi (faqat raqam)" 
            placeholderTextColor="#555" 
            value={price} 
            onChangeText={setPrice} 
            keyboardType="numeric" 
          />
          
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TouchableOpacity style={[s.addBtn, { flex: 1 }]} onPress={handlePressSave} disabled={saving}>
              {saving ? <ActivityIndicator color="#fff" /> : <Text style={s.addText}>{isEditing ? "SAQLASH" : "QO'SHISH"}</Text>}
            </TouchableOpacity>
            
            {isEditing && (
              <TouchableOpacity style={s.cancelFormBtn} onPress={() => { setIsEditing(null); setItemName(''); setPrice(''); }}>
                <Ionicons name="close-circle" size={24} color="#fff" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>

      <View style={s.tableHeader}>
        <Text style={[s.hCell, { flex: 3 }]}>Nomi</Text>
        <Text style={[s.hCell, { flex: 2, textAlign: 'center' }]}>Narxi</Text>
        <Text style={[s.hCell, { flex: 1, textAlign: 'right' }]}>Holat</Text>
      </View>

      <FlatList
        data={insideContracts}
        keyExtractor={(item) => String(item.id)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#00A3FF" />}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={() => !loadingList && <Text style={s.emptyText}>Ma'lumot topilmadi</Text>}
        renderItem={({ item }) => {
          const isTrue = item.situation === "true";
          return (
            <TouchableOpacity
              style={[s.row, isTrue && s.rowActive]}
              onLongPress={() => { setSelectedItem(item); setActionModal(true); }}
              delayLongPress={500}
              activeOpacity={0.8}
            >
              <View style={{ flex: 3 }}>
                <Text style={[s.cell, isTrue && s.textActive]}>{item.name}</Text>
              </View>
              <View style={{ flex: 2 }}>
                <Text style={[s.cell, { textAlign: 'center' }, isTrue && s.textActive]}>{item.price}</Text>
              </View>
              
              <View style={{ flex: 1, alignItems: 'flex-end' }}>
                <TouchableOpacity
                  style={[s.toggleBtn, isTrue ? s.btnPlus : s.btnMinus]}
                  onPress={() => toggleSituation(item)}
                >
                  <Text style={s.btnText}>{isTrue ? "+" : "-"}</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* Pul birligi Modali */}
      <Modal visible={currModal} transparent animationType="slide">
        <TouchableOpacity style={s.overlay} activeOpacity={1} onPress={() => setCurrModal(false)}>
          <View style={s.bottomModal}>
            <View style={s.dragIndicator} />
            <Text style={s.modalTitle}>Valyutani tanlang</Text>
            {CURRENCIES.map(c => (
              <TouchableOpacity key={c.symbol} style={s.optBtn} onPress={() => executeSave(c.symbol)}>
                <Text style={s.optText}>{c.label} ({c.symbol})</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Action Modal */}
      <Modal visible={actionModal} transparent animationType="fade">
        <TouchableOpacity style={s.overlay} activeOpacity={1} onPress={() => setActionModal(false)}>
          <View style={s.centerModal}>
            <Ionicons name="settings-outline" size={32} color="#00A3FF" style={{ alignSelf: 'center', marginBottom: 10 }} />
            <Text style={s.modalTitle} numberOfLines={1}>{selectedItem?.name}</Text>
            <Text style={s.modalSub}>Tahrirlash yoki o'chirishni tanlang</Text>
            
            <TouchableOpacity style={s.optBtn} onPress={onEditSelect}>
              <View style={s.rowBtn}>
                <Ionicons name="create-outline" size={20} color="#fff" />
                <Text style={s.optText}>Tahrirlash</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={[s.optBtn, { backgroundColor: '#3d1a1a' }]} onPress={onDeleteSelect}>
              <View style={s.rowBtn}>
                <Ionicons name="trash-outline" size={20} color="#FF5555" />
                <Text style={[s.optText, { color: '#FF5555' }]}>O'chirish</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={s.cancelBtn} onPress={() => setActionModal(false)}>
              <Text style={{ color: '#888', fontWeight: 'bold' }}>BEKOR QILISH</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#0A111F', padding: 16, paddingTop: Platform.OS === 'android' ? 40 : 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { color: '#fff', fontSize: 18, fontWeight: 'bold', flex: 1, textAlign: 'center', marginHorizontal: 10 },
  
  formCard: { backgroundColor: '#16213E', padding: 15, borderRadius: 16, marginBottom: 20, borderWidth: 1, borderColor: '#1F2E54', elevation: 5 },
  formEditActive: { borderColor: '#00A3FF', backgroundColor: '#1A2A4D' },
  formLabel: { color: '#00A3FF', fontSize: 11, marginBottom: 10, fontWeight: 'bold', letterSpacing: 1 },
  input: { backgroundColor: '#0A111F', color: '#fff', padding: 14, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#1F2E54' },
  addBtn: { backgroundColor: '#00A3FF', padding: 15, borderRadius: 10, alignItems: 'center' },
  addText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  cancelFormBtn: { backgroundColor: '#2C3E50', paddingHorizontal: 15, borderRadius: 10, justifyContent: 'center' },

  tableHeader: { flexDirection: 'row', paddingHorizontal: 15, marginBottom: 10 },
  hCell: { color: '#556688', fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase' },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#16213E', padding: 14, borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: '#1F2E54' },
  rowActive: { backgroundColor: 'rgba(46, 204, 113, 0.1)', borderColor: '#2ECC71' },
  cell: { color: '#fff', fontSize: 14 },
  textActive: { color: '#2ECC71', fontWeight: 'bold' },

  toggleBtn: { width: 45, height: 35, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnMinus: { backgroundColor: '#2C3E50' },
  btnPlus: { backgroundColor: '#2ECC71' },
  btnText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },

  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  centerModal: { backgroundColor: '#121B2E', borderRadius: 24, padding: 25, width: width * 0.85, borderWidth: 1, borderColor: '#1F2E54' },
  bottomModal: { backgroundColor: '#121B2E', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, width: '100%', position: 'absolute', bottom: 0, paddingBottom: 40 },
  dragIndicator: { width: 40, height: 4, backgroundColor: '#1F2E54', borderRadius: 10, alignSelf: 'center', marginBottom: 20 },
  modalTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 5 },
  modalSub: { color: '#888', textAlign: 'center', marginBottom: 20, fontSize: 13 },
  optBtn: { backgroundColor: '#16213E', borderRadius: 14, padding: 18, marginBottom: 10, alignItems: 'center', borderWidth: 1, borderColor: '#1F2E54' },
  rowBtn: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  optText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  cancelBtn: { marginTop: 10, padding: 15, alignItems: 'center' },
  emptyText: { color: '#556688', textAlign: 'center', marginTop: 30 },
});