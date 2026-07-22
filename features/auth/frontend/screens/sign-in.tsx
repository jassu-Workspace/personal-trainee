import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter, Link } from 'expo-router';
import { supabase } from '../api/supabaseClient';

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocusedEmail, setIsFocusedEmail] = useState(false);
  const [isFocusedPassword, setIsFocusedPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSignIn = async () => {
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    
    if (error) {
      setErrorMsg(error.message);
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <MaterialIcons name="arrow-back" size={24} color="#006c49" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Sign In</Text>
          </View>
          <Text style={styles.headerLogo}>physiq-ai</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {/* Hero Section */}
          <View style={styles.heroSection}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="fitness-center" size={48} color="#ffffff" />
            </View>
            <Text style={styles.welcomeText}>Welcome Back</Text>
            <Text style={styles.subText}>Sign in to continue your progress.</Text>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Email */}
            <View style={styles.inputWrapper}>
              <Text style={styles.label}>Email Address</Text>
              <View style={[styles.inputContainer, isFocusedEmail && styles.inputContainerFocused]}>
                <MaterialIcons name="mail" size={20} color={isFocusedEmail ? '#006c49' : '#6c7a71'} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="name@example.com"
                  placeholderTextColor="#6c7a71"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setIsFocusedEmail(true)}
                  onBlur={() => setIsFocusedEmail(false)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.inputWrapper}>
              <Text style={styles.label}>Password</Text>
              <View style={[styles.inputContainer, isFocusedPassword && styles.inputContainerFocused]}>
                <MaterialIcons name="lock" size={20} color={isFocusedPassword ? '#006c49' : '#6c7a71'} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor="#6c7a71"
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setIsFocusedPassword(true)}
                  onBlur={() => setIsFocusedPassword(false)}
                  secureTextEntry={!isPasswordVisible}
                />
                <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)} style={styles.visibilityIcon}>
                  <MaterialIcons name={isPasswordVisible ? 'visibility' : 'visibility-off'} size={20} color="#6c7a71" />
                </TouchableOpacity>
              </View>
              <View style={styles.forgotPasswordContainer}>
                <Link href="/reset-password" asChild>
                  <TouchableOpacity>
                    <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                  </TouchableOpacity>
                </Link>
              </View>
            </View>

            {errorMsg ? (
              <Text style={styles.errorText}>{errorMsg}</Text>
            ) : null}

            {/* Submit */}
            <TouchableOpacity 
              style={[styles.submitButton, loading && styles.submitButtonDisabled]} 
              onPress={handleSignIn}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <>
                  <Text style={styles.submitButtonText}>Sign In</Text>
                  <MaterialIcons name="login" size={20} color="#ffffff" />
                </>
              )}
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Logins */}
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.googleButton}>
              <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO5RqS7y7ewKHF1d3wj7HNeiAyqqTzSryQO6gGpiQ50CG_AbnRfzI26Ein_hT7dmi_rVT_Y8QyILIPnED6vGPX9v38IJafAdruIfaSRPEayW8PJ4dYoYJy3YizUzxw5SJ3pCnz-E5GPDkX4rSsGRf7gsmvqq1_zSNifYZzfB22qdM0_0QmPJ5lGLKGKgT4CWDR_UYZmLLHbpgcGRz2VmbMH4b4IY9ZJAtXHLx-xfF3E_kgly3_jPJwZm4-Q0MvZiaMORqpNNpLA0M' }} style={styles.socialIcon} />
              <Text style={styles.googleButtonText}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.appleButton}>
              <MaterialIcons name="apple" size={24} color="#ffffff" />
              <Text style={styles.appleButtonText}>Apple</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Link href="/sign-up" asChild>
              <TouchableOpacity>
                <Text style={styles.footerLink}>Sign Up</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f9fb' },
  header: { height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, backgroundColor: 'rgba(247,249,251,0.8)', zIndex: 50 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: '600', color: '#006c49', letterSpacing: -0.5 },
  headerLogo: { fontSize: 24, fontWeight: '800', color: '#006c49', letterSpacing: -0.5 },
  scrollContent: { flexGrow: 1, paddingTop: 32, paddingBottom: 48, paddingHorizontal: 20, maxWidth: 448, alignSelf: 'center', width: '100%' },
  heroSection: { alignItems: 'center', marginBottom: 32 },
  iconContainer: { width: 80, height: 80, backgroundColor: '#10b981', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  welcomeText: { fontSize: 28, fontWeight: '700', color: '#191c1e', marginBottom: 8, letterSpacing: -0.01 },
  subText: { fontSize: 14, color: '#3c4a42', fontWeight: '400' },
  formContainer: { gap: 24 },
  inputWrapper: { gap: 4 },
  label: { fontSize: 12, fontWeight: '600', color: '#3c4a42', marginLeft: 4, letterSpacing: 0.05 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', height: 56, backgroundColor: '#f2f4f6', borderRadius: 12, borderWidth: 2, borderColor: 'transparent', paddingHorizontal: 16 },
  inputContainerFocused: { borderColor: '#006c49', backgroundColor: '#ffffff' },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, height: '100%', fontSize: 14, color: '#191c1e' },
  visibilityIcon: { padding: 4 },
  forgotPasswordContainer: { alignItems: 'flex-end', marginTop: 4 },
  forgotPasswordText: { fontSize: 12, fontWeight: '600', color: '#006c49', paddingVertical: 4 },
  submitButton: { height: 56, backgroundColor: '#006c49', borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  submitButtonText: { color: '#ffffff', fontSize: 20, fontWeight: '600' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 32 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#bbcabf' },
  dividerText: { marginHorizontal: 16, fontSize: 12, fontWeight: '600', color: '#3c4a42', backgroundColor: '#f7f9fb', paddingHorizontal: 8 },
  socialContainer: { flexDirection: 'row', gap: 16 },
  googleButton: { flex: 1, height: 56, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#bbcabf', borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  socialIcon: { width: 24, height: 24 },
  googleButtonText: { fontSize: 16, fontWeight: '600', color: '#191c1e' },
  appleButton: { flex: 1, height: 56, backgroundColor: '#000000', borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  appleButtonText: { fontSize: 16, fontWeight: '600', color: '#ffffff' },
  footer: { marginTop: 'auto', paddingTop: 32, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText: { fontSize: 14, color: '#3c4a42' },
  footerLink: { fontSize: 14, fontWeight: '700', color: '#006c49' },
  errorText: { color: '#ef4444', fontSize: 14, textAlign: 'center' },
  submitButtonDisabled: { opacity: 0.7 },
});
