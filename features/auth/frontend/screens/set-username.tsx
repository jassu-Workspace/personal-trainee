import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SetUsername() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [status, setStatus] = useState<'idle' | 'available' | 'taken'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const suggestions = ['physiq_alex', 'fitness_pro92', 'zenith_fit', 'aura_warrior'];

  useEffect(() => {
    setStatus('idle');
    if (username.trim().length < 3) {
      setIsChecking(false);
      return;
    }
    
    setIsChecking(true);
    const timeout = setTimeout(() => {
      setIsChecking(false);
      if (username.length % 2 === 0) {
        setStatus('available');
      } else {
        setStatus('taken');
      }
    }, 800);

    return () => clearTimeout(timeout);
  }, [username]);

  const handleContinue = () => {
    if (username.trim().length >= 3) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        router.replace('/'); // Mock dashboard route
      }, 1500);
    } else {
      setStatus('taken'); // Mock error state
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#191c1e" />
          </TouchableOpacity>
          <View style={styles.progressContainer}>
            <View style={styles.progressBarBg}>
              <View style={styles.progressBarFill} />
            </View>
          </View>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {/* Headline */}
          <View style={styles.headlineSection}>
            <Text style={styles.title}>Choose your username</Text>
            <Text style={styles.subtitle}>This is how you'll appear to the community and on your profile.</Text>
          </View>

          {/* Input Section */}
          <View style={styles.inputSection}>
            <View style={[
              styles.inputContainer,
              isFocused && styles.inputContainerFocused,
              status === 'taken' && styles.inputContainerError
            ]}>
              <Text style={styles.atSymbol}>@</Text>
              <TextInput
                style={styles.input}
                placeholder="username"
                placeholderTextColor="#bbcabf"
                value={username}
                onChangeText={setUsername}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                autoCapitalize="none"
                autoCorrect={false}
              />
              {isChecking && (
                <ActivityIndicator color="#006c49" size="small" style={styles.spinner} />
              )}
            </View>

            <View style={styles.validationArea}>
              {status === 'available' && (
                <View style={styles.validationMessage}>
                  <MaterialIcons name="check-circle" size={16} color="#006c49" />
                  <Text style={styles.validationTextSuccess}>Username is available</Text>
                </View>
              )}
              {status === 'taken' && (
                <View style={styles.validationMessage}>
                  <MaterialIcons name="cancel" size={16} color="#ba1a1a" />
                  <Text style={styles.validationTextError}>Username taken or invalid</Text>
                </View>
              )}
            </View>
          </View>

          {/* Suggestions */}
          <View style={styles.suggestionsSection}>
            <Text style={styles.suggestionsLabel}>SUGGESTED USERNAMES</Text>
            <View style={styles.suggestionsList}>
              {suggestions.map((sug) => (
                <TouchableOpacity 
                  key={sug} 
                  style={styles.suggestionChip}
                  onPress={() => setUsername(sug)}
                >
                  <Text style={styles.suggestionChipText}>{sug}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Footer Actions */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.continueButton}
            onPress={handleContinue}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <View style={styles.buttonContent}>
                <ActivityIndicator color="#00422b" />
                <Text style={styles.continueButtonText}>Setting up...</Text>
              </View>
            ) : (
              <View style={styles.buttonContent}>
                <Text style={styles.continueButtonText}>Continue</Text>
                <MaterialIcons name="arrow-forward" size={20} color="#00422b" />
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity style={styles.skipButton}>
            <Text style={styles.skipButtonText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f9fb' },
  header: { height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, backgroundColor: 'rgba(247, 249, 251, 0.8)', zIndex: 50 },
  backButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 20 },
  progressContainer: { flex: 1, alignItems: 'center', paddingHorizontal: 24 },
  progressBarBg: { width: '100%', maxWidth: 120, height: 6, backgroundColor: '#e0e3e5', borderRadius: 3, overflow: 'hidden' },
  progressBarFill: { width: '85%', height: '100%', backgroundColor: '#10b981' },
  scrollContent: { flexGrow: 1, paddingTop: 32, paddingBottom: 120, paddingHorizontal: 20, maxWidth: 512, alignSelf: 'center', width: '100%' },
  headlineSection: { marginBottom: 32 },
  title: { fontSize: 28, fontWeight: '700', color: '#191c1e', marginBottom: 8, letterSpacing: -0.01 },
  subtitle: { fontSize: 16, color: '#3c4a42', lineHeight: 24 },
  inputSection: { gap: 12 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f2f4f6', borderRadius: 12, height: 56, paddingHorizontal: 16, borderWidth: 2, borderColor: 'transparent' },
  inputContainerFocused: { borderColor: '#006c49' },
  inputContainerError: { borderColor: '#ba1a1a' },
  atSymbol: { fontSize: 20, fontWeight: '600', color: '#3c4a42', marginRight: 8 },
  input: { flex: 1, fontSize: 20, color: '#191c1e', fontWeight: '600', height: '100%', padding: 0 },
  spinner: { marginLeft: 8 },
  validationArea: { minHeight: 20, paddingHorizontal: 4 },
  validationMessage: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  validationTextSuccess: { color: '#006c49', fontSize: 12, fontWeight: '600' },
  validationTextError: { color: '#ba1a1a', fontSize: 12, fontWeight: '600' },
  suggestionsSection: { marginTop: 24 },
  suggestionsLabel: { fontSize: 12, fontWeight: '600', color: '#3c4a42', marginBottom: 12 },
  suggestionsList: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  suggestionChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, backgroundColor: 'rgba(218, 226, 253, 0.3)', borderColor: 'rgba(187, 202, 191, 0.3)', borderWidth: 1 },
  suggestionChipText: { fontSize: 12, fontWeight: '600', color: '#5c647a' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: 'rgba(247, 249, 251, 0.8)', maxWidth: 512, alignSelf: 'center', width: '100%', gap: 12 },
  continueButton: { width: '100%', height: 56, backgroundColor: '#10b981', borderRadius: 12, justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  buttonContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  continueButtonText: { color: '#00422b', fontSize: 20, fontWeight: '600' },
  skipButton: { width: '100%', paddingVertical: 8, alignItems: 'center' },
  skipButtonText: { fontSize: 12, fontWeight: '600', color: '#3c4a42' },
});
