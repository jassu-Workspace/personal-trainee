import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Image, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function PaymentSuccess() {
  const router = useRouter();
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 40,
      useNativeDriver: true,
      delay: 100
    }).start();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Animated.View style={[styles.outerCircle, { transform: [{ scale }] }]}>
              <View style={styles.innerCircle}>
                <MaterialIcons name="check" size={64} color="#ffffff" />
              </View>
            </Animated.View>
            <View style={styles.sparkleIcon}>
              <MaterialIcons name="auto-awesome" size={36} color="#10b981" />
            </View>
          </View>

          <Text style={styles.title}>Welcome to Physiq-AI Pro!</Text>
          <Text style={styles.subtitle}>You now have full access to advanced macro tracking and personalized plans. Your journey to peak performance starts here.</Text>

          <View style={styles.bentoGrid}>
            <View style={styles.bentoCard}>
              <MaterialIcons name="analytics" size={24} color="#10b981" style={{ marginBottom: 8 }} />
              <Text style={styles.bentoText}>Macro AI</Text>
            </View>
            <View style={styles.bentoCard}>
              <MaterialIcons name="restaurant" size={24} color="#855300" style={{ marginBottom: 8 }} />
              <Text style={styles.bentoText}>Custom Recipes</Text>
            </View>
            <View style={styles.bentoCard}>
              <MaterialIcons name="fitness-center" size={24} color="#565e74" style={{ marginBottom: 8 }} />
              <Text style={styles.bentoText}>Dynamic Plans</Text>
            </View>
            <View style={styles.bentoCard}>
              <MaterialIcons name="workspace-premium" size={24} color="#10b981" style={{ marginBottom: 8 }} />
              <Text style={styles.bentoText}>Priority Support</Text>
            </View>
          </View>

          <View style={styles.actionContainer}>
            <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/manage-subscription')}>
              <Text style={styles.primaryButtonText}>Go to Dashboard</Text>
              <MaterialIcons name="arrow-forward" size={20} color="#ffffff" />
            </TouchableOpacity>
            <Text style={styles.transactionId}>Transaction ID: #PAI-99283-SUCCESS</Text>
          </View>
        </View>
        
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJsyPGR_6wjF2uWRHPmxUk6ErtZuCwIqbv0sCcb8M72EKQLCTA4IeJOPUgvfB8cYIYx4rAyTC0oVRFOHUU1eSboVpohtUQKHIX0NHUErpzQefnEzzg3kZX6GWu42Z-Y6XSOD5ZmYp571a7TZ-AYPlYmUoayMU0vC0lYK4MoUoyZ9_md4Jh-iOfMmZhM-lPUA8KW_guWNlX1-DUt5GkY3Rh_yM0urZpQeWnCDWz3lDJzUBUzulaRnWrznn6tfiLYZO9o7mJEaLWRMo' }}
            style={styles.bgImage}
            resizeMode="cover"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f7f9fb' },
  scrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 40 },
  content: { width: '100%', maxWidth: 400, alignItems: 'center', paddingHorizontal: 20, zIndex: 10 },
  iconContainer: { position: 'relative', marginBottom: 32 },
  outerCircle: { width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(16,185,129,0.1)', justifyContent: 'center', alignItems: 'center' },
  innerCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#10b981', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 10, elevation: 4 },
  sparkleIcon: { position: 'absolute', top: -10, right: -10 },
  title: { fontSize: 28, fontWeight: '800', color: '#191c1e', marginBottom: 16, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#3c4a42', textAlign: 'center', marginBottom: 32, lineHeight: 24 },
  bentoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 32, width: '100%' },
  bentoCard: {
    width: '48%', backgroundColor: '#ffffff', padding: 16, borderRadius: 12,
    borderWidth: 1, borderColor: 'rgba(187,202,191,0.1)',
    shadowColor: '#0f172a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 2
  },
  bentoText: { fontSize: 12, fontWeight: '600', color: '#191c1e' },
  actionContainer: { width: '100%', alignItems: 'center', gap: 16 },
  primaryButton: {
    width: '100%', height: 56, backgroundColor: '#10b981', borderRadius: 12,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 3
  },
  primaryButtonText: { color: '#ffffff', fontSize: 20, fontWeight: '600' },
  transactionId: { fontSize: 12, fontWeight: '600', color: 'rgba(60,74,66,0.6)' },
  imageContainer: { width: '100%', maxWidth: 300, marginTop: 40, opacity: 0.2 },
  bgImage: { width: '100%', height: 200 }
});
