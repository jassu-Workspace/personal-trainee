import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function AboutScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#3c4a42" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>About</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* App Logo and Version */}
        <View style={styles.logoSection}>
          <View style={styles.logoContainer}>
            <MaterialIcons name="fitness-center" size={48} color="#ffffff" />
          </View>
          <View style={styles.titleContainer}>
            <Text style={styles.appTitle}>physiq-ai</Text>
            <Text style={styles.appVersion}>v1.0.0 (Build 1)</Text>
          </View>
        </View>

        {/* Mission Statement */}
        <View style={styles.bentoCard}>
          <Text style={styles.sectionTitle}>Mission</Text>
          <Text style={styles.bodyText}>
            Precision Fitness for the Indian Lifestyle. We combine advanced AI algorithms with a deep understanding of Indian dietary habits and environmental factors to help you achieve peak physical performance through science-backed coaching.
          </Text>
        </View>

        {/* Changelog Section */}
        <View style={styles.changelogSection}>
          <View style={styles.changelogHeader}>
            <Text style={styles.sectionTitle}>What's New</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>New Update</Text>
            </View>
          </View>

          <View style={styles.bentoCardInner}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="restaurant" size={24} color="#006c49" />
            </View>
            <View style={styles.changelogContent}>
              <Text style={styles.changelogTitle}>Database Growth</Text>
              <Text style={styles.changelogDesc}>Added 300+ regional Indian foods with precise macro breakdown.</Text>
            </View>
          </View>

          <View style={[styles.bentoCardInner, { marginTop: 12 }]}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="calendar-today" size={24} color="#006c49" />
            </View>
            <View style={styles.changelogContent}>
              <Text style={styles.changelogTitle}>Smart Training</Text>
              <Text style={styles.changelogDesc}>New personalized workout plans tailored for home and gym environments.</Text>
            </View>
          </View>
        </View>

        {/* Team Section */}
        <View style={styles.bentoCard}>
          <Text style={styles.sectionTitle}>Physiq-AI Team</Text>
          <View style={styles.teamImages}>
            <Image source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCz1N4gJvKi71de52XnsbyBz9dcd57EOZRfD3nTRtm3NZxxyLUZiM2HurBbiD0NKTpKozMaZlfR7oj0IQzeIs9FQOdS4jue3qQBD2YM7psmPuyZ0ZdF-exWMGWTdwOo-Wds2kkmZrIg20U2oHCJuHSEwe4n3m8PRP5ylEsSrig2dG1kr8XKueyiawHLxm-nksqoJugR0cYol2Ng8fhVNhGMimhjq5n0EFqItnpLdgVHbjY5cBb5PsJ36uw6zKYoy87jL1JiSZCzjPI" }} style={[styles.teamAvatar, { zIndex: 3 }]} />
            <Image source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMEcKuxUwA955_F5dpSmHndhlSTg_56ulncvHH-rs2z0dgyQM4BkO17m4nJgdxkzV-I6EYK_Z2ojCJr74g-qt9IPFtSczzC0_dbV_HTG-rnIgB07Q5dXwpcwAxvmRJ6myTPfd3P-iST2_Sq4819cn7pRcNs_fbGeJ39sFlAbO8QeIZk35OGEjgXHl8hqw9Y_a88DomZJ_GfKDTvuBymQlj1f4NI8yArShcw9Q8GsqUeZ_vIUOAQyGpMx-JqZVyKLYtwkAd_URYxTI" }} style={[styles.teamAvatar, styles.teamAvatarOverlap, { zIndex: 2 }]} />
            <Image source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQVjdMKC2WrwKzbDcO4qmHAeB_NbSPMLqSc9iS0oy4EaZsG-xMK6Qp86nXGCffsWACImy0WseNg8S_9CJEAyVVeshkLz4zlARQGKHMibmfkmbStPdrPzSRoQYStgqpjkjEXVjiVGeFq5EgfYG129-dpF4u6FN8Qc2tEKOX1IAOc7_d4gljhUkJBq9xEz-93HFiDzSikyzxwIIEK-wQ0q4YOvz0OIdIGm3tZ41nHz86CryhPtsdRkZGM5s9KKxS9CYjt7jyBRDT19I" }} style={[styles.teamAvatar, styles.teamAvatarOverlap, { zIndex: 1 }]} />
            <View style={[styles.teamAvatar, styles.teamAvatarOverlap, styles.teamMore]}>
              <Text style={styles.teamMoreText}>+8</Text>
            </View>
          </View>
          <Text style={styles.bodyText}>
            A dedicated collective of athletes, data scientists, and nutritionists working to democratize elite health coaching.
          </Text>
        </View>

        {/* Links / Actions */}
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionCard}>
            <MaterialIcons name="star" size={24} color="#006c49" style={styles.actionIcon} />
            <Text style={styles.actionText}>Rate Us</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <MaterialIcons name="share" size={24} color="#006c49" style={styles.actionIcon} />
            <Text style={styles.actionText}>Share App</Text>
          </TouchableOpacity>
        </View>

        {/* Social Media Icons */}
        <View style={styles.socialSection}>
          <TouchableOpacity style={styles.socialIcon}>
            <MaterialIcons name="facebook" size={24} color="#5c647a" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialIcon}>
            <MaterialIcons name="public" size={24} color="#5c647a" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialIcon}>
            <MaterialIcons name="camera-alt" size={24} color="#5c647a" />
          </TouchableOpacity>
        </View>

        {/* Copyright */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2024 Physiq-AI. All rights reserved.</Text>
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
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#191c1e',
    marginLeft: 8,
  },
  scrollContent: {
    paddingTop: 24,
    paddingBottom: 32,
    paddingHorizontal: 20,
  },
  logoSection: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  logoContainer: {
    width: 96,
    height: 96,
    backgroundColor: '#006c49',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '3deg' }],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  titleContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#006c49',
    letterSpacing: -0.5,
  },
  appVersion: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3c4a42',
    opacity: 0.7,
    marginTop: 4,
  },
  bentoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'rgba(187, 202, 191, 0.3)',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#191c1e',
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 16,
    fontWeight: '400',
    color: '#3c4a42',
    lineHeight: 24,
  },
  changelogSection: {
    marginBottom: 16,
  },
  changelogHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  badge: {
    backgroundColor: 'rgba(0, 108, 73, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#006c49',
  },
  bentoCardInner: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  iconContainer: {
    backgroundColor: 'rgba(0, 108, 73, 0.1)',
    padding: 8,
    borderRadius: 8,
    marginRight: 16,
  },
  changelogContent: {
    flex: 1,
  },
  changelogTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#191c1e',
    marginBottom: 4,
  },
  changelogDesc: {
    fontSize: 14,
    color: '#3c4a42',
    lineHeight: 20,
  },
  teamImages: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  teamAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#ffffff',
    backgroundColor: '#e6e8ea',
  },
  teamAvatarOverlap: {
    marginLeft: -12,
  },
  teamMore: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  teamMoreText: {
    color: '#006c49',
    fontWeight: 'bold',
    fontSize: 12,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  actionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
    marginHorizontal: 4,
  },
  actionIcon: {
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#191c1e',
  },
  socialSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 16,
    marginBottom: 16,
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#eceef0',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6c7a71',
  },
});
