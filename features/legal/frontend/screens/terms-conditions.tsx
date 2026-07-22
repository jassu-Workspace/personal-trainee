import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function TermsConditionsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
            <MaterialIcons name="arrow-back" size={24} color="#006c49" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Terms & Conditions</Text>
        </View>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialIcons name="settings" size={24} color="#3c4a42" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header Info */}
        <View style={styles.sectionMargin}>
          <Text style={styles.label}>LAST UPDATED</Text>
          <Text style={styles.dateTitle}>October 24, 2023</Text>
        </View>

        {/* Acceptance of Terms */}
        <View style={styles.sectionMargin}>
          <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
          <Text style={styles.bodyText}>
            By accessing or using the Physiq-AI application, you agree to be bound by these Terms and Conditions and our <Text style={styles.link}>Privacy Policy</Text>. If you do not agree to all of these terms, do not use the application. We reserve the right to modify these terms at any time.
          </Text>
        </View>

        {/* Account Registration */}
        <View style={styles.sectionMargin}>
          <Text style={styles.sectionTitle}>2. Account Registration</Text>
          <Text style={[styles.bodyText, { marginBottom: 16 }]}>
            To access certain features of Physiq-AI, you may be required to create an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate.
          </Text>
          <View style={styles.bulletList}>
            <View style={styles.bulletItem}>
              <Text style={styles.bulletPoint}>•</Text>
              <Text style={styles.bulletText}>You are responsible for safeguarding your password.</Text>
            </View>
            <View style={styles.bulletItem}>
              <Text style={styles.bulletPoint}>•</Text>
              <Text style={styles.bulletText}>You must notify us immediately of any unauthorized use of your account.</Text>
            </View>
          </View>
        </View>

        {/* User Conduct */}
        <View style={styles.sectionMargin}>
          <Text style={styles.sectionTitle}>3. User Conduct</Text>
          <Text style={styles.bodyText}>
            You agree not to use the application for any purpose that is prohibited by these Terms. You are responsible for all of your activity in connection with the application. You shall not upload, distribute, or otherwise publish through the application any content that is libelous, defamatory, or obscene.
          </Text>
        </View>

        {/* Health Disclaimer */}
        <View style={styles.sectionMargin}>
          <View style={styles.disclaimerBox}>
            <View style={styles.disclaimerHeader}>
              <MaterialIcons name="health-and-safety" size={24} color="#00422b" />
              <Text style={styles.disclaimerTitle}>4. Health Disclaimer</Text>
            </View>
            <Text style={styles.disclaimerBoldText}>
              Consult a physician before starting any exercise or nutrition program.
            </Text>
            <Text style={styles.disclaimerText}>
              Physiq-AI is an information provider only and does not provide medical advice. The contents of the app, such as text, graphics, and images, are for informational purposes only and are not intended to be a substitute for professional medical advice, diagnosis, or treatment.
            </Text>
          </View>
        </View>

        {/* Subscription Terms */}
        <View style={styles.sectionMargin}>
          <Text style={styles.sectionTitle}>5. Subscription Terms</Text>
          <Text style={styles.bodyText}>
            Some parts of the Service are billed on a subscription basis. You will be billed in advance on a recurring and periodic basis. At the end of each period, your subscription will automatically renew under the exact same conditions unless you cancel it or Physiq-AI cancels it.
          </Text>
        </View>

        {/* Privacy Policy Reference */}
        <View style={styles.sectionMargin}>
          <Text style={styles.sectionTitle}>6. Privacy Policy Reference</Text>
          <Text style={styles.bodyText}>
            Your use of Physiq-AI is also governed by our Privacy Policy, which is incorporated into these terms by reference. Please review our <Text style={styles.link}>Privacy Policy</Text> to understand our practices regarding the collection and use of your personal data.
          </Text>
        </View>

        {/* Limitation of Liability */}
        <View style={styles.sectionMargin}>
          <Text style={styles.sectionTitle}>7. Limitation of Liability</Text>
          <Text style={styles.bodyText}>
            In no event shall Physiq-AI, its directors, employees, partners, or agents, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the application.
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footerContainer}>
          <TouchableOpacity style={styles.footerButton} onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={24} color="#ffffff" />
            <Text style={styles.footerButtonText}>Back to Settings</Text>
          </TouchableOpacity>
          <Text style={styles.footerText}>
            Questions? <Text style={styles.link}>Contact Support</Text>
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f9fb',
  },
  header: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(247, 249, 251, 0.8)',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e3e5',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 8,
    marginHorizontal: -8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#006c49',
    marginLeft: 8,
  },
  scrollContent: {
    paddingTop: 24,
    paddingBottom: 32,
    paddingHorizontal: 20,
  },
  sectionMargin: {
    marginBottom: 32,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3c4a42',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  dateTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#191c1e',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#191c1e',
    marginBottom: 16,
  },
  bodyText: {
    fontSize: 16,
    color: '#3c4a42',
    lineHeight: 24,
  },
  link: {
    color: '#006c49',
    textDecorationLine: 'underline',
  },
  bulletList: {
    paddingLeft: 24,
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  bulletPoint: {
    fontSize: 16,
    color: '#3c4a42',
    marginRight: 8,
    lineHeight: 24,
  },
  bulletText: {
    flex: 1,
    fontSize: 16,
    color: '#3c4a42',
    lineHeight: 24,
  },
  disclaimerBox: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderLeftWidth: 4,
    borderLeftColor: '#006c49',
    padding: 24,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  disclaimerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#00422b',
    marginLeft: 8,
  },
  disclaimerBoldText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#00422b',
    marginBottom: 16,
  },
  disclaimerText: {
    fontSize: 14,
    color: 'rgba(0, 66, 43, 0.8)',
    lineHeight: 20,
  },
  footerContainer: {
    marginTop: 32,
    paddingTop: 32,
    borderTopWidth: 1,
    borderTopColor: 'rgba(187, 202, 191, 0.3)',
    gap: 16,
  },
  footerButton: {
    height: 56,
    backgroundColor: '#006c49',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#006c49',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  footerButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 8,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#3c4a42',
    paddingVertical: 16,
  },
});
