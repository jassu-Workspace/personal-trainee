import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, SafeAreaView, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface LeaderboardUser {
  id: string;
  rank: number;
  username: string;
  level: number;
  xp: string;
  dnaScore: number;
  avatar: string;
}

const DUMMY_DATA_GLOBAL: LeaderboardUser[] = [
  { id: '1', rank: 1, username: 'AlexHunter', level: 45, xp: '12,450', dnaScore: 99, avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', rank: 2, username: 'SarahFit', level: 42, xp: '11,200', dnaScore: 95, avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: '3', rank: 3, username: 'Mike_Lift', level: 40, xp: '10,800', dnaScore: 92, avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: '4', rank: 4, username: 'Emma_G', level: 38, xp: '9,500', dnaScore: 88, avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: '5', rank: 5, username: 'ChrisBeast', level: 35, xp: '8,900', dnaScore: 85, avatar: 'https://i.pravatar.cc/150?u=5' },
  { id: '6', rank: 6, username: 'JennyFit', level: 33, xp: '8,100', dnaScore: 82, avatar: 'https://i.pravatar.cc/150?u=6' },
  { id: '7', rank: 7, username: 'Tom_Shred', level: 30, xp: '7,500', dnaScore: 78, avatar: 'https://i.pravatar.cc/150?u=7' },
];

const DUMMY_DATA_GYM: LeaderboardUser[] = [
  { id: '1', rank: 1, username: 'AlexHunter', level: 45, xp: '12,450', dnaScore: 99, avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: '3', rank: 2, username: 'Mike_Lift', level: 40, xp: '10,800', dnaScore: 92, avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: '8', rank: 3, username: 'Dave_Gym', level: 32, xp: '8,000', dnaScore: 80, avatar: 'https://i.pravatar.cc/150?u=8' },
  { id: '9', rank: 4, username: 'Anna_Yoga', level: 28, xp: '6,500', dnaScore: 75, avatar: 'https://i.pravatar.cc/150?u=9' },
];

export default function LeaderboardsScreen() {
  const [activeTab, setActiveTab] = useState<'Global' | 'Gym'>('Global');

  const data = activeTab === 'Global' ? DUMMY_DATA_GLOBAL : DUMMY_DATA_GYM;

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return '#FFD700'; // Gold
      case 2: return '#C0C0C0'; // Silver
      case 3: return '#CD7F32'; // Bronze
      default: return '#757575'; // Gray
    }
  };

  const renderItem = ({ item }: { item: LeaderboardUser }) => (
    <View style={styles.card}>
      <View style={styles.rankContainer}>
        <Text style={[styles.rankText, { color: getRankColor(item.rank) }]}>
          {item.rank}
        </Text>
        {item.rank <= 3 && (
          <MaterialIcons name="emoji-events" size={16} color={getRankColor(item.rank)} style={styles.rankIcon} />
        )}
      </View>

      <Image source={{ uri: item.avatar }} style={styles.avatar} />

      <View style={styles.userInfo}>
        <Text style={styles.username}>{item.username}</Text>
        <Text style={styles.levelText}>Level {item.level} • {item.xp} XP</Text>
      </View>

      <View style={styles.badgeContainer}>
        <MaterialIcons name="biotech" size={14} color="#006c49" />
        <Text style={styles.badgeText}>{item.dnaScore}%</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Leaderboard</Text>
        </View>

        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleButton, activeTab === 'Global' && styles.toggleButtonActive]}
            onPress={() => setActiveTab('Global')}
            activeOpacity={0.8}
          >
            <Text style={[styles.toggleText, activeTab === 'Global' && styles.toggleTextActive]}>Global Rank</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, activeTab === 'Gym' && styles.toggleButtonActive]}
            onPress={() => setActiveTab('Gym')}
            activeOpacity={0.8}
          >
            <Text style={[styles.toggleText, activeTab === 'Gym' && styles.toggleTextActive]}>My Gym</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f9fb',
    paddingTop: Platform.OS === 'android' ? 24 : 0,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1a1a1a',
    letterSpacing: -0.5,
  },
  toggleContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    backgroundColor: '#e8ecef',
    borderRadius: 24,
    padding: 4,
    marginBottom: 24,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#006c49',
    shadowColor: '#006c49',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  toggleText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6e7a85',
  },
  toggleTextActive: {
    color: '#ffffff',
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  rankContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 44,
  },
  rankText: {
    fontSize: 18,
    fontWeight: '800',
  },
  rankIcon: {
    marginLeft: 2,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: 16,
    backgroundColor: '#f0f0f0',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  userInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  username: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  levelText: {
    fontSize: 13,
    color: '#6e7a85',
    fontWeight: '600',
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f2ee',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#006c49',
    marginLeft: 4,
  },
});
