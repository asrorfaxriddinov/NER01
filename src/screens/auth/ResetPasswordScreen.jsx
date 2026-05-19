import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator,
  KeyboardAvoidingView, Platform, ScrollView,
  Keyboard, TouchableWithoutFeedback
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../theme/theme';
import { confirmNewPassword } from '../../services/authApi';

export default function ResetPasswordScreen({ route, navigation }) {
  const { email } = route.params;

  const [code, setCode]           = useState('');
  const [newPass, setNewPass]     = useState('');
  const [showPass, setShowPass]   = useState(false);
  const [focusedField, setFocused] = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');

  const handleConfirm = async () => {
    if (!code.trim() || !newPass.trim()) return;

    setError('');
    setLoading(true);

    try {
      await confirmNewPassword({
        code:         parseInt(code, 10),
        email:        email,
        new_password: newPass,
      });

      navigation.reset({ index: 0, routes: [{ name: 'Login' }] });

    } catch (e) {
      setError(e.message || 'Noma\'lum xatolik');
    } finally {
      setLoading(false);
    }
  };

  const isReady = code.trim().length > 0 && newPass.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* ── Header ── */}
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <Ionicons name="shield-checkmark-outline" size={32} color={colors.accent} />
            </View>
            <Text style={styles.title}>Yangi parol</Text>
            <Text style={styles.subtitle}>
              <Text style={styles.emailText}>{email}</Text>
              {'\n'}manzilingizga yuborilgan kodni kiriting
            </Text>
          </View>

          {/* ── Email (faqat ko'rsatish uchun) ── */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <View style={[styles.inputWrap, styles.inputWrapDisabled]}>
              <Ionicons name="mail-outline" size={18} color={colors.muted} style={styles.inputIcon} />
              <Text style={styles.inputDisabledText}>{email}</Text>
            </View>
          </View>

          {/* ── Kod ── */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Tasdiqlash kodi</Text>
            <View style={[styles.inputWrap, focusedField === 'code' && styles.inputWrapFocused]}>
              <Ionicons
                name="keypad-outline"
                size={18}
                color={focusedField === 'code' ? colors.accent : colors.muted}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Emailga kelgan kod"
                placeholderTextColor={colors.muted + '80'}
                value={code}
                onChangeText={v => { setCode(v.replace(/\D/g, '')); setError(''); }}
                keyboardType="number-pad"
                onFocus={() => setFocused('code')}
                onBlur={() => setFocused(null)}
              />
              {code.length > 0 && (
                <TouchableOpacity onPress={() => setCode('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                  <Ionicons name="close-circle" size={17} color={colors.muted} />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* ── Yangi parol ── */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Yangi parol</Text>
            <View style={[styles.inputWrap, focusedField === 'pass' && styles.inputWrapFocused]}>
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={focusedField === 'pass' ? colors.accent : colors.muted}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Yangi parolni kiriting"
                placeholderTextColor={colors.muted + '80'}
                value={newPass}
                onChangeText={v => { setNewPass(v); setError(''); }}
                secureTextEntry={!showPass}
                autoCapitalize="none"
                autoCorrect={false}
                onFocus={() => setFocused('pass')}
                onBlur={() => setFocused(null)}
              />
              <TouchableOpacity
                onPress={() => setShowPass(p => !p)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons
                  name={showPass ? 'eye-off-outline' : 'eye-outline'}
                  size={18}
                  color={colors.muted}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* ── Xato ── */}
          {error ? (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle-outline" size={16} color="#e74c3c" />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* ── Tasdiqlash tugmasi ── */}
          <TouchableOpacity
            style={[styles.btn, (!isReady || loading) && styles.btnDisabled]}
            onPress={handleConfirm}
            disabled={!isReady || loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Text style={styles.btnText}>Yangi parolni tasdiqlash</Text>
                <Ionicons name="checkmark-circle-outline" size={18} color="#fff" />
              </>
            )}
          </TouchableOpacity>

          {/* ── Orqaga ── */}
          <TouchableOpacity
            style={styles.backRow}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back-outline" size={15} color={colors.muted} />
            <Text style={styles.backText}>Orqaga qaytish</Text>
          </TouchableOpacity>

        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop:        Platform.OS === 'ios' ? 60 : 40,
    paddingBottom:     40,
    justifyContent:    'center',
    flexGrow:          1,
  },
  header: {
    alignItems:   'center',
    marginBottom: 36,
  },
  iconCircle: {
    width:           72,
    height:          72,
    borderRadius:    36,
    backgroundColor: colors.accent + '18',
    alignItems:      'center',
    justifyContent:  'center',
    marginBottom:    16,
    borderWidth:     1,
    borderColor:     colors.accent + '30',
  },
  title: {
    fontSize:      24,
    fontWeight:    '700',
    color:         colors.text,
    marginBottom:  10,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize:   13,
    color:      colors.muted,
    textAlign:  'center',
    lineHeight: 20,
  },
  emailText: {
    color:      colors.accent,
    fontWeight: '600',
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize:      12,
    fontWeight:    '600',
    color:         colors.text,
    marginBottom:  6,
    marginLeft:    2,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  inputWrap: {
    flexDirection:     'row',
    alignItems:        'center',
    backgroundColor:   colors.card,
    borderRadius:      radius.md,
    borderWidth:       1.5,
    borderColor:       colors.cardBorder,
    paddingHorizontal: 14,
    height:            54,
  },
  inputWrapFocused: {
    borderColor:     colors.accent,
    backgroundColor: colors.accent + '06',
  },
  inputWrapDisabled: {
    opacity: 0.6,
  },
  inputIcon: { marginRight: 10 },
  input: {
    flex:     1,
    color:    colors.text,
    fontSize: 15,
  },
  inputDisabledText: {
    flex:     1,
    color:    colors.muted,
    fontSize: 15,
  },
  errorBox: {
    flexDirection:   'row',
    alignItems:      'flex-start',
    gap:             8,
    backgroundColor: '#fdecea',
    borderRadius:    radius.md,
    borderLeftWidth: 3,
    borderLeftColor: '#e74c3c',
    padding:         12,
    marginBottom:    12,
  },
  errorText: {
    flex:       1,
    fontSize:   13,
    color:      '#c0392b',
    lineHeight: 18,
  },
  btn: {
    flexDirection:   'row',
    alignItems:      'center',
    justifyContent:  'center',
    gap:             8,
    backgroundColor: colors.accent,
    height:          54,
    borderRadius:    radius.md,
    marginTop:       4,
    marginBottom:    20,
    shadowColor:     colors.accent,
    shadowOffset:    { width: 0, height: 4 },
    shadowOpacity:   0.3,
    shadowRadius:    8,
    elevation:       6,
  },
  btnDisabled: {
    opacity:      0.45,
    shadowOpacity: 0,
  },
  btnText: {
    color:         '#fff',
    fontSize:      15,
    fontWeight:    '700',
    letterSpacing: 0.2,
  },
  backRow: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'center',
    gap:            4,
  },
  backText: {
    fontSize: 13,
    color:    colors.muted,
  },
});