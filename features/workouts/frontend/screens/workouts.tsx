import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Platform, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

const colors = {
  background: '#f7f9fb',
  onBackground: '#191c1e',
  surface: '#f7f9fb',
  onSurface: '#191c1e',
  onSurfaceVariant: '#3c4a42',
  outlineVariant: '#bbcabf',
  primary: '#006c49',
  primaryFixed: '#6ffbbe',
  surfaceContainerHigh: '#e6e8ea',
  primaryContainer: '#10b981',
  onPrimaryContainer: '#00422b',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f2f4f6',
  surfaceContainer: '#eceef0',
  surfaceVariant: '#e0e3e5'
};

export default function WorkoutsScreen() {
  const router = useRouter();
  
  return (
    <View style={styles.container}>
      {/* TopAppBar */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurfaceVariant} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>physiq-ai</Text>
        <View style={styles.streakBadge}>
          <MaterialIcons name="local-fire-department" size={18} color={colors.tertiaryContainer} />
          <Text style={styles.streakText}>4</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Player Stats Section */}
        <View style={styles.section}>
          <View style={styles.playerHeaderRow}>
            <View>
              <Text style={styles.weekTitle}>Level 4: Rookie</Text>
              <Text style={styles.phaseTitle}>Physiq Score: 450</Text>
            </View>
            <View style={styles.rankBadge}>
              <MaterialIcons name="stars" size={24} color={colors.onPrimaryContainer} />
            </View>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '45%' }]} />
            </View>
            <Text style={styles.progressText}>450 / 1000 XP</Text>
          </View>
        </View>

        {/* Prominent Today Card (Day 1) */}
        <View style={styles.todayCard}>
          <View style={styles.imageHeader}>
            <Image 
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrNHLLnSQ3rFc79aW2xBb6ticSUOxHwkF40yOm7wUE1XGcE-YZfpul2QbsGrFhdF9Lgoikr3fIUhAjjls6EDg_gRK2IgH-orlsGYXKEHflXbkfd_q2QmzSNRt5XEOZVOuU6tJDBLWaKXkRBDt4z2vj5vE8FQz1cNOuEdksIXZscgqPnUNfc9NhfLDkNS1QQJH3A6vJrZNXbaIo0iq8KgBjjBwoApuOZbJrNvvu1HgxRcnqQs_B9KRJgh13F6ZjPmWsZKTLyCzV6TI' }} 
              style={styles.cardImage} 
            />
            <View style={styles.imageOverlay} />
            <View style={styles.badgeContainer}>
              <View style={styles.todayBadge}>
                <Text style={styles.todayBadgeText}>TODAY</Text>
              </View>
            </View>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Day 1: Upper Body</Text>
            <View style={styles.cardInfo}>
              <View style={styles.infoItem}>
                <MaterialIcons name="schedule" size={18} color={colors.onSurfaceVariant} />
                <Text style={styles.infoText}>45 min</Text>
              </View>
              <View style={styles.infoItem}>
                <MaterialIcons name="fitness-center" size={18} color={colors.onSurfaceVariant} />
                <Text style={styles.infoText}>6 exercises</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Start Workout</Text>
              <MaterialIcons name="play-arrow" size={24} color={colors.onPrimaryContainer} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Upcoming Days List / Daily Quests */}
        <View style={styles.upcomingSection}>
          <Text style={styles.sectionTitle}>Daily Quests</Text>
          
          {/* Day 2: Core (Upcoming) */}
          <View style={styles.upcomingCard}>
            <View style={styles.upcomingInfo}>
              <View style={styles.iconCircle}>
                <MaterialIcons name="self-improvement" size={24} color={colors.onSurfaceVariant} />
              </View>
              <View>
                <Text style={styles.upcomingTitle}>Day 2: Core</Text>
                <View style={styles.upcomingTime}>
                  <MaterialIcons name="schedule" size={16} color={colors.onSurfaceVariant} />
                  <Text style={styles.upcomingTimeText}>20 min</Text>
                </View>
              </View>
            </View>
            <View style={[styles.upcomingBadge, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <Text style={[styles.upcomingBadgeText, { color: colors.primary }]}>+150 XP</Text>
            </View>
          </View>

          {/* Day 3: Lower Body (Upcoming) */}
          <View style={styles.upcomingCard}>
            <View style={styles.upcomingInfo}>
              <View style={styles.iconCircle}>
                <MaterialIcons name="directions-run" size={24} color={colors.onSurfaceVariant} />
              </View>
              <View>
                <Text style={styles.upcomingTitle}>Day 3: Lower Body</Text>
                <View style={styles.upcomingTime}>
                  <MaterialIcons name="schedule" size={16} color={colors.onSurfaceVariant} />
                  <Text style={styles.upcomingTimeText}>50 min</Text>
                </View>
              </View>
            </View>
            <View style={[styles.upcomingBadge, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <Text style={[styles.upcomingBadgeText, { color: colors.primary }]}>+200 XP</Text>
            </View>
          </View>

          {/* Day 4: Rest */}
          <View style={styles.restCard}>
            <View style={styles.upcomingInfo}>
              <View style={[styles.iconCircle, { backgroundColor: colors.surfaceContainer }]}>
                <MaterialIcons name="bed" size={24} color={colors.onSurfaceVariant} />
              </View>
              <View>
                <Text style={styles.upcomingTitle}>Day 4: Active Recovery</Text>
                <Text style={styles.restSubtext}>Light stretching or walk</Text>
              </View>
            </View>
            <View style={[styles.upcomingBadge, { backgroundColor: colors.surfaceContainerHigh }]}>
              <Text style={styles.upcomingBadgeText}>REST</Text>
            </View>
          </View>

        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* BottomNavBar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="home" size={24} color={colors.onSurfaceVariant} />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="add-circle" size={24} color={colors.onSurfaceVariant} />
          <Text style={styles.navText}>Log</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItemActive}>
          <MaterialIcons name="fitness-center" size={24} color={colors.primary} />
          <Text style={styles.navTextActive}>Workouts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="person" size={24} color={colors.onSurfaceVariant} />
          <Text style={styles.navText}>Profile</Text>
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
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: -0.02,
  },
  scrollContent: {
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 24,
  },
  weekTitle: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '700',
    color: colors.onSurface,
    letterSpacing: -0.01,
  },
  playerHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rankBadge: {
    backgroundColor: colors.primaryContainer,
    padding: 8,
    borderRadius: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(226, 145, 0, 0.15)', // tertiary-container with opacity
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  streakText: {
    color: colors.tertiaryContainer,
    fontWeight: '800',
    fontSize: 14,
    marginLeft: 2,
  },
  phaseTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.onSurfaceVariant,
    marginTop: 4,
    fontWeight: '600',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: colors.surfaceContainerHigh,
    borderRadius: 4,
    marginRight: 12,
    overflow: 'hidden',
  },
  progressFill: {
    width: '25%',
    height: '100%',
    backgroundColor: colors.primaryContainer,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.onSurfaceVariant,
    letterSpacing: 0.05,
  },
  todayCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 12,
    marginTop: 32,
    overflow: 'hidden',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
  },
  imageHeader: {
    height: 192,
    width: '100%',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  badgeContainer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  todayBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  todayBadgeText: {
    color: colors.onPrimaryContainer,
    fontSize: 12,
    fontWeight: '600',
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.onSurface,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  infoText: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    marginLeft: 8,
  },
  startButton: {
    backgroundColor: colors.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 24,
  },
  startButtonText: {
    color: colors.onPrimaryContainer,
    fontSize: 20,
    fontWeight: '600',
    marginRight: 8,
  },
  upcomingSection: {
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.onSurface,
    marginBottom: 16,
  },
  upcomingCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  upcomingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  upcomingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.onSurface,
  },
  upcomingTime: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  upcomingTimeText: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    marginLeft: 4,
  },
  upcomingBadge: {
    backgroundColor: colors.surfaceContainer,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  upcomingBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.onSurfaceVariant,
  },
  restCard: {
    backgroundColor: colors.surfaceVariant,
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    opacity: 0.7,
    borderWidth: 1,
    borderColor: 'rgba(187, 202, 191, 0.3)',
  },
  restSubtext: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingVertical: 12,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 8,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  navText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  navItemActive: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  navTextActive: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 4,
  }
});
