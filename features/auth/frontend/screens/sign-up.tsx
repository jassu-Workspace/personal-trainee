import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter, Link } from 'expo-router';
import { supabase } from '../api/supabaseClient';

export default function SignUp() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocusedEmail, setIsFocusedEmail] = useState(false);
  const [isFocusedPassword, setIsFocusedPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSignUp = async () => {
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    const { error } = await supabase.auth.signUp({ email, password });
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
            <Text style={styles.headerTitle}>Create Account</Text>
          </View>
          <Text style={styles.headerLogo}>physiq-ai</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {/* Hero Section */}
          <View style={styles.heroSection}>
            <View style={styles.imageContainer}>
              <Image source={{ uri: 'https://lh3.googleusercontent.com/aida/AP1WRLsvOJExXABOl4I9H1p6GBaUMEM6l6qJadNUfrUSXeEt6ZBqkwICwiQc_yC5keCxzx9GM0bCMf49QsHQa02i23zq2AGneSv56f1RZ434eEsJ8WTt6CJMXILwfLesUecMer8ECmsEuZtd1Ooou7hUUM7NyY4c_w6p-K7YO0IJwYGlnipg7lF1b_85YNUj9yGp_hAvWxZCXzeKR57p17GXasf7z-XSJGZsgzgnnvBTrQdRo0UI_zk0J3PNAPk' }} style={styles.heroImage} resizeMode="cover" />
            </View>
          </View>

          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeText}>Join physiq-ai</Text>
            <Text style={styles.subText}>Start your intelligent fitness journey today.</Text>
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
                  placeholder="you@example.com"
                  placeholderTextColor="#bbcabf"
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
                  placeholder="Min 8 characters"
                  placeholderTextColor="#bbcabf"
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
            </View>

            {errorMsg ? (
              <Text style={styles.errorText}>{errorMsg}</Text>
            ) : null}

            {/* Submit */}
            <TouchableOpacity 
              style={[styles.submitButton, loading && styles.submitButtonDisabled]}
              onPress={handleSignUp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.submitButtonText}>Create Account</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Social Logins */}
          <View style={styles.socialSection}>
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialContainer}>
              <TouchableOpacity style={styles.socialButton}>
                <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO5RqS7y7ewKHF1d3wj7HNeiAyqqTzSryQO6gGpiQ50CG_AbnRfzI26Ein_hT7dmi_rVT_Y8QyILIPnED6vGPX9v38IJafAdruIfaSRPEayW8PJ4dYoYJy3YizUzxw5SJ3pCnz-E5GPDkX4rSsGRf7gsmvqq1_zSNifYZzfB22qdM0_0QmPJ5lGLKGKgT4CWDR_UYZmLLHbpgcGRz2VmbMH4b4IY9ZJAtXHLx-xfF3E_kgly3_jPJwZm4-Q0MvZiaMORqpNNpLA0M' }} style={styles.socialIcon} />
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                <MaterialIcons name="apple" size={24} color="#191c1e" />
                <Text style={styles.socialButtonText}>Apple</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Link href="/sign-in" asChild>
              <TouchableOpacity>
                <Text style={styles.footerLink}>Sign In</Text>
              </TouchableOpacity>
            </Link>
          </View>

          <View style={styles.legalSection}>
            <Text style={styles.legalText}>BY SIGNING UP, YOU AGREE TO OUR</Text>
            <View style={styles.legalLinks}>
              <TouchableOpacity><Text style={styles.legalLink}>Terms of Service</Text></TouchableOpacity>
              <Text style={styles.legalText}> &amp; </Text>
              <TouchableOpacity><Text style={styles.legalLink}>Privacy Policy</Text></TouchableOpacity>
            </View>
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
  headerTitle: { fontSize: 20, fontWeight: '600', color: '#191c1e' },
  headerLogo: { fontSize: 24, fontWeight: '700', color: '#006c49', letterSpacing: -0.5 },
  scrollContent: { flexGrow: 1, paddingTop: 32, paddingBottom: 48, paddingHorizontal: 20, maxWidth: 448, alignSelf: 'center', width: '100%', alignItems: 'center' },
  heroSection: { width: '100%', alignItems: 'center', marginBottom: 32 },
  imageContainer: { width: 192, height: 192, borderRadius: 12, overflow: 'hidden', shadowColor: '#0f172a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 4 },
  heroImage: { width: '100%', height: '100%' },
  welcomeSection: { width: '100%', alignItems: 'center', marginBottom: 24 },
  welcomeText: { fontSize: 28, fontWeight: '700', color: '#191c1e', marginBottom: 8, letterSpacing: -0.01 },
  subText: { fontSize: 16, color: '#3c4a42', fontWeight: '400' },
  formContainer: { width: '100%', gap: 16 },
  inputWrapper: { gap: 8 },
  label: { fontSize: 12, fontWeight: '600', color: '#3c4a42', paddingHorizontal: 4, letterSpacing: 0.05 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', height: 56, backgroundColor: '#F1F5F9', borderRadius: 8, borderWidth: 2, borderColor: 'transparent', paddingHorizontal: 16 },
  inputContainerFocused: { borderColor: '#006c49' },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, height: '100%', fontSize: 16, color: '#191c1e' },
  visibilityIcon: { padding: 4 },
  submitButton: { width: '100%', height: 56, backgroundColor: '#006c49', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 16, shadowColor: '#0f172a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 2 },
  submitButtonText: { color: '#ffffff', fontSize: 20, fontWeight: '600' },
  socialSection: { width: '100%', marginTop: 32 },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#bbcabf' },
  dividerText: { marginHorizontal: 16, fontSize: 12, fontWeight: '600', color: '#6c7a71', letterSpacing: 1 },
  socialContainer: { flexDirection: 'row', gap: 16 },
  socialButton: { flex: 1, height: 56, borderWidth: 1, borderColor: '#bbcabf', borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: 'transparent' },
  socialIcon: { width: 20, height: 20 },
  socialButtonText: { fontSize: 12, fontWeight: '600', color: '#191c1e' },
  footer: { marginTop: 32, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText: { fontSize: 14, color: '#3c4a42' },
  footerLink: { fontSize: 14, fontWeight: '700', color: '#006c49' },
  legalSection: { marginTop: 'auto', paddingTop: 32, paddingBottom: 4, alignItems: 'center', width: '100%' },
  legalText: { fontSize: 10, color: '#6c7a71', fontWeight: '600', letterSpacing: 0.5 },
  legalLinks: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  legalLink: { fontSize: 10, color: '#6c7a71', fontWeight: '600', textDecorationLine: 'underline', letterSpacing: 0.5 },
  errorText: { color: '#ef4444', fontSize: 14, textAlign: 'center' },
  submitButtonDisabled: { opacity: 0.7 },
});
