import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ImageBackground, Platform, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

const colors = {
  background: '#f7f9fb',
  onSurface: '#191c1e',
  surface: '#f7f9fb',
  onSurfaceVariant: '#3c4a42',
  surfaceContainerHigh: '#e6e8ea',
  primary: '#006c49',
  onPrimary: '#ffffff',
  primaryContainer: '#10b981',
  surfaceContainerLowest: '#ffffff',
  surfaceContainer: '#eceef0',
  surfaceVariant: '#e0e3e5',
  secondary: '#565e74'
};

export default function ExerciseDetailScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* TopAppBar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurfaceVariant} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Push Ups</Text>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialIcons name="more-vert" size={24} color={colors.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Video Placeholder */}
        <View style={styles.videoSection}>
          <ImageBackground 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7acFPxwrwchUjZiG47-oiZEEMJO5Um-hXa-ZFZMxyPtDVVKdQI6q9w_scK_7KC9-udapfNyMpGNf3MTMrc7fYx9AKM3iS6wJedh7paW0XbxDwM2K_dwx3WCyjt0h7Qc8uzcjnVkfsRY1WJpCiVHUCvhxSR1cN5q8l7TQlWAcv539PATFf_mFAN76_FhfEJrmjw8eO2J0V7ncYr8aFBxeG-rYjWLYr1jwmTrgnU3LWvYJz5XyFS2n9XqXdYBp-xcUTqZnWbqZDy0g' }}
            style={styles.videoBackground}
            imageStyle={styles.videoImage}
          >
            <View style={styles.videoOverlay}>
              <TouchableOpacity style={styles.playButton}>
                <MaterialIcons name="play-arrow" size={36} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>

        {/* Target Muscles & Info */}
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Target Muscles</Text>
          <View style={styles.chipContainer}>
            <View style={styles.chipPrimary}>
              <Text style={styles.chipPrimaryText}>Chest</Text>
            </View>
            <View style={styles.chipPrimary}>
              <Text style={styles.chipPrimaryText}>Triceps</Text>
            </View>
            <View style={styles.chipSecondary}>
              <Text style={styles.chipSecondaryText}>Shoulders</Text>
            </View>
          </View>
          
          <View style={styles.instructionsContainer}>
            <Text style={styles.cardTitleSmall}>Instructions</Text>
            <Text style={styles.instructionText}>1. Start in a plank position, hands slightly wider than shoulder-width.</Text>
            <Text style={styles.instructionText}>2. Lower your body until your chest nearly touches the floor.</Text>
            <Text style={styles.instructionText}>3. Pause, then push yourself back up to the starting position.</Text>
            <Text style={styles.instructionText}>4. Keep your core engaged and back straight throughout.</Text>
          </View>
        </View>

        {/* Tracker & Controls */}
        <View style={styles.trackerCard}>
          <View style={styles.trackerHeader}>
            <View>
              <Text style={styles.trackerLabel}>CURRENT SET</Text>
              <Text style={styles.trackerSetText}>1 <Text style={styles.trackerSetSub}>/ 4</Text></Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.trackerLabel}>REST TIMER</Text>
              <Text style={styles.trackerTime}>00:60</Text>
            </View>
          </View>

          <View style={styles.stepperContainer}>
            <TouchableOpacity style={styles.stepperButton}>
              <MaterialIcons name="remove" size={24} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
            <View style={styles.stepperCenter}>
              <Text style={styles.stepperValue}>12</Text>
              <Text style={styles.stepperSub}>Reps</Text>
            </View>
            <TouchableOpacity style={styles.stepperButton}>
              <MaterialIcons name="add" size={24} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Action Button */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialIcons name="check-circle" size={24} color={colors.onPrimary} style={{ marginRight: 8 }} />
          <Text style={styles.actionButtonText}>Mark Set Complete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 64,
    paddingTop: Platform.OS === 'ios' ? 40 : StatusBar.currentHeight || 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(247, 249, 251, 0.8)',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
  },
  iconButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.onSurface,
  },
  scrollContent: {
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  videoSection: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerHigh,
    aspectRatio: 16 / 9,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
    marginBottom: 24,
  },
  videoBackground: {
    width: '100%',
    height: '100%',
  },
  videoImage: {
    resizeMode: 'cover',
  },
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    backgroundColor: 'rgba(247, 249, 251, 0.8)',
    padding: 12,
    borderRadius: 30,
  },
  infoCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.onSurface,
    marginBottom: 12,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chipPrimary: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  chipPrimaryText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  chipSecondary: {
    backgroundColor: colors.surfaceContainer,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  chipSecondaryText: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '600',
  },
  instructionsContainer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceVariant,
  },
  cardTitleSmall: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.onSurface,
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.onSurfaceVariant,
    marginBottom: 4,
  },
  trackerCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
  },
  trackerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  trackerLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.onSurfaceVariant,
    letterSpacing: 1.2,
  },
  trackerSetText: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
  },
  trackerSetSub: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.onSurfaceVariant,
  },
  trackerTime: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.secondary,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceContainer,
    borderRadius: 8,
    padding: 12,
  },
  stepperButton: {
    padding: 8,
  },
  stepperCenter: {
    alignItems: 'center',
  },
  stepperValue: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.onSurface,
  },
  stepperSub: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.onSurfaceVariant,
  },
  actionContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
    paddingTop: 16,
    backgroundColor: 'rgba(247, 249, 251, 0.9)',
  },
  actionButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 8,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 4,
  },
  actionButtonText: {
    color: colors.onPrimary,
    fontSize: 20,
    fontWeight: '600',
  }
});
