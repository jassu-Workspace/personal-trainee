import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function ManageSubscription() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
            <MaterialIcons name="arrow-back" size={24} color="#3c4a42" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Physiq-AI</Text>
        </View>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialIcons name="settings" size={24} color="#3c4a42" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroSection}>
          <View style={styles.heroGlow} />
          <View style={styles.heroHeader}>
            <View>
              <Text style={styles.heroLabel}>CURRENT PLAN</Text>
              <Text style={styles.heroTitle}>Pro Tier</Text>
            </View>
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>ACTIVE</Text>
            </View>
          </View>
          <View style={styles.renewalInfo}>
            <MaterialIcons name="event-repeat" size={16} color="#ffffff" />
            <Text style={styles.renewalText}>Next renewal: <Text style={{ fontWeight: '700' }}>July 26, 2026</Text></Text>
          </View>
          <View style={styles.heroActions}>
            <TouchableOpacity style={styles.btnPrimary}>
              <Text style={styles.btnPrimaryText}>Update Payment</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSecondary} onPress={() => router.push('/unlock-pro')}>
              <Text style={styles.btnSecondaryText}>Change Plan</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.gridSection}>
          <View style={styles.gridCard}>
            <View style={[styles.gridIconContainer, { backgroundColor: '#dae2fd' }]}>
              <MaterialIcons name="credit-card" size={24} color="#5c647a" />
            </View>
            <View>
              <Text style={styles.gridLabel}>Default Method</Text>
              <Text style={styles.gridValue}>Visa •••• 4242</Text>
            </View>
          </View>
          <View style={styles.gridCard}>
            <View style={[styles.gridIconContainer, { backgroundColor: 'rgba(226,145,0,0.2)' }]}>
              <MaterialIcons name="workspace-premium" size={24} color="#855300" />
            </View>
            <View>
              <Text style={styles.gridLabel}>Pro Benefits</Text>
              <Text style={[styles.gridValue, { color: '#006c49' }]}>Full Access</Text>
            </View>
          </View>
        </View>

        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Payment History</Text>
          <View style={styles.historyCard}>
            <HistoryRecord date="July 26, 2025" desc="Annual Pro Membership" amount="₹14,999" />
            <View style={styles.divider} />
            <HistoryRecord date="July 26, 2024" desc="Annual Pro Membership" amount="₹12,499" />
            <View style={styles.divider} />
            <HistoryRecord date="July 26, 2023" desc="Trial Period Ended" amount="₹0" />
          </View>
        </View>

        <View style={styles.dangerZone}>
          <View style={styles.dangerCard}>
            <Text style={styles.dangerText}>Thinking of leaving? You'll lose access to personalized meal plans and elite workout routines at the end of your billing cycle.</Text>
            <TouchableOpacity style={styles.dangerButton} onPress={() => router.push('/subscription-cancelled')}>
              <Text style={styles.dangerButtonText}>Cancel Subscription</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.bottomNav}>
        <NavItem icon="calendar-today" label="Today" />
        <NavItem icon="fitness-center" label="Workouts" />
        <NavItem icon="restaurant" label="Nutrition" />
        <NavItem icon="person" label="Profile" active />
      </View>
    </SafeAreaView>
  );
}

