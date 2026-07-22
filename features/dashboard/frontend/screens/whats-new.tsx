import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Animated, Platform, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

const colors = {
  background: '#f7f9fb',
  onSurface: '#191c1e',
  surface: '#f7f9fb',
  onSurfaceVariant: '#3c4a42',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f2f4f6',
  surfaceContainer: '#eceef0',
  primary: '#006c49',
  onPrimary: '#ffffff',
  primaryContainer: '#10b981',
  onPrimaryContainer: '#00422b',
  secondary: '#565e74',
  tertiary: '#855300',
  outlineVariant: '#bbcabf'
};

export default function WhatsNewScreen() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(true);

  return (
    <View style={styles.container}>
      {/* Background Dashboard (Blurred/Dimmed simulation) */}
      <View style={styles.backgroundApp}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Physiq-AI</Text>
          <View style={styles.headerIcons}>
            <MaterialIcons name="search" size={24} color={colors.onSurfaceVariant} style={{ marginRight: 16 }} />
            <MaterialIcons name="settings" size={24} color={colors.onSurfaceVariant} />
          </View>
        </View>

        <View style={styles.mockContent}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Progress</Text>
            <Text style={styles.sectionLink}>View Insights</Text>
          </View>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Steps Today</Text>
              <Text style={[styles.statValue, { color: colors.primary }]}>8,432</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Calorie Burn</Text>
              <Text style={[styles.statValue, { color: colors.tertiary }]}>1,240</Text>
            </View>
          </View>

          <View style={[styles.sectionHeader, { marginTop: 32 }]}>
            <Text style={styles.sectionTitle}>Recent Workouts</Text>
          </View>
          <View style={styles.emptyCard} />
        </View>
      </View>

      {/* Modal */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <View style={styles.iconCircle}>
                <MaterialIcons name="auto-awesome" size={48} color={colors.primary} />
              </View>
              <Text style={styles.modalTitle}>What's New in v2.4</Text>
              <Text style={styles.modalSubtitle}>We've upgraded your experience with major improvements.</Text>
            </View>

            {/* Feature List */}
            <View style={styles.featureList}>
              <View style={styles.featureItem}>
                <View style={styles.featureIconContainer}>
                  <MaterialIcons name="restaurant" size={24} color={colors.primary} />
                </View>
                <View style={styles.featureTextContainer}>
                  <Text style={styles.featureTitle}>300+ New Indian Foods</Text>
                  <Text style={styles.featureDesc}>Database expansion for better tracking of local favorites like Paneer Tikka and Ragi Dosa.</Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <View style={styles.featureIconContainer}>
                  <MaterialIcons name="timer" size={24} color={colors.primary} />
                </View>
                <View style={styles.featureTextContainer}>
                  <Text style={styles.featureTitle}>Smart Rest Timers</Text>
                  <Text style={styles.featureDesc}>Auto-adjusting rest periods based on your heart rate intensity and workout load.</Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <View style={styles.featureIconContainer}>
                  <MaterialIcons name="bolt" size={24} color={colors.primary} />
                </View>
                <View style={styles.featureTextContainer}>
                  <Text style={styles.featureTitle}>Performance Boost</Text>
                  <Text style={styles.featureDesc}>Engineered for speed. Enjoy 50% faster loading times for your personalized dashboard.</Text>
                </View>
              </View>
            </View>

            {/* Button Footer */}
            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.exploreButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.exploreButtonText}>Explore Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <View style={styles.navItemActive}>
          <MaterialIcons name="calendar-today" size={24} color={colors.onPrimaryContainer} />
          <Text style={styles.navTextActive}>Today</Text>
        </View>
        <View style={styles.navItem}>
          <MaterialIcons name="fitness-center" size={24} color={colors.secondary} />
          <Text style={styles.navText}>Workouts</Text>
        </View>
        <View style={styles.navItem}>
          <MaterialIcons name="restaurant" size={24} color={colors.secondary} />
          <Text style={styles.navText}>Nutrition</Text>
        </View>
        <View style={styles.navItem}>
          <MaterialIcons name="person" size={24} color={colors.secondary} />
          <Text style={styles.navText}>Profile</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backgroundApp: {
    flex: 1,
    opacity: 0.2, // Simulated blur/opacity
  },
  header: {
    height: 64,
    paddingTop: Platform.OS === 'ios' ? 40 : StatusBar.currentHeight || 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(247, 249, 251, 0.8)',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: -0.02,
  },
  headerIcons: {
    flexDirection: 'row',
  },
  mockContent: {
    padding: 20,
    paddingTop: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.onSurface,
  },
  sectionLink: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 12,
    padding: 16,
    width: '48%',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.secondary,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '800',
    marginTop: 4,
  },
  emptyCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 12,
    height: 160,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(25, 28, 30, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: colors.surfaceContainerLowest,
    width: '100%',
    maxWidth: 400,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 10,
  },
  modalHeader: {
    paddingTop: 32,
    paddingBottom: 24,
    paddingHorizontal: 24,
    alignItems: 'center',
    backgroundColor: 'rgba(0, 108, 73, 0.05)',
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 20,
  },
  featureList: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  featureIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.onSurface,
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
  },
  modalFooter: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  exploreButton: {
    backgroundColor: colors.primary,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  exploreButtonText: {
    color: colors.onPrimary,
    fontSize: 20,
    fontWeight: '600',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: Platform.OS === 'ios' ? 20 : 0,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: 'rgba(187, 202, 191, 0.2)',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  navText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.secondary,
    marginTop: 4,
  },
  navItemActive: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryContainer,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  navTextActive: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.onPrimaryContainer,
    marginTop: 4,
  }
});
