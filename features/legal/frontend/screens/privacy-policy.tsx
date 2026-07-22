import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function PrivacyPolicyScreen() {
  const router = useRouter();

  const handleDeleteAccount = () => {
    Alert.alert('Delete Account', 'Are you sure you want to delete your account? This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => console.log('Account deleted') }
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
            <MaterialIcons name="arrow-back" size={24} color="#006c49" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Privacy Policy</Text>
        </View>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialIcons name="settings" size={24} color="#3c4a42" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Intro & Last Updated */}
        <View style={styles.sectionMargin}>
          <View style={styles.lastUpdatedBox}>
            <MaterialIcons name="update" size={16} color="#006c49" />
            <Text style={styles.lastUpdatedText}>Last updated: October 24, 2023</Text>
          </View>
          <Text style={styles.bodyText}>
            At Physiq-AI, your privacy is our priority. This policy outlines how we collect, use, and protect your data to provide a personalized health and nutrition experience.
          </Text>
        </View>

        {/* Section 1: Data Collection */}
        <View style={styles.sectionMargin}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="analytics" size={24} color="#006c49" />
            <Text style={styles.sectionTitle}>1. Data Collection</Text>
          </View>
          
          <View style={styles.gridGap}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Personal Information</Text>
              <Text style={styles.cardText}>Name, email address, and age provided during registration to create your unique fitness profile.</Text>
            </View>
            <View style={[styles.card, styles.cardBorderLeft]}>
              <Text style={styles.cardTitle}>Health & Biometric Data</Text>
              <Text style={styles.cardText}>Weight, height, dietary preferences, and workout logs processed by our AI to generate insights.</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Usage Data</Text>
              <Text style={styles.cardText}>Device identifiers, IP addresses, and app interaction logs used to optimize performance.</Text>
            </View>
          </View>
        </View>

        {/* Section 2: How We Use Your Data */}
        <View style={styles.sectionMargin}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="psychology" size={24} color="#006c49" />
            <Text style={styles.sectionTitle}>2. How We Use Your Data</Text>
          </View>
          <View style={styles.list}>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={24} color="#006c49" />
              <Text style={styles.listItemText}>Personalizing AI-driven nutrition and workout plans.</Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={24} color="#006c49" />
              <Text style={styles.listItemText}>Monitoring progress and providing motivational feedback.</Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={24} color="#006c49" />
              <Text style={styles.listItemText}>Technical maintenance and security monitoring.</Text>
            </View>
          </View>
        </View>

        {/* Section 3: Data Sharing */}
        <View style={[styles.sectionMargin, styles.highlightBox]}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="share" size={24} color="#006c49" />
            <Text style={styles.sectionTitle}>3. Sharing & Disclosure</Text>
          </View>
          <Text style={styles.bodyText}>
            We do not sell your personal data. We may share information with:
          </Text>
          <View style={styles.tagsContainer}>
            <View style={styles.tag}><Text style={styles.tagText}>Cloud Hosting Partners</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>AI Processing Units</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>Payment Processors</Text></View>
          </View>
        </View>

        {/* Section 4: Data Security */}
        <View style={styles.sectionMargin}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="shield" size={24} color="#006c49" />
            <Text style={styles.sectionTitle}>4. Data Security</Text>
          </View>
          <View style={styles.securityCard}>
            <View style={styles.securityIconContainer}>
              <MaterialIcons name="lock" size={24} color="#006c49" />
            </View>
            <Text style={styles.securityText}>
              We employ AES-256 encryption for data at rest and TLS 1.3 for data in transit. Our servers are monitored 24/7 for unauthorized access attempts.
            </Text>
          </View>
        </View>

        {/* Section 5: Your Rights */}
        <View style={styles.sectionMargin}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="gavel" size={24} color="#006c49" />
            <Text style={styles.sectionTitle}>5. Your Rights</Text>
          </View>
          <Text style={[styles.bodyText, { marginBottom: 16 }]}>
            Compliant with <Text style={{ fontWeight: 'bold', color: '#191c1e' }}>GDPR</Text> and <Text style={{ fontWeight: 'bold', color: '#191c1e' }}>CCPA</Text>, you have the right to:
          </Text>
          
          <View style={styles.rightsGrid}>
            <View style={styles.rightsCard}>
              <Text style={styles.rightsTitle}>Access & Portability</Text>
              <Text style={styles.rightsText}>Request a copy of your stored data in a machine-readable format.</Text>
            </View>
            <View style={styles.rightsCard}>
              <Text style={styles.rightsTitle}>Right to Erasure</Text>
              <Text style={styles.rightsText}>The "Right to be Forgotten" - delete all your records from our servers.</Text>
            </View>
          </View>
        </View>

        {/* Section 6: Cookies */}
        <View style={styles.sectionMargin}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="cookie" size={24} color="#006c49" />
            <Text style={styles.sectionTitle}>6. Cookies & Tracking</Text>
          </View>
          <Text style={styles.bodyText}>
            We use cookies to maintain your session and remember your preferences. You can manage cookie settings via your device's browser settings.
          </Text>
        </View>

        {/* Interactive Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.primaryButton}>
            <MaterialIcons name="file-download" size={24} color="#ffffff" />
            <Text style={styles.primaryButtonText}>Request My Data</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.outlineButton} onPress={handleDeleteAccount}>
            <MaterialIcons name="delete-forever" size={24} color="#ba1a1a" />
            <Text style={styles.outlineButtonText}>Delete My Account</Text>
          </TouchableOpacity>
          
          <Text style={styles.warningText}>
            Account deletion is irreversible. All training history and nutritional logs will be permanently removed.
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
  lastUpdatedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.2)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  lastUpdatedText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#006c49',
    marginLeft: 8,
  },
  bodyText: {
    fontSize: 16,
    color: '#3c4a42',
    lineHeight: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#191c1e',
    marginLeft: 8,
  },
  gridGap: {
    gap: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  cardBorderLeft: {
    borderLeftWidth: 4,
    borderLeftColor: '#006c49',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#006c49',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#3c4a42',
    lineHeight: 20,
  },
  list: {
    gap: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#eceef0',
    borderRadius: 8,
  },
  listItemText: {
    fontSize: 16,
    color: '#191c1e',
    marginLeft: 16,
    flex: 1,
  },
  highlightBox: {
    backgroundColor: '#e6e8ea',
    borderRadius: 16,
    padding: 24,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },
  tag: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#006c49',
  },
  securityCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(187, 202, 191, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  securityIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 108, 73, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  securityText: {
    flex: 1,
    fontSize: 16,
    color: '#3c4a42',
    lineHeight: 24,
  },
  rightsGrid: {
    gap: 16,
  },
  rightsCard: {
    backgroundColor: '#eceef0',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(187, 202, 191, 0.1)',
  },
  rightsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#191c1e',
    marginBottom: 4,
  },
  rightsText: {
    fontSize: 14,
    color: '#3c4a42',
    lineHeight: 20,
  },
  actionsContainer: {
    marginTop: 32,
    gap: 16,
  },
  primaryButton: {
    height: 56,
    backgroundColor: '#006c49',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  primaryButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 12,
  },
  outlineButton: {
    height: 56,
    borderWidth: 2,
    borderColor: '#ba1a1a',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ba1a1a',
    marginLeft: 12,
  },
  warningText: {
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: '#3c4a42',
    paddingHorizontal: 24,
    marginTop: 8,
  },
});
