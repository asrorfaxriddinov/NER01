import { apiGet, apiPost, apiPut, apiDelete } from './apiClient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

// Base URL ni Constants'dan yoki to'g'ridan-to'g'ri config'dan olamiz
const BASE_URL = Constants.expoConfig?.extra?.apiContractBaseUrl;

export const contractService = {
  
  // ==========================================
  // 1. ASOSIY SHARTNOMALAR (MAIN CONTRACTS)
  // ==========================================

  // Barcha shartnomalarni olish (Pagination bilan)
  getAllContracts: (page = 1, limit = 10) => {
    return apiGet(`/api/contract/all_contract?limit=${limit}&page=${page}`);
  },

  // Shartnomani o'chirish
  deleteContract: (id) => {
    return apiDelete(`/api/contract/contract_delete/${id}`);
  },

  // Yangi shartnoma yaratish (Multipart/Form-Data - Fayl bilan birga)
  createContract: async (formData) => {
    const token = await AsyncStorage.getItem('access_token');
    
    // Multipart so'rovlar uchun fetch'ning o'zidan foydalanish xavfsizroq
    const response = await fetch(`${BASE_URL}/api/contract/newcontract`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        // 'Content-Type': 'multipart/form-data' ni o'zi avtomatik belgilaydi (Boundary bilan)
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Xatolik: ${response.status}`);
    }
    return response.json();
  },

  // Shartnomani tahrirlash (JSON formatda)
  updateContract: (data) => {
    // data ichida: id, contract_name, contract_number, contract_deadline, responsible_person bo'lishi shart
    return apiPut('/api/contract/contract_update', data);
  },


  // ==========================================
  // 2. ICHKI KONTRAKTCHALAR (INSIDE CONTRACTS)
  // ==========================================

  // Barcha ichki kontraktlarni olish
  getInsideContracts: (page = 1, limit = 100) => {
    return apiGet(`/api/contract/all_insidecontract?limit=${limit}&page=${page}`);
  },

  // Yangi ichki element qo'shish
  addInsideContract: (data) => {
    // data: { contract_id, name, price, situation }
    return apiPost('/api/contract/inside_contract', data);
  },

  // Ichki elementni tahrirlash (Shu jumladan "situation"ni o'zgartirish)
  updateInsideContract: (data) => {
    // data: { id, contract_id, name, price, situation }
    return apiPut('/api/contract/insidecontract_update', data);
  },

  // Ichki elementni o'chirish
  deleteInsideContract: (id) => {
    return apiDelete(`/api/contract/insidecontract_delete/${id}`);
  }
};