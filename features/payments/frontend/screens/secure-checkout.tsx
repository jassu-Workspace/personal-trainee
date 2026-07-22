import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, TextInput, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function SecureCheckout() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState('upi');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
            <MaterialIcons name="arrow-back" size={24} color="#006c49" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
        </View>
        <Text style={styles.headerLogo}>Physiq-AI</Text>
        <View style={styles.headerRight}>
          <MaterialIcons name="lock" size={20} color="#006c49" />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.secureBanner}>
          <MaterialIcons name="verified-user" size={24} color="#006c49" />
          <View style={styles.secureBannerText}>
            <Text style={styles.secureBannerTitle}>SECURE PAYMENT</Text>
            <Text style={styles.secureBannerSubtitle}>Your transaction is protected with 256-bit SSL encryption.</Text>
          </View>
        </View>

        <View style={styles.orderSummaryCard}>
          <View style={styles.orderSummaryHeader}>
            <Text style={styles.orderSummaryTitle}>Order Summary</Text>
          </View>
          <View style={styles.orderSummaryBody}>
            <View style={styles.orderSummaryRow}>
              <View>
                <Text style={styles.planName}>Annual Pro Plan</Text>
                <Text style={styles.planDesc}>Full access to all workouts & nutrition tools</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.planPrice}>₹1,499</Text>
                <Text style={styles.planDuration}>per year</Text>
              </View>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Subtotal</Text>
              <Text style={styles.costValue}>₹1,499.00</Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Tax (GST 18%)</Text>
              <Text style={styles.costValue}>Included</Text>
            </View>
            <View style={[styles.costRow, { marginTop: 12 }]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>₹1,499.00</Text>
            </View>
          </View>
        </View>

        <View style={styles.paymentMethodsSection}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.methodsList}>
            <PaymentOption 
              id="upi" title="UPI" subtitle="Google Pay, PhonePe, Paytm" icon="account-balance-wallet"
              selected={paymentMethod === 'upi'} onSelect={() => setPaymentMethod('upi')}
            >
              {paymentMethod === 'upi' && (
                <View style={styles.upiInputContainer}>
                  <TextInput style={styles.upiInput} placeholder="Enter UPI ID (e.g., user@okhdfc)" placeholderTextColor="#5c647a" />
                </View>
              )}
            </PaymentOption>
            <PaymentOption 
              id="card" title="Credit / Debit Card" subtitle="Visa, Mastercard, RuPay" icon="credit-card"
              selected={paymentMethod === 'card'} onSelect={() => setPaymentMethod('card')}
            />
            <PaymentOption 
              id="netbanking" title="Net Banking" subtitle="All major Indian banks supported" icon="account-balance"
              selected={paymentMethod === 'netbanking'} onSelect={() => setPaymentMethod('netbanking')}
            />
          </View>
        </View>

        <View style={styles.trustBadges}>
          <TrustBadge icon="verified" text="PCI-DSS COMPLIANT" />
          <TrustBadge icon="lock" text="SSL SECURED" />
          <TrustBadge icon="shield" text="TRUSTED BY 1M+" />
        </View>
        
        <View style={{ height: 120 }} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.payButton} onPress={() => router.push('/payment-success')}>
          <MaterialIcons name="lock" size={20} color="#ffffff" style={{ marginRight: 8 }} />
          <Text style={styles.payButtonText}>Pay ₹1,499</Text>
        </TouchableOpacity>
        <Text style={styles.payButtonHint}>One-time payment for 12 months access.</Text>
      </View>
    </SafeAreaView>
  );
}

function PaymentOption({ id, title, subtitle, icon, selected, onSelect, children }: any) {
  return (
    <TouchableOpacity 
      style={[styles.paymentOption, selected && styles.paymentOptionSelected]} 
      onPress={onSelect}
      activeOpacity={0.8}
    >
      <View style={styles.paymentOptionHeader}>
        <View style={styles.paymentOptionLeft}>
          <View style={styles.paymentOptionIcon}>
            <MaterialIcons name={icon} size={24} color="#3c4a42" />
          </View>
          <View>
            <Text style={styles.paymentOptionTitle}>{title}</Text>
            <Text style={styles.paymentOptionSubtitle}>{subtitle}</Text>
          </View>
        </View>
        <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
          {selected && <View style={styles.radioInner} />}
        </View>
      </View>
      {children}
    </TouchableOpacity>
  );
}

