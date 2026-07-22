import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Stack, useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

// Colors extracted from your Tailwind configuration
const theme = {
  surface: '#f7f9fb',
  onSurface: '#191c1e',
  onSurfaceVariant: '#3c4a42',
  primary: '#006c49',
  primaryContainer: '#10b981',
  onPrimaryContainer: '#00422b',
  surfaceVariant: '#e0e3e5',
};

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Top Area (Skip Button) */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace('/')} style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.mainContent}>
        {/* Image Container */}
        <View style={styles.imageContainer}>
          <View style={styles.blobDecoration} />
          <Image 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzNN2qomrsvkyHvAJmYjXqRuacumh8rnNHqR8f0VQfannP2bXoJTOm78stHYR4Z3ftqGja8q-cmy6Yf5vYqMfTXjjQGWd0Tz6oZ4XS3ISZvMGiLZQ0is6mYByrX9bDmK09OHjK5swEZqrTSU1NDsSTig0wlG28lOG14waZLE7JPdW8dJqhXOJ8wC8LMXu1QCsQP3Xj2TN5eP2fyhbphGw_8rtEpvJPyE4eygBYrPzXiTsYVwK5E4J5wIcnFKou1A0wXLU3dn5d_kY' }} 
            style={styles.heroImage} 
            resizeMode="contain"
          />
        </View>

        {/* Text & Action Area */}
        <View style={styles.bottomSheet}>
          {/* Indicators */}
          <View style={styles.indicatorContainer}>
            <View style={[styles.indicator, styles.indicatorActive]} />
            <View style={styles.indicator} />
            <View style={styles.indicator} />
          </View>

          {/* Typography */}
          <View style={styles.textCenter}>
            <Text style={styles.title}>Track your meals with 300+ Indian foods</Text>
            <Text style={styles.subtitle}>
              Log your daily nutrition accurately with our extensive local database and smart portion estimates.
            </Text>
          </View>

          {/* Actions */}
          <View style={styles.actionContainer}>
            <TouchableOpacity 
              style={styles.primaryButton}
              onPress={() => router.push('/sign-up')}
            >
              <Text style={styles.primaryButtonText}>Get Started</Text>
            </TouchableOpacity>

            <View style={styles.signInRow}>
              <Text style={styles.signInText}>Already have an account?</Text>
              <TouchableOpacity onPress={() => router.push('/sign-in')}>
                <Text style={styles.signInLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.surface,
  },
  header: {
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 12,
    alignItems: 'flex-end',
    position: 'absolute',
    top: 0,
    zIndex: 20,
  },
  skipButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  skipText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.onSurfaceVariant,
    letterSpacing: 0.5,
  },
  mainContent: {
    flex: 1,
    paddingTop: 64,
  },
  imageContainer: {
    flex: 1,
    minHeight: 350,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    position: 'relative',
  },
  blobDecoration: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    maxWidth: 400,
    maxHeight: 400,
    backgroundColor: 'rgba(16, 185, 129, 0.2)', // primary-container with opacity
    borderRadius: 200,
  },
  heroImage: {
    width: '100%',
    maxWidth: 384,
    aspectRatio: 1,
  },
  bottomSheet: {
    backgroundColor: theme.surface,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 24,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.03,
    shadowRadius: 30,
    elevation: 10,
    zIndex: 20,
  },
  indicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  indicator: {
    width: 8,
    height: 6,
    backgroundColor: theme.surfaceVariant,
    borderRadius: 3,
  },
  indicatorActive: {
    width: 32,
    backgroundColor: theme.primary,
  },
  textCenter: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '700',
    color: theme.onSurface,
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.28,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.onSurfaceVariant,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  actionContainer: {
    gap: 16,
    paddingBottom: 20,
  },
  primaryButton: {
    width: '100%',
    height: 56,
    backgroundColor: theme.primaryContainer,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 8,
  },
  primaryButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.onPrimaryContainer,
  },
  signInRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  signInText: {
    fontSize: 14,
    color: theme.onSurfaceVariant,
  },
  signInLink: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.primary,
    marginLeft: 4,
  },
});
