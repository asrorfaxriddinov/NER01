import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/theme'; // Yo'lga e'tibor bering

export const s = StyleSheet.create({
  mainWrapper: { flex: 1, backgroundColor: colors.bg },
  modalContent: { 
    backgroundColor: colors.card, 
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30, 
    height: '92%', 
    marginTop: 'auto' 
  },
  dragIndicator: { 
    width: 40, height: 5, 
    backgroundColor: colors.cardBorder, 
    borderRadius: 10, alignSelf: 'center', marginTop: 15 
  },
  label: { color: colors.muted, fontSize: 11, fontWeight: 'bold', marginBottom: 5 },
  input: { 
    backgroundColor: colors.inputBg, 
    borderRadius: 12, padding: 15, 
    color: '#fff', borderWidth: 1, borderColor: colors.cardBorder 
  },
  saveBtn: { 
    backgroundColor: colors.accent, 
    borderRadius: 15, padding: 20, alignItems: 'center' 
  },
  saveBtnEdit: { backgroundColor: colors.success },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  // ... qolgan stillarni ham shu yerga ko'chirasiz
});