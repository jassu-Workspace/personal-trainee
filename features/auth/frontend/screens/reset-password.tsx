import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter, Link } from 'expo-router';

export default function ResetPassword() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState(false);

  const handleReset = () => {
    if (!email) {
      setError(true);
      setTimeout(() => setError(false), 2000);
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Background aesthetics */}
      <View style={styles.backgroundBlurTop} />
      <View style={styles.backgroundBlurBottom} />
      
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <MaterialIcons name="arrow-back" size={24} color="#191c1e" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Reset Password</Text>
          </View>
          <Text style={styles.headerLogo}>physiq-ai</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.contentWrapper}>
            {/* Illustration */}
            <View style={styles.illustrationSection}>
              <View style={styles.iconContainer}>
                <MaterialIcons name="lock-reset" size={48} color="#006c49" />
              </View>
              <Text style={styles.title}>Forgot Password?</Text>
              <Text style={styles.subtitle}>Enter your email address and we'll send you a link to reset your password.</Text>
            </View>

            {/* Form Card */}
            <View style={styles.card}>
              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Email Address</Text>
                <View style={[
                  styles.inputContainer,
                  isFocused && styles.inputContainerFocused,
                  error && styles.inputContainerError
                ]}>
                  <MaterialIcons name="mail" size={20} color="rgba(60, 74, 66, 0.5)" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="name@example.com"
                    placeholderTextColor="#bbcabf"
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>
              
              <TouchableOpacity 
                style={[
                  styles.submitButton,
                  isSent && styles.submitButtonSuccess
                ]} 
                onPress={handleReset}
                disabled={isLoading || isSent}
              >
                {isLoading ? (
                  <ActivityIndicator color="#00422b" />
                ) : isSent ? (
                  <>
                    <Text style={[styles.submitButtonText, styles.submitButtonTextSuccess]}>Link Sent!</Text>
                    <MaterialIcons name="check-circle" size={20} color="#2a1700" />
                  </>
                ) : (
                  <>
                    <Text style={styles.submitButtonText}>Send Reset Link</Text>
                    <MaterialIcons name="send" size={20} color="#00422b" />
                  </>
                )}
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Link href="/sign-in" asChild>
                <TouchableOpacity style={styles.backToSignIn}>
                  <MaterialIcons name="arrow-back" size={20} color="#006c49" />
                  <Text style={styles.backToSignInText}>Back to Sign In</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  backgroundBlurTop: { position: 'absolute', top: '-10%', right: '-10%', width: '40%', height: '40%', backgroundColor: 'rgba(16, 185, 129, 0.05)', borderRadius: 999 },
  backgroundBlurBottom: { position: 'absolute', bottom: '-5%', left: '-5%', width: '30%', height: '30%', backgroundColor: 'rgba(218, 226, 253, 0.1)', borderRadius: 999 },
  header: { height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, backgroundColor: 'rgba(247, 249, 251, 0.8)', zIndex: 50 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  backButton: { padding: 8 },
  headerTitle: { fontSize: 20, fontWeight: '600', color: '#191c1e' },
  headerLogo: { fontSize: 24, fontWeight: '700', color: '#006c49', letterSpacing: -0.5 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 32, paddingBottom: 48, justifyContent: 'center' },
  contentWrapper: { maxWidth: 448, width: '100%', alignSelf: 'center' },
  illustrationSection: { alignItems: 'center', marginBottom: 32 },
  iconContainer: { width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(16, 185, 129, 0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  title: { fontSize: 28, fontWeight: '700', color: '#191c1e', marginBottom: 8, letterSpacing: -0.01 },
  subtitle: { fontSize: 16, color: '#3c4a42', textAlign: 'center', maxWidth: 280, lineHeight: 24 },
  card: { backgroundColor: '#ffffff', borderRadius: 12, padding: 24, gap: 24, shadowColor: '#0f172a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 4 },
  inputWrapper: { gap: 8 },
  label: { fontSize: 12, fontWeight: '600', color: '#3c4a42', paddingHorizontal: 4 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', height: 56, backgroundColor: '#f2f4f6', borderRadius: 8, paddingHorizontal: 16, borderWidth: 2, borderColor: 'transparent' },
  inputContainerFocused: { borderColor: '#006c49' },
  inputContainerError: { borderColor: '#ba1a1a' },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, height: '100%', fontSize: 14, color: '#191c1e' },
  submitButton: { width: '100%', height: 56, backgroundColor: '#10b981', borderRadius: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  submitButtonSuccess: { backgroundColor: '#e29100' },
  submitButtonText: { color: '#00422b', fontSize: 20, fontWeight: '700' },
  submitButtonTextSuccess: { color: '#2a1700' },
  footer: { marginTop: 32, alignItems: 'center' },
  backToSignIn: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  backToSignInText: { fontSize: 16, fontWeight: '600', color: '#006c49' },
});
