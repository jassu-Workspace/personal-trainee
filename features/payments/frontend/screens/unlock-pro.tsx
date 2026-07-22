import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function UnlockPro() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState('yearly');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
          <MaterialIcons name="close" size={24} color="#006c49" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>physiq-ai</Text>
        <View style={styles.iconButton} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroSection}>
          <View style={styles.heroIconWrapper}>
            <MaterialIcons name="workspace-premium" size={40} color="#10b981" />
          </View>
          <Text style={styles.heroTitle}>Unlock Pro</Text>
          <Text style={styles.heroSubtitle}>Take your fitness journey to the next level with advanced analytics and personalized coaching.</Text>
        </View>

        <View style={styles.featuresSection}>
          <FeatureItem icon="pie-chart" title="Advanced Macro Tracking" subtitle="Detailed nutrient breakdown and insights." />
          <FeatureItem icon="fitness-center" title="Personalized Workout Plans" subtitle="AI-driven routines adapted to your goals." />
          <FeatureItem icon="block" title="Ad-free Experience" subtitle="Zero distractions. Focus purely on results." />
          <FeatureItem icon="download" title="Data Export" subtitle="Download your progress reports anytime." />
        </View>

        <View style={styles.plansSection}>
          <TouchableOpacity 
            style={[styles.planCard, selectedPlan === 'monthly' && styles.planCardSelected]} 
            onPress={() => setSelectedPlan('monthly')}
            activeOpacity={0.8}
          >
            <View style={styles.planInfo}>
              <Text style={styles.planTitle}>Monthly Plan</Text>
              <Text style={styles.planSubtitle}>Billed monthly. Cancel anytime.</Text>
            </View>
            <View style={styles.planPriceInfo}>
              <Text style={styles.planPrice}>₹199</Text>
              <Text style={styles.planDuration}>/mo</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.planCard, selectedPlan === 'yearly' && styles.planCardSelected]} 
            onPress={() => setSelectedPlan('yearly')}
            activeOpacity={0.8}
          >
            <View style={styles.bestValueBadge}>
              <Text style={styles.bestValueText}>Best Value</Text>
            </View>
            <View style={styles.planInfo}>
              <Text style={styles.planTitle}>Annual Plan</Text>
              <Text style={[styles.planSubtitle, { color: '#10b981', fontWeight: '600' }]}>Save 37%</Text>
            </View>
            <View style={styles.planPriceInfo}>
              <Text style={styles.planPrice}>₹1,499</Text>
              <Text style={styles.planDuration}>/yr</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={{ height: 120 }} />
      </ScrollView>

      <View style={styles.bottomBanner}>
        <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/secure-checkout')}>
          <Text style={styles.primaryButtonText}>Start 7-Day Free Trial</Text>
        </TouchableOpacity>
        <Text style={styles.bottomBannerText}>No commitment. Cancel anytime before trial ends.</Text>
      </View>
    </SafeAreaView>
  );
}

function FeatureItem({ icon, title, subtitle }: { icon: any, title: string, subtitle: string }) {
  return (
    <View style={styles.featureItem}>
      <View style={styles.featureIconContainer}>
        <MaterialIcons name={icon} size={24} color="#006c49" />
      </View>
      <View style={styles.featureTextContainer}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f7f9fb' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 64,
    backgroundColor: 'rgba(247,249,251,0.8)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  iconButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: '#006c49', letterSpacing: -0.5 },
  scrollContent: { padding: 20 },
  heroSection: { alignItems: 'center', marginBottom: 32, marginTop: 16 },
  heroIconWrapper: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(16,185,129,0.2)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 16
  },
  heroTitle: { fontSize: 28, fontWeight: '700', color: '#191c1e', marginBottom: 8 },
  heroSubtitle: { fontSize: 14, color: '#3c4a42', textAlign: 'center', maxWidth: 280, lineHeight: 20 },
  featuresSection: { gap: 12, marginBottom: 32 },
  featureItem: {
    flexDirection: 'row', alignItems: 'center', padding: 16,
    backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 12,
    shadowColor: '#0f172a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 2, gap: 16
  },
  featureIconContainer: { width: 40, height: 40, backgroundColor: '#f2f4f6', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  featureTextContainer: { flex: 1 },
  featureTitle: { fontSize: 16, fontWeight: '600', color: '#191c1e', marginBottom: 4 },
  featureSubtitle: { fontSize: 13, color: '#3c4a42' },
  plansSection: { gap: 16 },
  planCard: {
    borderWidth: 2, borderColor: '#e0e3e5', borderRadius: 12, padding: 16,
    backgroundColor: '#ffffff', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', position: 'relative'
  },
  planCardSelected: { borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.05)' },
  bestValueBadge: {
    position: 'absolute', top: -12, right: 16, backgroundColor: '#e29100',
    paddingHorizontal: 12, paddingVertical: 4, borderRadius: 16, zIndex: 10
  },
  bestValueText: { color: '#ffffff', fontSize: 12, fontWeight: '600' },
  planInfo: { flex: 1 },
  planTitle: { fontSize: 20, fontWeight: '600', color: '#191c1e', marginBottom: 4 },
  planSubtitle: { fontSize: 14, color: '#3c4a42' },
  planPriceInfo: { alignItems: 'flex-end' },
  planPrice: { fontSize: 24, fontWeight: '800', color: '#191c1e' },
  planDuration: { fontSize: 14, color: '#3c4a42' },
  bottomBanner: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(247,249,251,0.95)', padding: 20,
    borderTopWidth: 1, borderTopColor: '#e0e3e5',
    shadowColor: '#0f172a', shadowOffset: { width: 0, height: -10 }, shadowOpacity: 0.05, shadowRadius: 30, elevation: 10,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20
  },
  primaryButton: {
    height: 56, backgroundColor: '#10b981', borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#10b981', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 30, elevation: 4
  },
  primaryButtonText: { color: '#ffffff', fontSize: 20, fontWeight: '600' },
  bottomBannerText: { textAlign: 'center', fontSize: 12, color: '#3c4a42', marginTop: 12 }
});
