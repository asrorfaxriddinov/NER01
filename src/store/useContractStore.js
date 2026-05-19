import { create } from 'zustand';
import { contractService } from '../services/contractApi';

export const useContractStore = create((set, get) => ({
  contracts: [],
  loading: false,

  // Shartnomalarni yuklash
  fetchContracts: async () => {
    set({ loading: true });
    try {
      const data = await contractService.getAllContracts();
      set({ contracts: data?.contract || [] });
    } catch (error) {
      console.error("Yuklashda xato:", error);
    } finally {
      set({ loading: false });
    }
  },

  // ... oldingi kodlar ichiga qo'shing
insideContracts: [],

fetchInsideContracts: async (contractId) => {
  set({ loading: true });
  try {
    const data = await contractService.getInsideContracts();
    const mine = (data?.all || []).filter(item => String(item.contract_id) === String(contractId));
    set({ insideContracts: mine });
  } finally {
    set({ loading: false });
  }
},

saveInsideContract: async (body, isEdit) => {
  try {
    if (isEdit) {
      await contractService.updateInsideContract(body);
    } else {
      await contractService.addInsideContract(body);
    }
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
},

deleteInside: async (id) => {
  await contractService.deleteInsideContract(id);
  set({ insideContracts: get().insideContracts.filter(i => i.id !== id) });
},
  // Yangi shartnoma qo'shish yoki tahrirlash
  saveContract: async (formData, isEdit, body = null) => {
    set({ loading: true });
    try {
      if (isEdit) {
        await contractService.updateContract(body);
      } else {
        await contractService.createContract(formData);
      }
      await get().fetchContracts(); // Ro'yxatni yangilash
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    } finally {
      set({ loading: false });
    }
  },

  // O'chirish
  deleteContract: async (id) => {
    try {
      await contractService.deleteContract(id);
      set({ contracts: get().contracts.filter(c => (c.id || c.ID) !== id) });
    } catch (error) {
      console.error("O'chirishda xato:", error);
    }
  }
  
}));