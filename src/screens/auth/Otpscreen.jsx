import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator,
  KeyboardAvoidingView, Platform,
  ScrollView, Keyboard, TouchableWithoutFeedback
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../theme/theme';
import { confirmEmail } from '../../services/authApi';

const CODE_LENGTH = 6;

export default function OTPScreen({ route, navigation }) {
  const { email } = route.params; 
  const [code, setCode]       = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const inputRef              = useRef(null);

  const handleConfirm = async () => {
    if (code.length < CODE_LENGTH) return;
    setError('');
    setLoading(true);
    try {
      await confirmEmail(email, parseInt(code, 10));
      navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    } catch (e) {
      setError(e.message || 'Noto\'g\'ri kod. Qayta urinib ko\'ring');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, CODE_LENGTH);
    setCode(digits);
    setError('');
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
                <Ionicons name="mail-open-outline" size={32} color={colors.accent} />
              </View>
              <Text style={styles.title}>Emailni tasdiqlang</Text>
              <Text style={styles.subtitle}>
                <Text style={styles.emailText}>{email}</Text>
                {'\n'}manzilingizga {CODE_LENGTH} xonali kod yuborildi
              </Text>
            </View>

            {/* ── Step indicator ── */}
            <View style={styles.steps}>
              {['Ma\'lumotlar', 'Tasdiqlash', 'Parol'].map((s, i) => (
                <View key={s} style={styles.stepItem}>
                  <View style={[styles.stepDot, i <= 1 && styles.stepDotActive]}>
                    {i === 0
                      ? <Ionicons name="checkmark" size={10} color="#fff" />
                      : i === 1
                        ? <Ionicons name="ellipse" size={8} color="#fff" />
                        : <View style={styles.stepDotInner} />
                    }
                  </View>
                  <Text style={[styles.stepLabel, i <= 1 && styles.stepLabelActive]}>{s}</Text>
                  {i < 2 && (
                    <View style={[styles.stepLine, i === 0 && styles.stepLineActive]} />
                  )}
                </View>
              ))}
            </View>

            {/* ── Kod input ── */}
            <TouchableOpacity
              style={styles.boxesWrap}
              activeOpacity={1}
              onPress={() => inputRef.current?.focus()}
            >
              {Array.from({ length: CODE_LENGTH }).map((_, i) => {
                const char     = code[i] || '';
                const isActive = code.length === i;
                return (
                  <View
                    key={i}
                    style={[
                      styles.box,
                      char      && styles.boxFilled,
                      isActive  && styles.boxActive,
                      error     && styles.boxError,
                    ]}
                  >
                    <Text style={styles.boxText}>{char || ''}</Text>
                    {isActive && <View style={styles.cursor} />}
                  </View>
                );
              })}
            </TouchableOpacity>

            {/* Yashirin haqiqiy input */}
            <TextInput
              ref={inputRef}
              value={code}
              onChangeText={handleChange}
              keyboardType="number-pad"
              maxLength={CODE_LENGTH}
              style={styles.hiddenInput}
              autoFocus
            />

            {/* ── Xato ── */}
            {error ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle-outline" size={16} color="#e74c3c" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* ── Tasdiqlash tugmasi ── */}
            <TouchableOpacity
              style={[
                styles.btn,
                (code.length < CODE_LENGTH || loading) && styles.btnDisabled,
              ]}
              onPress={handleConfirm}
              disabled={code.length < CODE_LENGTH || loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <>
                  <Text style={styles.btnText}>Tasdiqlash</Text>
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

          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const BOX_SIZE = 48;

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
    paddingVertical: 30, // PaddingBottom o'rniga vertikal padding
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
  steps: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'center',
    marginBottom:   36,
  },
  stepItem: {
    alignItems:    'center',
    flexDirection: 'row',
    gap:           4,
  },
  stepDot: {
    width:           20,
    height:          20,
    borderRadius:    10,
    backgroundColor: colors.cardBorder,
    alignItems:      'center',
    justifyContent:  'center',
  },
  stepDotActive: {
    backgroundColor: colors.accent,
  },
  stepDotInner: {
    width:           6,
    height:          6,
    borderRadius:    3,
    backgroundColor: colors.muted,
  },
  stepLabel: {
    fontSize:   11,
    color:      colors.muted,
    marginLeft: 4,
  },
  stepLabelActive: {
    color:      colors.accent,
    fontWeight: '600',
  },
  stepLine: {
    width:            24,
    height:           1.5,
    backgroundColor:  colors.cardBorder,
    marginHorizontal: 6,
  },
  stepLineActive: {
    backgroundColor: colors.accent,
  },
  boxesWrap: {
    flexDirection:  'row',
    justifyContent: 'center',
    gap:            10,
    marginBottom:   20,
  },
  box: {
    width:           BOX_SIZE,
    height:          BOX_SIZE + 8,
    borderRadius:    radius.md,
    borderWidth:     1.5,
    borderColor:     colors.cardBorder,
    backgroundColor: colors.card,
    alignItems:      'center',
    justifyContent:  'center',
  },
  boxFilled: {
    borderColor:     colors.accent + '80',
    backgroundColor: colors.accent + '08',
  },
  boxActive: {
    borderColor:     colors.accent,
    backgroundColor: colors.accent + '10',
  },
  boxError: {
    borderColor: '#e74c3c',
  },
  boxText: {
    fontSize:   20,
    fontWeight: '700',
    color:      colors.text,
  },
  cursor: {
    position:        'absolute',
    bottom:          10,
    width:           2,
    height:          18,
    backgroundColor: colors.accent,
    borderRadius:    1,
  },
  hiddenInput: {
    position: 'absolute',
    opacity:  0,
    width:    1,
    height:   1,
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
    marginBottom:    16,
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