function HistoryRecord({ date, desc, amount }: any) {
  return (
    <View style={styles.historyRecord}>
      <View style={styles.historyLeft}>
        <View style={styles.historyIconWrapper}>
          <MaterialIcons name="receipt-long" size={20} color="#565e74" />
        </View>
        <View>
          <Text style={styles.historyDate}>{date}</Text>
          <Text style={styles.historyDesc}>{desc}</Text>
        </View>
      </View>
      <View style={styles.historyRight}>
        <Text style={styles.historyAmount}>{amount}</Text>
        <TouchableOpacity style={styles.receiptLink}>
          <Text style={styles.receiptText}>Receipt</Text>
          <MaterialIcons name="open-in-new" size={12} color="#006c49" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function NavItem({ icon, label, active }: any) {
  return (
    <TouchableOpacity style={[styles.navItem, active && styles.navItemActive]}>
      <MaterialIcons name={icon} size={24} color={active ? '#00422b' : '#565e74'} />
      <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, height: 64, backgroundColor: 'rgba(247,249,251,0.8)',
    borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  iconButton: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: '600', color: '#006c49', letterSpacing: -0.5 },
  scrollContent: { padding: 20 },
  heroSection: {
    backgroundColor: '#006c49', borderRadius: 12, padding: 24, overflow: 'hidden', position: 'relative', marginBottom: 24
  },
  heroGlow: {
    position: 'absolute', top: -32, right: -32, width: 128, height: 128,
    borderRadius: 64, backgroundColor: 'rgba(78,222,163,0.2)'
  },
  heroHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 10 },
  heroLabel: { fontSize: 12, fontWeight: '600', color: 'rgba(255,255,255,0.9)', letterSpacing: 1, marginBottom: 4 },
  heroTitle: { fontSize: 28, fontWeight: '800', color: '#ffffff' },
  activeBadge: { backgroundColor: '#10b981', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 16 },
  activeBadgeText: { color: '#00422b', fontSize: 12, fontWeight: '600' },
  renewalInfo: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16, zIndex: 10 },
  renewalText: { color: '#ffffff', fontSize: 14 },
  heroActions: { flexDirection: 'row', gap: 12, marginTop: 24, zIndex: 10 },
  btnPrimary: { flex: 1, backgroundColor: '#ffffff', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  btnPrimaryText: { color: '#006c49', fontSize: 12, fontWeight: '600' },
  btnSecondary: { flex: 1, borderWidth: 1, borderColor: '#ffffff', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  btnSecondaryText: { color: '#ffffff', fontSize: 12, fontWeight: '600' },
  gridSection: { flexDirection: 'row', gap: 16, marginBottom: 32 },
  gridCard: {
    flex: 1, backgroundColor: 'rgba(255,255,255,0.8)', padding: 16, borderRadius: 12,
    flexDirection: 'row', alignItems: 'center', gap: 16,
    shadowColor: '#0f172a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 2
  },
  gridIconContainer: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  gridLabel: { fontSize: 14, color: '#3c4a42' },
  gridValue: { fontSize: 14, fontWeight: '700', color: '#191c1e' },
  historySection: { marginBottom: 32 },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#191c1e', paddingHorizontal: 4, marginBottom: 16 },
  historyCard: {
    backgroundColor: '#ffffff', borderRadius: 12, overflow: 'hidden',
    shadowColor: '#0f172a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 2
  },
  historyRecord: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  historyLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  historyIconWrapper: { padding: 8, backgroundColor: '#eceef0', borderRadius: 8 },
  historyDate: { fontSize: 16, fontWeight: '700', color: '#191c1e' },
  historyDesc: { fontSize: 12, color: '#3c4a42' },
  historyRight: { alignItems: 'flex-end' },
  historyAmount: { fontSize: 16, fontWeight: '700', color: '#191c1e' },
  receiptLink: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  receiptText: { fontSize: 12, fontWeight: '600', color: '#006c49' },
  divider: { height: 1, backgroundColor: 'rgba(187,202,191,0.2)' },
  dangerZone: { paddingVertical: 16 },
  dangerCard: { backgroundColor: 'rgba(255,218,214,0.1)', borderWidth: 1, borderColor: 'rgba(186,26,26,0.2)', borderRadius: 12, padding: 16, alignItems: 'center' },
  dangerText: { fontSize: 14, color: '#3c4a42', textAlign: 'center', marginBottom: 16 },
  dangerButton: { width: '100%', borderWidth: 1, borderColor: '#ba1a1a', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  dangerButtonText: { color: '#ba1a1a', fontSize: 12, fontWeight: '600' },
  bottomNav: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: 80, backgroundColor: '#f7f9fb', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center',
    borderTopWidth: 1, borderTopColor: 'rgba(187,202,191,0.2)', paddingHorizontal: 16,
    paddingBottom: Platform.OS === 'ios' ? 20 : 0
  },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 4, paddingHorizontal: 20 },
  navItemActive: { backgroundColor: '#10b981', borderRadius: 24, paddingVertical: 4 },
  navLabel: { fontSize: 12, fontWeight: '600', color: '#565e74', marginTop: 4 },
  navLabelActive: { color: '#00422b' },
});
