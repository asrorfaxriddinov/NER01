// src/screens/HRContractsScreen.jsx
import React, { useState } from 'react';
import {
  ScrollView, View, Text, TextInput,
  TouchableOpacity, StyleSheet, Modal, Linking,
} from 'react-native';

const C = {
  bg: '#0D0F14', card: '#181C25', surface: '#1E2330',
  border: '#2A2F3D', accent: '#5B9EF8', accentDim: 'rgba(91,158,248,0.13)',
  text: '#fbfcfd', sub: '#ffffff', muted: '#fcfdff',
  ok: '#3DD68C', warn: '#F4B942',
};
const S = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20 };
const R = { sm: 8, md: 12, lg: 16 };
const PERSONS = ['Istam aka', 'Fazliddin aka', 'Azam aka'];

// ── PERSON MODAL ──────────────────────────────────────────────────────────────
function PersonModal({ visible, selected, onSelect, onClose }) {
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <TouchableOpacity style={s.overlay} onPress={onClose} activeOpacity={1}>
        <View style={s.modalBox}>
          <Text style={s.modalTitle}>MAS'UL SHAXS</Text>
          {PERSONS.map(p => (
            <TouchableOpacity
              key={p}
              style={[s.personRow, p === selected && s.personRowOn]}
              onPress={() => { onSelect(p); onClose(); }}
            >
              <View style={[s.ava, p === selected && s.avaOn]}>
                <Text style={s.avaText}>{p[0]}</Text>
              </View>
              <Text style={[s.personName, p === selected && { color: C.accent }]}>{p}</Text>
              {p === selected && <Text style={{ color: C.accent, fontSize: 16 }}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

// ── ADD FORM ──────────────────────────────────────────────────────────────────
function AddForm({ onSave, onCancel }) {
  const [f, setF] = useState({ name: '', number: '', pdfName: '', pdfUri: '', deadline: '', responsible: '' });
  const [picker, setPicker] = useState(false);

  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const fakePdf = () => set('pdfName', `shartnoma_${Date.now()}.pdf`);
  const ok = f.name && f.number && f.deadline && f.responsible;

  return (
    <View style={s.form}>
      <View style={s.formHead}>
        <Text style={s.formTitle}>YANGI SHARTNOMA</Text>
        <TouchableOpacity onPress={onCancel}><Text style={{ color: C.muted, fontSize: 18 }}>✕</Text></TouchableOpacity>
      </View>

      {[
        { k: 'name', label: 'SHARTNOMA NOMI', ph: 'Nomini kiriting...' },
        { k: 'number', label: 'RAQAM', ph: '№ 2025-001' },
        { k: 'deadline', label: 'MUDDAT', ph: '31.12.2025' },
      ].map(({ k, label, ph }) => (
        <View key={k} style={s.field}>
          <Text style={s.flabel}>{label}</Text>
          <TextInput
            value={f[k]} onChangeText={v => set(k, v)}
            placeholder={ph} placeholderTextColor={C.muted} style={s.input}
          />
        </View>
      ))}

      <View style={s.field}>
        <Text style={s.flabel}>SHARTNOMA (PDF)</Text>
        <TouchableOpacity style={s.pdfBtn} onPress={fakePdf}>
          {f.pdfName
            ? <View style={s.row}>
                <Text style={{ fontSize: 16 }}>📄</Text>
                <Text style={[s.pdfFileName, { flex: 1 }]} numberOfLines={1}>{f.pdfName}</Text>
                <TouchableOpacity onPress={() => set('pdfName', '')}>
                  <Text style={{ color: C.muted }}>✕</Text>
                </TouchableOpacity>
              </View>
            : <View style={s.row}>
                <Text style={{ fontSize: 18 }}>⬆️</Text>
                <Text style={{ color: C.muted, fontSize: 12 }}>PDF yuklash uchun bosing</Text>
              </View>
          }
        </TouchableOpacity>
      </View>

      <View style={s.field}>
        <Text style={s.flabel}>MAS'UL SHAXS</Text>
        <TouchableOpacity style={[s.input, { justifyContent: 'center', height: 44 }]} onPress={() => setPicker(true)}>
          {f.responsible
            ? <View style={s.row}>
                <View style={s.ava}><Text style={s.avaText}>{f.responsible[0]}</Text></View>
                <Text style={{ color: C.text, fontSize: 13 }}>{f.responsible}</Text>
              </View>
            : <Text style={{ color: C.muted, fontSize: 13 }}>Tanlash uchun bosing →</Text>
          }
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={[s.saveBtn, !ok && { opacity: 0.4 }]} onPress={() => ok && onSave(f)} activeOpacity={ok ? 0.8 : 1}>
        <Text style={s.saveTxt}>✓ Saqlash</Text>
      </TouchableOpacity>

      <PersonModal visible={picker} selected={f.responsible} onSelect={v => set('responsible', v)} onClose={() => setPicker(false)} />
    </View>
  );
}

// ── CONTRACT CARD ─────────────────────────────────────────────────────────────
function ContractCard({ contract, idx, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [f, setF] = useState({ ...contract });
  const [picker, setPicker] = useState(false);

  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const openPdf = () => contract.pdfUri && Linking.openURL(contract.pdfUri);
  const fakePdf = () => set('pdfName', `shartnoma_${Date.now()}.pdf`);
  const ok = f.name && f.number && f.deadline && f.responsible;

  const handleUpdate = () => {
    if (!ok) return;
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    const editedAt = `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    onEdit({ ...f, savedAt: editedAt });
    setEditing(false);
  };

  // ── EDIT MODE ──
  if (editing) {
    return (
      <View style={[s.card, { borderColor: C.warn + '55' }]}>
        <View style={s.formHead}>
          <Text style={[s.formTitle, { color: C.warn }]}>TAHRIRLASH</Text>
          <TouchableOpacity onPress={() => { setF({ ...contract }); setEditing(false); }}>
            <Text style={{ color: C.muted, fontSize: 18 }}>✕</Text>
          </TouchableOpacity>
        </View>

        {[
          { k: 'name', label: 'SHARTNOMA NOMI', ph: 'Nomini kiriting...' },
          { k: 'number', label: 'RAQAM', ph: '№ 2025-001' },
          { k: 'deadline', label: 'MUDDAT', ph: '31.12.2025' },
        ].map(({ k, label, ph }) => (
          <View key={k} style={s.field}>
            <Text style={s.flabel}>{label}</Text>
            <TextInput value={f[k]} onChangeText={v => set(k, v)} placeholder={ph} placeholderTextColor={C.muted} style={s.input} />
          </View>
        ))}

        <View style={s.field}>
          <Text style={s.flabel}>SHARTNOMA (PDF)</Text>
          <TouchableOpacity style={s.pdfBtn} onPress={fakePdf}>
            {f.pdfName
              ? <View style={s.row}>
                  <Text style={{ fontSize: 16 }}>📄</Text>
                  <Text style={[s.pdfFileName, { flex: 1 }]} numberOfLines={1}>{f.pdfName}</Text>
                  <TouchableOpacity onPress={() => set('pdfName', '')}><Text style={{ color: C.muted }}>✕</Text></TouchableOpacity>
                </View>
              : <View style={s.row}>
                  <Text style={{ fontSize: 18 }}>⬆️</Text>
                  <Text style={{ color: C.muted, fontSize: 12 }}>PDF yuklash uchun bosing</Text>
                </View>
            }
          </TouchableOpacity>
        </View>

        <View style={s.field}>
          <Text style={s.flabel}>MAS'UL SHAXS</Text>
          <TouchableOpacity style={[s.input, { justifyContent: 'center', height: 44 }]} onPress={() => setPicker(true)}>
            {f.responsible
              ? <View style={s.row}>
                  <View style={s.ava}><Text style={s.avaText}>{f.responsible[0]}</Text></View>
                  <Text style={{ color: C.text, fontSize: 13 }}>{f.responsible}</Text>
                </View>
              : <Text style={{ color: C.muted, fontSize: 13 }}>Tanlash uchun bosing →</Text>
            }
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={[s.saveBtn, { backgroundColor: C.warn }, !ok && { opacity: 0.4 }]} onPress={handleUpdate} activeOpacity={ok ? 0.8 : 1}>
          <Text style={s.saveTxt}>✓ Saqlash</Text>
        </TouchableOpacity>

        <PersonModal visible={picker} selected={f.responsible} onSelect={v => set('responsible', v)} onClose={() => setPicker(false)} />
      </View>
    );
  }

  // ── VIEW MODE ──
  return (
    <View style={[s.card, contract.confirmed && { borderColor: C.ok + '66' }]}>
      <View style={s.cardTop}>
        <View style={s.indexBox}>
          <Text style={s.indexTxt}>{String(idx + 1).padStart(2, '0')}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.cardName} numberOfLines={1}>{contract.name}</Text>
          <Text style={s.cardNum}>{contract.number}</Text>
        </View>
        <View style={{ alignItems: 'flex-end', gap: 4 }}>
          <TouchableOpacity style={s.editBtn} onPress={() => setEditing(true)}>
            <Text style={s.editTxt}>✏️ Edit</Text>
          </TouchableOpacity>
          <Text style={s.savedAt}>{contract.savedAt}</Text>
        </View>
      </View>

      <View style={s.divider} />

      <View style={s.metaRow}>
        <TouchableOpacity style={s.metaCol} onPress={openPdf} activeOpacity={0.7}>
          <Text style={s.metaLabel}>FAYL</Text>
          <View style={s.row}>
            <Text style={{ fontSize: 12 }}>📄</Text>
            <Text style={[s.metaVal, { color: C.accent }]} numberOfLines={1}>{contract.pdfName || '—'}</Text>
          </View>
        </TouchableOpacity>

        <View style={s.vline} />

        <View style={s.metaCol}>
          <Text style={s.metaLabel}>MUDDAT</Text>
          <View style={s.row}>
            <Text style={{ fontSize: 12 }}>📅</Text>
            <Text style={[s.metaVal, { color: C.warn }]}>{contract.deadline}</Text>
          </View>
        </View>

        <View style={s.vline} />

        <View style={s.metaCol}>
          <Text style={s.metaLabel}>MAS'UL</Text>
          <View style={s.row}>
            <Text style={{ fontSize: 12 }}>👤</Text>
            <Text style={[s.metaVal, { color: C.ok }]} numberOfLines={1}>{contract.responsible}</Text>
          </View>
        </View>
      </View>

      <View style={s.divider} />

      <TouchableOpacity
        style={[s.confirmBtn, contract.confirmed && s.confirmBtnDone]}
        onPress={() => onEdit({ ...contract, confirmed: !contract.confirmed })}
        activeOpacity={0.8}
      >
        <Text style={s.confirmIcon}>{contract.confirmed ? '✓' : '◎'}</Text>
        <Text style={[s.confirmTxt, contract.confirmed && { color: C.ok }]}>
          {contract.confirmed ? 'Tasdiqlandi' : 'Tasdiqlash'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────────
export default function HRContractsScreen() {
  const [contracts, setContracts] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const handleSave = form => {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    const savedAt = `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    setContracts(prev => [...prev, { id: Date.now(), ...form, savedAt }]);
    setShowForm(false);
  };

  const handleEdit = (updated) => {
    setContracts(prev => prev.map(c => c.id === updated.id ? updated : c));
  };

  return (
    <View style={s.root}>
      <View style={s.header}>
        <View>
          <Text style={s.hTitle}>Shartnomala</Text>
          <Text style={s.hSub}>HR Menejer bo'limi</Text>
        </View>
        {!showForm && (
          <TouchableOpacity style={s.addBtn} onPress={() => setShowForm(true)}>
            <Text style={s.addTxt}>+ Qo'shish</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={s.content}>
        {showForm && <AddForm onSave={handleSave} onCancel={() => setShowForm(false)} />}

        {contracts.length === 0 && !showForm && (
          <View style={s.empty}>
            <Text style={{ fontSize: 44 }}>📋</Text>
            <Text style={s.emptyTitle}>Shartnomalar yo'q</Text>
            <Text style={s.emptyText}>«+ Qo'shish» tugmasini bosib yangi shartnoma kiriting</Text>
          </View>
        )}

        {contracts.length > 0 && (
          <>
            <View style={s.listHead}>
              <Text style={s.listLabel}>SHARTNOMALAR RO'YXATI</Text>
              <View style={s.badge}><Text style={s.badgeTxt}>{contracts.length} ta</Text></View>
            </View>
            {contracts.map((c, i) => <ContractCard key={c.id} contract={c} idx={i} onEdit={handleEdit} />)}
          </>
        )}
      </ScrollView>
    </View>
  );
}

// ── STYLES ────────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  row: { flexDirection: 'row', alignItems: 'center', gap: S.sm },

  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: S.lg, paddingTop: S.xl, paddingBottom: S.md, borderBottomWidth: 1, borderBottomColor: C.border },
  hTitle: { color: C.text, fontSize: 21, fontWeight: '700', letterSpacing: -0.4 },
  hSub: { color: C.muted, fontSize: 12, marginTop: 2 },
  addBtn: { backgroundColor: C.accent, borderRadius: R.sm, paddingHorizontal: S.md, paddingVertical: S.sm },
  addTxt: { color: '#000', fontSize: 13, fontWeight: '700' },
  content: { padding: S.lg, paddingBottom: 48 },

  // Form
  form: { backgroundColor: C.card, borderWidth: 1, borderColor: C.accent + '44', borderRadius: R.lg, padding: S.lg, marginBottom: S.lg },
  formHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: S.md },
  formTitle: { color: C.accent, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  field: { marginBottom: S.md },
  flabel: { color: C.muted, fontSize: 9, fontWeight: '700', letterSpacing: 0.8, marginBottom: 5 },
  input: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderRadius: R.sm, paddingHorizontal: S.md, paddingVertical: S.sm + 3, color: C.text, fontSize: 13 },
  pdfBtn: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderRadius: R.sm, borderStyle: 'dashed', padding: S.md },
  pdfFileName: { color: C.ok, fontSize: 11 },
  saveBtn: { backgroundColor: C.accent, borderRadius: R.sm, paddingVertical: S.md, alignItems: 'center', marginTop: 4 },
  saveTxt: { color: '#000', fontSize: 14, fontWeight: '700' },

  // Modal
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', alignItems: 'center', padding: S.xl },
  modalBox: { backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderRadius: R.lg, padding: S.lg, width: '100%', maxWidth: 300 },
  modalTitle: { color: C.muted, fontSize: 9, letterSpacing: 1.2, fontWeight: '700', marginBottom: S.md },
  personRow: { flexDirection: 'row', alignItems: 'center', gap: S.md, padding: S.sm, borderRadius: R.sm, marginBottom: 2 },
  personRowOn: { backgroundColor: C.accentDim },
  personName: { color: C.text, fontSize: 14, flex: 1 },
  ava: { width: 34, height: 34, borderRadius: 17, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  avaOn: { backgroundColor: C.accentDim, borderColor: C.accent + '66' },
  avaText: { color: C.accent, fontSize: 13, fontWeight: '700' },

  // Empty
  empty: { alignItems: 'center', paddingTop: 90, gap: S.sm },
  emptyTitle: { color: C.text, fontSize: 17, fontWeight: '700', marginTop: S.sm },
  emptyText: { color: C.muted, fontSize: 12, textAlign: 'center', lineHeight: 19, paddingHorizontal: S.xl },

  // List header
  listHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: S.md },
  listLabel: { color: C.muted, fontSize: 9, letterSpacing: 1.2, fontWeight: '700' },
  badge: { backgroundColor: C.accentDim, borderRadius: 6, paddingHorizontal: S.sm, paddingVertical: 2, borderWidth: 1, borderColor: C.accent + '33' },
  badgeTxt: { color: C.accent, fontSize: 10, fontWeight: '700' },

  // Card
  card: { backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderRadius: R.lg, padding: S.md, marginBottom: S.sm + 2 },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: S.md },
  indexBox: { width: 34, height: 34, borderRadius: R.sm, backgroundColor: C.accentDim, borderWidth: 1, borderColor: C.accent + '33', alignItems: 'center', justifyContent: 'center' },
  indexTxt: { color: C.accent, fontSize: 12, fontWeight: '700' },
  cardName: { color: C.text, fontSize: 13, fontWeight: '600' },
  cardNum: { color: C.sub, fontSize: 11, marginTop: 1 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: C.ok },
  editBtn: { backgroundColor: C.accentDim, borderWidth: 1, borderColor: C.accent + '44', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  editTxt: { color: C.accent, fontSize: 10, fontWeight: '600' },
  savedAt: { color: C.muted, fontSize: 9 },
  divider: { height: 1, backgroundColor: C.border, marginVertical: S.sm },

  // Meta 3-column
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  metaCol: { flex: 1, paddingHorizontal: S.xs },
  vline: { width: 1, height: 30, backgroundColor: C.border },
  metaLabel: { color: C.muted, fontSize: 8, fontWeight: '700', letterSpacing: 0.6, marginBottom: 4 },
  metaVal: { color: C.text, fontSize: 11, fontWeight: '600', flexShrink: 1 },

  // Confirm button
  confirmBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: 'rgba(91,158,248,0.13)', borderWidth: 1, borderColor: 'rgba(91,158,248,0.35)',
    borderRadius: 10, paddingVertical: 11,
  },
  confirmBtnDone: {
    backgroundColor: 'rgba(61,214,140,0.12)', borderColor: 'rgba(61,214,140,0.4)',
  },
  confirmIcon: { fontSize: 16, color: C.accent },
  confirmTxt: { fontSize: 14, fontWeight: '700', color: C.accent, letterSpacing: 0.3 },
});