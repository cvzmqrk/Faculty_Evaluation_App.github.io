// ============================================================
//  FPES — Login Screen
// ============================================================
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Image, KeyboardAvoidingView, Platform, ScrollView,
  ActivityIndicator, Alert, Dimensions,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOW } from '../../constants/theme';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const { login } = useAuth();
  const [email,     setEmail]     = useState('');
  const [password,  setPassword]  = useState('');
  const [showPass,  setShowPass]  = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [focusedField, setFocused] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing Fields', 'Please enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      await login(email.trim().toLowerCase(), password);
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Login failed. Please try again.';
      Alert.alert('Login Failed', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* ── Header band ─────────────────────────────────── */}
        <View style={styles.headerBand}>
          <Image
            source={require('../../../assets/logo_school.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.schoolName}>Escuela de Nuestra Señora</Text>
          <Text style={styles.schoolName}>de La Salette</Text>
          <Text style={styles.tagline}>Faith · Virtue · Wisdom</Text>
        </View>

        {/* ── Card ────────────────────────────────────────── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Faculty Performance</Text>
          <Text style={styles.cardSubtitle}>Evaluation System</Text>
          <Text style={styles.welcomeText}>Sign in to your account</Text>

          {/* Email */}
          <View style={styles.fieldWrap}>
            <Text style={styles.label}>Email Address</Text>
            <View style={[styles.inputWrap, focusedField === 'email' && styles.inputFocused]}>
              <Text style={styles.inputIcon}>✉</Text>
              <TextInput
                style={styles.input}
                placeholder="you@lasalette.edu.ph"
                placeholderTextColor={COLORS.textMuted}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.fieldWrap}>
            <Text style={styles.label}>Password</Text>
            <View style={[styles.inputWrap, focusedField === 'password' && styles.inputFocused]}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor={COLORS.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPass}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused(null)}
              />
              <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.eyeBtn}>
                <Text style={styles.eyeText}>{showPass ? '🙈' : '👁'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot password */}
          <TouchableOpacity style={styles.forgotWrap}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>

          {/* Submit */}
          <TouchableOpacity
            style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading
              ? <ActivityIndicator color={COLORS.white} />
              : <Text style={styles.loginBtnText}>Sign In</Text>
            }
          </TouchableOpacity>

          {/* Role pills */}
          <View style={styles.rolesRow}>
            {[
              { label: 'Admin',   color: COLORS.adminColor },
              { label: 'Faculty', color: COLORS.facultyColor },
              { label: 'Student', color: COLORS.studentColor },
              { label: 'Peer',    color: COLORS.peerColor },
            ].map((r) => (
              <View key={r.label} style={[styles.rolePill, { backgroundColor: r.color + '18' }]}>
                <Text style={[styles.rolePillText, { color: r.color }]}>{r.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>© 2025 La Salette · FPES v1.0</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.primary },
  scroll: { flexGrow: 1, alignItems: 'center', paddingBottom: SPACING.xxl },

  headerBand: { alignItems: 'center', paddingTop: 60, paddingBottom: SPACING.xl },
  logo: { width: 100, height: 100, marginBottom: SPACING.md },
  schoolName: { color: COLORS.white, fontSize: FONTS.sizes.lg, fontWeight: '700', lineHeight: 24 },
  tagline: { color: 'rgba(255,255,255,0.7)', fontSize: FONTS.sizes.sm, marginTop: 4, letterSpacing: 1 },

  card: {
    width: Math.min(width - 32, 440),
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    ...SHADOW.lg,
  },
  cardTitle:    { fontSize: FONTS.sizes.xl,  fontWeight: '800', color: COLORS.primary, textAlign: 'center' },
  cardSubtitle: { fontSize: FONTS.sizes.lg,  fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 4 },
  welcomeText:  { fontSize: FONTS.sizes.sm,  color: COLORS.textMuted, textAlign: 'center', marginBottom: SPACING.xl },

  fieldWrap:    { marginBottom: SPACING.md },
  label:        { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.textSecondary, marginBottom: 6 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: RADIUS.md, backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md, height: 52,
  },
  inputFocused: { borderColor: COLORS.primary, backgroundColor: COLORS.white },
  inputIcon:    { fontSize: 16, marginRight: SPACING.sm },
  input:        { flex: 1, fontSize: FONTS.sizes.md, color: COLORS.textPrimary },
  eyeBtn:       { padding: 4 },
  eyeText:      { fontSize: 16 },

  forgotWrap:   { alignItems: 'flex-end', marginBottom: SPACING.lg },
  forgotText:   { fontSize: FONTS.sizes.sm, color: COLORS.primary, fontWeight: '600' },

  loginBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md, height: 52,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: SPACING.lg,
    ...SHADOW.md,
  },
  loginBtnDisabled: { opacity: 0.6 },
  loginBtnText:     { color: COLORS.white, fontSize: FONTS.sizes.md, fontWeight: '700', letterSpacing: 0.5 },

  rolesRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, flexWrap: 'wrap' },
  rolePill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.full },
  rolePillText: { fontSize: FONTS.sizes.xs, fontWeight: '700' },

  footer: { color: 'rgba(255,255,255,0.5)', fontSize: FONTS.sizes.xs, marginTop: SPACING.xl },
});
