import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator,
  KeyboardAvoidingView, Platform,
  ScrollView, Keyboard, TouchableWithoutFeedback
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../theme/theme';
import { sendResetCode } from '../../services/authApi';

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail]   = useState('');
  const [focused, setFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const handleSend = async () => {
    if (!email.trim()) return;

    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailReg.test(email)) {
      setError('To\'g\'ri email manzil kiriting');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await sendResetCode(email.trim());
      navigation.navigate('ResetPassword', { email: email.trim() });
    } catch (e) {
      setError(e.message || 'Noma\'lum xatolik');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View style={styles.container}>

            {/* ── Header ── */}
            <View style={styles.header}>
              <View style={styles.iconCircle}>
                <Ionicons name="key-outline" size={32} color={colors.accent} />
              </View>
              <Text style={styles.title}>Parolni tiklash</Text>
              <Text style={styles.subtitle}>
                Emailingizni kiriting — tasdiqlash kodi yuboriladi
              </Text>
            </View>

            {/* ── Email input ── */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email manzil</Text>
              <View style={[styles.inputWrap, focused && styles.inputWrapFocused]}>
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color={focused ? colors.accent : colors.muted}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="ali@example.com"
                  placeholderTextColor={colors.muted + '80'}
                  value={email}
                  onChangeText={v => { setEmail(v); setError(''); }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                />
                {email.length > 0 && (
                  <TouchableOpacity
                    onPress={() => { setEmail(''); setError(''); }}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Ionicons name="close-circle" size={17} color={colors.muted} />
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* ── Xato ── */}
            {error ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle-outline" size={16} color="#e74c3c" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* ── Yuborish tugmasi ── */}
            <TouchableOpacity
              style={[styles.btn, (!email.trim() || loading) && styles.btnDisabled]}
              onPress={handleSend}
              disabled={!email.trim() || loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <>
                  <Text style={styles.btnText}>Kod yuborish</Text>
                  <Ionicons name="send-outline" size={18} color="#fff" />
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
              <Text style={styles.backText}>Kirishga qaytish</Text>
            </TouchableOpacity>

          </View>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 40,
  },
  header: {
    alignItems:   'center',
    marginBottom: 40,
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
  inputIcon: { marginRight: 10 },
  input: {
    flex:     1,
    color:    colors.text,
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
    fontSize:      16,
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