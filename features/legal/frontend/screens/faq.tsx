import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function FAQScreen() {
  const router = useRouter();
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#191c1e" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>physiq-ai</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header & Search */}
        <View style={styles.sectionMargin}>
          <Text style={styles.mainHeading}>Help Center</Text>
          <Text style={styles.subHeading}>How can we help you today?</Text>
          <View style={styles.searchContainer}>
            <MaterialIcons name="search" size={20} color="#3c4a42" style={styles.searchIcon} />
            <TextInput 
              style={styles.searchInput}
              placeholder="Search for help..."
              placeholderTextColor="#3c4a42"
            />
          </View>
        </View>

        {/* Categories */}
        <View style={styles.sectionMargin}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesGrid}>
            <TouchableOpacity style={styles.categoryCard}>
              <View style={[styles.categoryIconContainer, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
                <MaterialIcons name="rocket-launch" size={20} color="#006c49" />
              </View>
              <Text style={styles.categoryText}>Getting Started</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.categoryCard}>
              <View style={[styles.categoryIconContainer, { backgroundColor: 'rgba(226, 145, 0, 0.1)' }]}>
                <MaterialIcons name="restaurant" size={20} color="#e29100" />
              </View>
              <Text style={styles.categoryText}>Food Logging</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.categoryCard}>
              <View style={[styles.categoryIconContainer, { backgroundColor: 'rgba(218, 226, 253, 0.3)' }]}>
                <MaterialIcons name="fitness-center" size={20} color="#565e74" />
              </View>
              <Text style={styles.categoryText}>Workouts</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.categoryCard}>
              <View style={[styles.categoryIconContainer, { backgroundColor: 'rgba(255, 218, 214, 0.5)' }]}>
                <MaterialIcons name="credit-card" size={20} color="#ba1a1a" />
              </View>
              <Text style={styles.categoryText}>Payments</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Popular FAQs */}
        <View style={styles.sectionMargin}>
          <Text style={styles.sectionTitle}>Popular FAQs</Text>
          <View style={styles.faqContainer}>
            {/* FAQ 1 */}
            <View style={styles.faqItem}>
              <TouchableOpacity style={styles.faqHeader} onPress={() => toggleFAQ(1)}>
                <Text style={styles.faqTitle}>How do I change my calorie target?</Text>
                <MaterialIcons 
                  name={expandedFAQ === 1 ? "expand-less" : "expand-more"} 
                  size={24} 
                  color="#3c4a42" 
                />
              </TouchableOpacity>
              {expandedFAQ === 1 && (
                <View style={styles.faqContent}>
                  <Text style={styles.faqText}>
                    To update your daily calorie target, go to your <Text style={{ fontWeight: 'bold' }}>Profile</Text> tab, tap on <Text style={{ fontWeight: 'bold' }}>Goals & Settings</Text>, and then select <Text style={{ fontWeight: 'bold' }}>Nutrition Goals</Text>. You can manually adjust your targets there or recalculate them based on your current weight and goals.
                  </Text>
                </View>
              )}
            </View>

            {/* FAQ 2 */}
            <View style={[styles.faqItem, { borderBottomWidth: 0 }]}>
              <TouchableOpacity style={styles.faqHeader} onPress={() => toggleFAQ(2)}>
                <Text style={styles.faqTitle}>Is my data secure?</Text>
                <MaterialIcons 
                  name={expandedFAQ === 2 ? "expand-less" : "expand-more"} 
                  size={24} 
                  color="#3c4a42" 
                />
              </TouchableOpacity>
              {expandedFAQ === 2 && (
                <View style={styles.faqContent}>
                  <Text style={styles.faqText}>
                    Yes, your privacy and data security are our top priority. All personal and health data is encrypted both in transit and at rest using industry-standard protocols. We do not sell your personal data to third parties.
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Contact Support CTA */}
        <View style={styles.ctaContainer}>
          <Text style={styles.ctaText}>Still need help?</Text>
          <TouchableOpacity style={styles.ctaButton}>
            <MaterialIcons name="support-agent" size={24} color="#ffffff" />
            <Text style={styles.ctaButtonText}>Contact Support</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 20,
    backgroundColor: 'rgba(247, 249, 251, 0.8)',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e3e5',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#006c49',
    marginLeft: 8,
    letterSpacing: -0.5,
  },
  scrollContent: {
    paddingTop: 24,
    paddingBottom: 80,
    paddingHorizontal: 20,
  },
  sectionMargin: {
    marginBottom: 32,
  },
  mainHeading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#191c1e',
    marginBottom: 8,
    letterSpacing: -0.01,
  },
  subHeading: {
    fontSize: 14,
    color: '#3c4a42',
    marginBottom: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  searchIcon: {
    paddingLeft: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    paddingRight: 12,
    paddingLeft: 8,
    fontSize: 14,
    color: '#191c1e',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#191c1e',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  categoryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#191c1e',
  },
  faqContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
    overflow: 'hidden',
  },
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#e0e3e5',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#191c1e',
    flex: 1,
  },
  faqContent: {
    backgroundColor: '#f2f4f6',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  faqText: {
    fontSize: 14,
    color: '#3c4a42',
    lineHeight: 20,
  },
  ctaContainer: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 32,
  },
  ctaText: {
    fontSize: 14,
    color: '#3c4a42',
    marginBottom: 16,
  },
  ctaButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#006c49',
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 4,
  },
  ctaButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 8,
  },
});
