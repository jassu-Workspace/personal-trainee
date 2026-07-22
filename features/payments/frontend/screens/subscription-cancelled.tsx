import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function SubscriptionCancelled() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>physiq-ai</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.mainContainer}>
          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <MaterialIcons name="event-busy" size={48} color="#006c49" />
            </View>
            <View style={styles.iconRing} />
          </View>

          <Text style={styles.title}>Subscription Cancelled</Text>
          <Text style={styles.subtitle}>
            Your Pro subscription has been cancelled. You will still have access to all Pro features until the end of your current billing period on <Text style={{ fontWeight: '700', color: '#191c1e' }}>July 26, 2026</Text>.
          </Text>

          <View style={styles.infoCard}>
            <View style={styles.infoHeader}>
              <MaterialIcons name="info" size={24} color="#006c49" />
              <Text style={styles.infoTitle}>What happens next?</Text>
            </View>
            
            <View style={styles.infoRows}>
              <View style={styles.infoRow}>
                <MaterialIcons name="storage" size={24} color="#565e74" style={{ marginTop: 2 }} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoItemTitle}>Data & Progress Saved</Text>
                  <Text style={styles.infoItemDesc}>Your workout logs, meal plans, and biometric history will be securely stored. You can pick up right where you left off if you return.</Text>
                </View>
              </View>
              
              <View style={styles.infoRow}>
                <MaterialIcons name="shield" size={24} color="#565e74" style={{ marginTop: 2 }} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoItemTitle}>Limited Access</Text>
                  <Text style={styles.infoItemDesc}>After July 26, you'll revert to the free tier. Advanced AI-powered diet plans and coach support will be locked.</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.actionContainer}>
            <TouchableOpacity style={styles.btnPrimary} onPress={() => router.push('/manage-subscription')}>
              <Text style={styles.btnPrimaryText}>Back to Dashboard</Text>
              <MaterialIcons name="arrow-forward" size={20} color="#ffffff" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.btnSecondary} onPress={() => router.push('/unlock-pro')}>
              <MaterialIcons name="workspace-premium" size={20} color="#006c49" />
              <Text style={styles.btnSecondaryText}>Re-activate Pro</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.feedbackText}>
            Help us improve. <Text style={styles.feedbackLink}>Why did you cancel?</Text>
          </Text>
        </View>

        <View style={styles.visualContainer}>
          <View style={styles.imageCard}>
            <View style={styles.imageOverlay} />
            <View style={styles.imageTextContainer}>
              <Text style={styles.imageLabel}>PHYSIQ COMMUNITY</Text>
              <Text style={styles.imageTitle}>We'll miss you, Arjun!</Text>
            </View>
            <Image 
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQFThEebhYUrv-NzIh1CZSaUqf6Vd3S-zcZuEcT_5QS0BAioO8qi5QwXRnReDNgI5vBLMBuQ1oUpz3wiiDuugCRYiaRsue6w8hsX05kyP4ICRdjO0uXcLQYjCYVq97spNfLYROpgVUdPDFe8RqS7ES6GkJY6qvofkpnxQDNcnisEC1JFdzKurtQj69JoPFmkbf0dny4E4n1gTMnEoREQsyJkUQ3605xTL71wPyOuZkvleD9xvn5eiNUpGksQiEP2F7Zpg69bd42QA' }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    height: 64, backgroundColor: 'rgba(247,249,251,0.8)',
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1
  },
  headerTitle: { fontSize: 24, fontWeight: '700', color: '#006c49', letterSpacing: -0.5 },
  scrollContent: { flexGrow: 1, paddingBottom: 40 },
  mainContainer: { padding: 20, alignItems: 'center', maxWidth: 500, alignSelf: 'center', width: '100%' },
  iconContainer: { position: 'relative', marginBottom: 32, marginTop: 24 },
  iconCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#e0e3e5', justifyContent: 'center', alignItems: 'center', zIndex: 2 },
  iconRing: { position: 'absolute', top: -8, left: -8, right: -8, bottom: -8, borderRadius: 60, borderWidth: 2, borderColor: 'rgba(0,108,73,0.1)', zIndex: 1 },
  title: { fontSize: 28, fontWeight: '700', color: '#191c1e', marginBottom: 16, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#3c4a42', textAlign: 'center', marginBottom: 32, lineHeight: 24 },
  infoCard: {
    width: '100%', backgroundColor: '#ffffff', borderRadius: 12, padding: 24, marginBottom: 32,
    borderWidth: 1, borderColor: '#eceef0',
    shadowColor: '#0f172a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 2
  },
  infoHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  infoTitle: { fontSize: 20, fontWeight: '600', color: '#006c49' },
  infoRows: { gap: 16 },
  infoRow: { flexDirection: 'row', gap: 16 },
  infoTextContainer: { flex: 1 },
  infoItemTitle: { fontSize: 14, fontWeight: '600', color: '#191c1e', marginBottom: 4 },
  infoItemDesc: { fontSize: 14, color: '#3c4a42', lineHeight: 20 },
  actionContainer: { width: '100%', gap: 16, marginBottom: 32 },
  btnPrimary: {
    width: '100%', height: 56, backgroundColor: '#006c49', borderRadius: 12,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2
  },
  btnPrimaryText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  btnSecondary: {
    width: '100%', height: 56, backgroundColor: '#e6e8ea', borderRadius: 12,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8
  },
  btnSecondaryText: { color: '#006c49', fontSize: 16, fontWeight: '700' },
  feedbackText: { fontSize: 14, color: '#3c4a42', fontStyle: 'italic' },
  feedbackLink: { color: '#006c49', fontWeight: '600', textDecorationLine: 'underline' },
  visualContainer: { paddingHorizontal: 20, width: '100%', maxWidth: 500, alignSelf: 'center', marginTop: 'auto' },
  imageCard: {
    width: '100%', aspectRatio: 16/9, borderRadius: 12, overflow: 'hidden', backgroundColor: '#f2f4f6', position: 'relative',
    shadowColor: '#0f172a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 2
  },
  imageOverlay: { position: 'absolute', left: 0, right: 0, bottom: 0, top: '50%', backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 10 },
  imageTextContainer: { position: 'absolute', bottom: 16, left: 16, zIndex: 20 },
  imageLabel: { fontSize: 12, fontWeight: '600', color: 'rgba(255,255,255,0.8)', letterSpacing: 1, marginBottom: 4 },
  imageTitle: { fontSize: 20, fontWeight: '600', color: '#ffffff' },
  image: { width: '100%', height: '100%' }
});