function TrustBadge({ icon, text }: { icon: any, text: string }) {
  return (
    <View style={styles.trustBadge}>
      <MaterialIcons name={icon} size={16} color="#3c4a42" />
      <Text style={styles.trustBadgeText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f7f9fb' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, height: 64, backgroundColor: 'rgba(247,249,251,0.8)',
    borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  iconButton: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: '600', color: '#191c1e' },
  headerLogo: { fontSize: 24, fontWeight: '700', color: '#006c49', letterSpacing: -0.5 },
  headerRight: { width: 40, alignItems: 'flex-end', justifyContent: 'center' },
  scrollContent: { padding: 20 },
  secureBanner: {
    flexDirection: 'row', backgroundColor: 'rgba(111,251,190,0.2)',
    padding: 16, borderRadius: 12, marginBottom: 24, alignItems: 'flex-start', gap: 16
  },
  secureBannerText: { flex: 1 },
  secureBannerTitle: { fontSize: 12, fontWeight: '600', color: '#005236', letterSpacing: 0.5, marginBottom: 4 },
  secureBannerSubtitle: { fontSize: 14, color: '#3c4a42' },
  orderSummaryCard: {
    backgroundColor: '#ffffff', borderRadius: 12, marginBottom: 32,
    shadowColor: '#0f172a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 2,
    overflow: 'hidden'
  },
  orderSummaryHeader: { padding: 16, backgroundColor: '#e6e8ea', borderBottomWidth: 1, borderBottomColor: 'rgba(187,202,191,0.1)' },
  orderSummaryTitle: { fontSize: 20, fontWeight: '600', color: '#191c1e' },
  orderSummaryBody: { padding: 24 },
  orderSummaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  planName: { fontSize: 20, fontWeight: '600', color: '#191c1e', marginBottom: 4 },
  planDesc: { fontSize: 14, color: '#3c4a42', maxWidth: 200 },
  planPrice: { fontSize: 32, fontWeight: '800', color: '#191c1e' },
  planDuration: { fontSize: 12, fontWeight: '600', color: '#3c4a42' },
  divider: { height: 1, backgroundColor: 'rgba(187,202,191,0.2)', marginVertical: 16 },
  costRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  costLabel: { fontSize: 14, color: '#3c4a42' },
  costValue: { fontSize: 12, fontWeight: '600', color: '#191c1e' },
  totalLabel: { fontSize: 20, fontWeight: '600', color: '#191c1e' },
  totalValue: { fontSize: 20, fontWeight: '600', color: '#006c49' },
  paymentMethodsSection: { marginBottom: 32 },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#191c1e', marginBottom: 16, paddingHorizontal: 4 },
  methodsList: { gap: 16 },
  paymentOption: {
    backgroundColor: '#ffffff', borderRadius: 12, padding: 24,
    borderWidth: 2, borderColor: 'transparent',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 1
  },
  paymentOptionSelected: { borderColor: '#006c49', backgroundColor: 'rgba(0,108,73,0.05)' },
  paymentOptionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  paymentOptionLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  paymentOptionIcon: { width: 48, height: 48, backgroundColor: '#eceef0', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  paymentOptionTitle: { fontSize: 20, fontWeight: '600', color: '#191c1e', marginBottom: 4 },
  paymentOptionSubtitle: { fontSize: 14, color: '#3c4a42' },
  radioOuter: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#6c7a71', justifyContent: 'center', alignItems: 'center' },
  radioOuterSelected: { borderColor: '#006c49' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#006c49' },
  upiInputContainer: { marginTop: 16 },
  upiInput: { height: 48, backgroundColor: '#eceef0', borderRadius: 8, paddingHorizontal: 16, fontSize: 14 },
  trustBadges: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 16, opacity: 0.6, marginBottom: 32 },
  trustBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  trustBadgeText: { fontSize: 12, fontWeight: '600', color: '#3c4a42' },
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(247,249,251,0.9)', padding: 20,
    borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.05)',
    paddingBottom: Platform.OS === 'ios' ? 40 : 20
  },
  payButton: {
    height: 56, backgroundColor: '#006c49', borderRadius: 12,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    shadowColor: '#006c49', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 20, elevation: 4
  },
  payButtonText: { color: '#ffffff', fontSize: 20, fontWeight: '600' },
  payButtonHint: { textAlign: 'center', fontSize: 14, color: '#3c4a42', marginTop: 12 }
});
