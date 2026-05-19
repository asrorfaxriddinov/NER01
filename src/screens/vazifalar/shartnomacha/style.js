import { StyleSheet, Dimensions } from 'react-native';
import { colors } from '../../../theme/theme';

const { width } = Dimensions.get('window');

export const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  formCard: { 
    backgroundColor: colors.card, padding: 15, borderRadius: 12, 
    marginBottom: 20, borderWidth: 1, borderColor: colors.cardBorder 
  },
  formEditActive: { borderColor: colors.accent, backgroundColor: '#1A2A4D' },
  formLabel: { color: colors.muted, fontSize: 12, marginBottom: 8, fontWeight: 'bold' },
  input: { 
    backgroundColor: colors.bg, color: '#fff', padding: 12, 
    borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: colors.cardBorder 
  },
  addBtn: { backgroundColor: colors.accent, padding: 14, borderRadius: 8, alignItems: 'center' },
  addText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  
  // Table
  tableHeader: { flexDirection: 'row', paddingHorizontal: 10, marginBottom: 10 },
  hCell: { color: colors.muted, fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase' },
  row: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, 
    padding: 12, borderRadius: 10, marginBottom: 8, borderWidth: 1, borderColor: colors.cardBorder 
  },
  rowActive: { backgroundColor: '#1B3C2E', borderColor: colors.success },
  cell: { color: '#fff', fontSize: 14 },
  textActive: { color: colors.success, fontWeight: 'bold' },

  // Modals
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', alignItems: 'center' },
  centerModal: { 
    backgroundColor: colors.card, borderRadius: 24, padding: 25, 
    width: width * 0.85, borderWidth: 1, borderColor: colors.cardBorder 
  },
  bottomModal: { 
    backgroundColor: colors.card, borderRadius: 24, padding: 25, 
    width: '100%', position: 'absolute', bottom: 30 
  },
  optBtn: { backgroundColor: '#1E3050', borderRadius: 12, padding: 15, marginBottom: 10, alignItems: 'center' },
  optText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});