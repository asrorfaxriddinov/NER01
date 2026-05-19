import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, Platform, KeyboardAvoidingView,
  Keyboard, Modal, TouchableWithoutFeedback, Alert, ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

const BASE_URL = Constants.expoConfig?.extra?.apiContractBaseUrl;
const MANAGERS = ['Istam Ibragimov', "Azam Jo'rayev", 'Fazliddin'];

export default function ModalScreen() {
  const navigation = useNavigation();
  const route      = useRoute();
  const mode       = route.params?.mode || 'create';
  const contract   = route.params?.contract || null;
  const isEdit     = mode === 'edit';

  const [name, setName]                         = useState('');
  const [number, setNumber]                     = useState('');
  const [date, setDate]                         = useState(new Date());
  const [showPicker, setShowPicker]             = useState(false);
  const [selectedManagers, setSelectedManagers] = useState([]);
  const [file, setFile]                         = useState(null);
  const [showManagerModal, setShowManagerModal] = useState(false);
  const [loading, setLoading]                   = useState(false);

  useEffect(() => {
    if (isEdit && contract) {
      setName(contract.contract_name || '');
      setNumber(contract.contract_number || '');
      if (contract.contract_deadline) {
        const parts = contract.contract_deadline.split('-');
        if (parts.length === 3) setDate(new Date(+parts[0], +parts[1] - 1, +parts[2]));
      }
      if (contract.responsible_person) {
        setSelectedManagers(contract.responsible_person.split(',').map(m => m.trim()).filter(Boolean));
      }
    }
  }, []);

  const toggleManager = (name) => {
    setSelectedManagers(prev => 
      prev.includes(name) ? prev.filter(m => m !== name) : [...prev, name]
    );
  };

  const handleSave = async () => {
    if (!name.trim() || !number.trim()) return Alert.alert('Xatolik', 'Malumotlarni kiriting');
    setLoading(true);
    try {
      const access = await AsyncStorage.getItem('access_token');
      if (isEdit) {
        const body = {
          id: contract.id,
          contract_name: name.trim(),
          contract_number: number.trim(),
          contract_deadline: date.toISOString().split('T')[0],
          responsible_person: selectedManagers.join(', '),
          contract_file_url: contract.contract_file_url || '',
        };
        const res = await fetch(`${BASE_URL}/api/contract/contract_update`, {
          method: 'PUT',
          headers: { 'Authorization': `Bearer ${access}`, 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error("Update xatosi");
      } else {
        const formData = new FormData();
        formData.append('contract_name', name.trim());
        formData.append('contract_number', number.trim());
        formData.append('contract_deadline', date.toISOString().split('T')[0]);
        formData.append('responsible_person', selectedManagers.join(', '));
        if (file) {
          formData.append('file', {
            uri: file.uri,
            name: file.name,
            type: file.mimeType || 'application/octet-stream'
          });
        }
        const res = await fetch(`${BASE_URL}/api/contract/newcontract`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${access}` },
          body: formData,
        });
        if (!res.ok) throw new Error("Yaratish xatosi");
      }
      navigation.goBack();
    } catch (e) {
      Alert.alert('Xato', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={s.mainWrapper}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={s.modalContent}>
            <View style={s.dragIndicator} />
            <Text style={s.modalTitle}>{isEdit ? 'TAHRIRLASH' : 'YANGI SHARTNOMA'}</Text>
            
            <ScrollView contentContainerStyle={s.scrollForm} showsVerticalScrollIndicator={false}>
              <Text style={s.label}>NOM</Text>
              <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Nomi..." placeholderTextColor="#444" />
              
              <Text style={s.label}>RAQAM</Text>
              <TextInput style={s.input} value={number} onChangeText={setNumber} placeholder="№..." placeholderTextColor="#444" />

              <Text style={s.label}>MUDDAT</Text>
              <TouchableOpacity style={s.input} onPress={() => setShowPicker(true)}>
                <Text style={{ color: '#fff' }}>{date.toISOString().split('T')[0]}</Text>
              </TouchableOpacity>
              {showPicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display="default"
                  onChange={(e, d) => { setShowPicker(false); if (d) setDate(d); }}
                />
              )}

              <Text style={s.label}>MAS'UL SHAXSLAR</Text>
              <TouchableOpacity style={s.input} onPress={() => setShowManagerModal(true)}>
                <Text style={{ color: selectedManagers.length ? '#fff' : '#444' }}>
                  {selectedManagers.length ? selectedManagers.join(', ') : 'Tanlang...'}
                </Text>
              </TouchableOpacity>

              <Text style={s.label}>HJJAT (PDF/IMAGE)</Text>
              <TouchableOpacity style={s.uploadBox} onPress={async () => {
                const res = await DocumentPicker.getDocumentAsync({ type: '*/*' });
                if (!res.canceled) setFile(res.assets[0]);
              }}>
                <Ionicons name="cloud-upload-outline" size={24} color="#00A3FF" />
                <Text style={s.uploadText}>{file ? file.name : 'Fayl tanlang'}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={s.saveBtn} onPress={handleSave} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.saveBtnText}>SAQLASH</Text>}
              </TouchableOpacity>
              <View style={{ height: 40 }} />
            </ScrollView>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      {/* Manager Select Modal */}
      <Modal visible={showManagerModal} transparent animationType="fade">
        <TouchableOpacity style={s.modalOverlay} activeOpacity={1} onPress={() => setShowManagerModal(false)}>
          <View style={s.managerBox}>
            <Text style={s.managerTitle}>Mas'ullarni tanlang</Text>
            {MANAGERS.map(m => (
              <TouchableOpacity key={m} style={s.managerItem} onPress={() => toggleManager(m)}>
                <Text style={s.managerText}>{m}</Text>
                {selectedManagers.includes(m) && <Ionicons name="checkmark-circle" size={20} color="#00A3FF" />}
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={s.doneBtn} onPress={() => setShowManagerModal(false)}>
              <Text style={s.doneBtnText}>Tayyor</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  mainWrapper: { flex: 1, backgroundColor: '#0A111F' },
  modalContent: { backgroundColor: '#121B2E', borderTopLeftRadius: 30, borderTopRightRadius: 30, height: '92%', marginTop: 'auto' },
  dragIndicator: { width: 40, height: 5, backgroundColor: '#1F2E54', borderRadius: 10, alignSelf: 'center', marginTop: 15 },
  modalTitle: { color: '#00A3FF', fontWeight: 'bold', fontSize: 15, textAlign: 'center', marginVertical: 20, letterSpacing: 2 },
  scrollForm: { paddingHorizontal: 25 },
  label: { color: '#444', fontSize: 11, fontWeight: 'bold', marginBottom: 8, marginLeft: 5 },
  input: { backgroundColor: '#16213E', borderRadius: 12, padding: 15, color: '#fff', borderWidth: 1, borderColor: '#1F2E54', marginBottom: 15 },
  uploadBox: { backgroundColor: '#16213E', borderRadius: 12, padding: 25, alignItems: 'center', borderStyle: 'dashed', borderWidth: 1, borderColor: '#00A3FF', marginBottom: 25 },
  uploadText: { color: '#888', marginTop: 10, fontSize: 13 },
  saveBtn: { backgroundColor: '#00A3FF', borderRadius: 15, padding: 20, alignItems: 'center', elevation: 10 },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  managerBox: { width: '80%', backgroundColor: '#16213E', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#1F2E54' },
  managerTitle: { color: '#fff', fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  managerItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#1F2E54' },
  managerText: { color: '#fff' },
  doneBtn: { marginTop: 15, backgroundColor: '#00A3FF', padding: 12, borderRadius: 10, alignItems: 'center' },
  doneBtnText: { color: '#fff', fontWeight: 'bold' }
});  