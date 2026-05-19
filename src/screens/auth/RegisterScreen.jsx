import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, ActivityIndicator,
  Alert, KeyboardAvoidingView, Platform,
  Keyboard, TouchableWithoutFeedback
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing, radius } from '../../theme/theme';
import { registerUser } from '../../services/authApi';

const EMAIL_CACHE_KEY = 'cached_email';

const FIELDS = [
  { key: 'first_name', label: 'Ism', icon: 'person-outline', placeholder: 'Masalan: Ali', kb: 'default', cap: 'words', secure: false },
  { key: 'last_name', label: 'Familiya', icon: 'person-outline', placeholder: 'Masalan: Valiyev', kb: 'default', cap: 'words', secure: false },
  { key: 'email', label: 'Email manzil', icon: 'mail-outline', placeholder: 'ali@example.com', kb: 'email-address', cap: 'none', secure: false },
  { key: 'password', label: 'Parol', icon: 'lock-closed-outline', placeholder: '••••••••', kb: 'default', cap: 'none', secure: true },
];

export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', password: '' });
  const [focused, setFocused] = useState(null);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    for (const f of FIELDS) {
      if (!form[f.key]?.trim()) {
        Alert.alert('Maydon bo\'sh', `«${f.label}» kiritilishi shart`);
        return false;
      }
    }
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailReg.test(form.email)) {
      Alert.alert('Email noto\'g\'ri', 'To\'g\'ri email manzil kiriting');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      setLoading(true);
      const emailToCache = form.email.trim().toLowerCase();

      await registerUser({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: emailToCache,
        password: form.password,
        code: 0,
      });

      await AsyncStorage.setItem(EMAIL_CACHE_KEY, emailToCache);
      navigation.navigate('OTP', { email: emailToCache });

    } catch (e) {
      Alert.alert('Xatolik', e.message || 'Noma\'lum xatolik');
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
          style={styles.scrollView}
          contentContainerStyle={styles.content} 
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ── Header ── */}
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <Ionicons name="person-add-outline" size={30} color={colors.accent} />
            </View>
            <Text style={styles.title}>Ro'yxatdan o'tish</Text>
            <Text style={styles.subtitle}>Ma'lumotlarni to'ldiring — tasdiqlash kodi yuboriladi</Text>
          </View>

          {/* ── Inputlar ── */}
          {FIELDS.map((f) => {
            const isFocused = focused === f.key;
            return (
              <View key={f.key} style={styles.inputGroup}>
                <Text style={styles.label}>{f.label}</Text>
                <View style={[styles.inputWrap, isFocused && styles.inputWrapFocused]}>
                  <Ionicons 
                    name={f.icon} 
                    size={18} 
                    color={isFocused ? colors.accent : colors.muted} 
                    style={styles.inputIcon} 
                  />
                  <TextInput
                    style={styles.input}
                    placeholder={f.placeholder}
                    placeholderTextColor={colors.muted + '80'}
                    value={form[f.key]}
                    onChangeText={v => setForm(prev => ({ ...prev, [f.key]: v }))}
                    keyboardType={f.kb}
                    autoCapitalize={f.cap}
                    secureTextEntry={f.secure && !showPass}
                    onFocus={() => setFocused(f.key)}
                    onBlur={() => setFocused(null)}
                  />
                  {f.secure && (
                    <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                      <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.muted} />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })}

          {/* ── Davom etish tugmasi ── */}
          <TouchableOpacity 
            style={[styles.btn, loading && styles.btnDisabled]} 
            onPress={handleSubmit} 
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Text style={styles.btnText}>Davom etish</Text>
                <Ionicons name="arrow-forward" size={18} color="#fff" />
              </>
            )}
          </TouchableOpacity>

          {/* ── Kirishga o'tish ── */}
          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Hisobingiz bormi? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Kirish</Text>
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
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop:    Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 40,
    flexGrow: 1, // Ekran kichik bo'lsa scroll bo'lishi, katta bo'lsa to'liq egallashi uchun
  },
  header: {
    alignItems:   'center',
    marginBottom: 28,
  },
  iconCircle: {
    width:           68,
    height:          68,
    borderRadius:    34,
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
    marginBottom:  8,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize:          13,
    color:             colors.muted,
    textAlign:         'center',
    lineHeight:        20,
    paddingHorizontal: 16,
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
    height:            52,
  },
  inputWrapFocused: {
    borderColor:     colors.accent,
    backgroundColor: colors.accent + '06',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex:       1,
    color:      colors.text,
    fontSize:   15,
    fontWeight: '400',
  },
  btn: {
    flexDirection:   'row',
    alignItems:      'center',
    justifyContent:  'center',
    gap:             8,
    backgroundColor: colors.accent,
    height:          54,
    borderRadius:    radius.md,
    marginTop:       10,
    marginBottom:    22,
    shadowColor:     colors.accent,
    shadowOffset:    { width: 0, height: 4 },
    shadowOpacity:   0.3,
    shadowRadius:    8,
    elevation:       6,
  },
  btnDisabled: {
    opacity:      0.55,
    shadowOpacity: 0,
  },
  btnText: {
    color:         '#fff',
    fontSize:      16,
    fontWeight:    '700',
    letterSpacing: 0.2,
  },
  loginRow: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'center',
    paddingBottom: 20, // Pastda ozroq joy qolishi uchun
  },
  loginText: {
    fontSize: 14,
    color:    colors.muted,
  },
  loginLink: {
    fontSize:           14,
    color:              colors.accent,
    fontWeight:         '600',
    textDecorationLine: 'underline',
  },
});