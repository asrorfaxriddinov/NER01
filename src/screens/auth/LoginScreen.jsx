import React, { useState, useEffect } from 'react';
import {
  View, 
  Text, 
  TextInput, 
  TouchableOpacity,
  StyleSheet, 
  ActivityIndicator,
  KeyboardAvoidingView, 
  Platform,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing, radius } from '../../theme/theme';
import { loginUser } from '../../services/authApi';

const EMAIL_CACHE_KEY = 'cached_email';

export default function LoginScreen({ navigation }) {
  const [cachedEmail, setCachedEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // ── Keshdan emailni yuklab olish ──────────────────────────────────────────
  useEffect(() => {
    const loadEmail = async () => {
      try {
        const email = await AsyncStorage.getItem(EMAIL_CACHE_KEY);
        if (email) setCachedEmail(email);
      } catch (e) { 
        console.log('Emailni yuklashda xatolik'); 
      }
    };
    loadEmail();
  }, []);

  // ── Login funksiyasi ──────────────────────────────────────────────────────
  const handleLogin = async () => {
    if (!password.trim()) return;

    setErrorMsg('');
    setLoading(true);

    try {
      const data = await loginUser({ 
        email: cachedEmail.trim().toLowerCase(), 
        password: password 
      });

      const accessToken  = data.access  ?? data.accessToken  ?? data.token;
      const refreshToken = data.refresh ?? data.refreshToken ?? data.refresh_token;

      await AsyncStorage.multiSet([
        ['access_token', accessToken],
        ['refresh_token', refreshToken],
      ]);

      navigation.reset({ index: 0, routes: [{ name: 'Main' }] });

    } catch (e) {
      setErrorMsg(e.message || 'Parol noto\'g\'ri yoki serverda xatolik');
    } finally {
      setLoading(false);
    }
  }; 

  return (
    <KeyboardAvoidingView 
      style={styles.root} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      // Agar tepada header bo'lsa, bu qiymatni sozlash kerak (masalan: 64)
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View style={styles.container}>
            
            {/* Header qismi */}
            <View style={styles.header}>
              <View style={styles.iconCircle}>
                <Ionicons name="log-in-outline" size={32} color={colors.accent} />
              </View>
              <Text style={styles.title}>Kirish</Text>

              {cachedEmail ? (
                <View style={styles.emailBadge}>
                  <Ionicons name="person-circle-outline" size={16} color={colors.accent} />
                  <Text style={styles.emailBadgeText}>{cachedEmail}</Text>
                </View>
              ) : (
                <Text style={styles.subtitle}>Tizimga kirish uchun parolni kiriting</Text>
              )}
            </View>

            {/* Input qismi */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Parol</Text>
              <View style={[styles.inputWrap, focused && styles.inputWrapFocused]}>
                <Ionicons 
                  name="lock-closed-outline" 
                  size={18} 
                  color={focused ? colors.accent : colors.muted} 
                  style={styles.inputIcon} 
                />
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor={colors.muted + '80'}
                  value={password}
                  onChangeText={v => { setPassword(v); setErrorMsg(''); }}
                  secureTextEntry={!showPass}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                />
                <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                  <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.muted} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Parolni unutdingizmi */}
            <TouchableOpacity style={styles.forgotRow} onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.forgotText}>Parolni unutdingizmi?</Text>
            </TouchableOpacity>

            {/* Xatolik xabari */}
            {errorMsg ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle-outline" size={16} color="#e74c3c" />
                <Text style={styles.errorText}>{errorMsg}</Text>
              </View>
            ) : null}

            {/* Kirish tugmasi */}
            <TouchableOpacity 
              style={[styles.btn, (!password.trim() || loading) && styles.btnDisabled]} 
              onPress={handleLogin}
              disabled={!password.trim() || loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Text style={styles.btnText}>Kirish</Text>
                  <Ionicons name="arrow-forward" size={18} color="#fff" />
                </>
              )}
            </TouchableOpacity>

            {/* Ro'yxatdan o'tish */}
            <View style={styles.registerRow}>
              <Text style={styles.registerText}>Boshqa hisobdan kirishmi? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.registerLink}>Ro'yxatdan o'tish</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center', // Kontentni vertikal markazda saqlaydi
  },
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 40,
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
    fontSize:      26,
    fontWeight:    '700',
    color:         colors.text,
    marginBottom:  10,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 14,
    color:    colors.muted,
  },
  emailBadge: {
    flexDirection:     'row',
    alignItems:        'center',
    gap:               6,
    backgroundColor:   colors.accent + '15',
    borderRadius:      20,
    paddingVertical:   6,
    paddingHorizontal: 14,
    borderWidth:       1,
    borderColor:       colors.accent + '30',
  },
  emailBadgeText: {
    fontSize:   13,
    color:      colors.accent,
    fontWeight: '500',
  },
  inputGroup: {
    marginBottom: 8,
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
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex:     1,
    color:    colors.text,
    fontSize: 15,
  },
  forgotRow: {
    alignSelf:       'flex-end',
    marginBottom:    16,
    paddingVertical: 4,
  },
  forgotText: {
    fontSize:           13,
    color:              colors.accent,
    textDecorationLine: 'underline',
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
    marginBottom:    24,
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
  registerRow: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'center',
  },
  registerText: {
    fontSize: 14,
    color:    colors.muted,
  },
  registerLink: {
    fontSize:           14,
    color:              colors.accent,
    fontWeight:         '600',
    textDecorationLine: 'underline',
  },
});