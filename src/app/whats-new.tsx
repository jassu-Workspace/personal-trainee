import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function WhatsNew() {
  const [modalVisible, setModalVisible] = useState(true);

  const closeModal = () => {
    setModalVisible(false);
  };

  return (
    <SafeAreaView className="bg-background text-on-surface min-h-screen flex flex-col">
      {/* Background Dashboard Content (Simulated) */}
      <View className="flex-grow flex flex-col pb-20 pt-16">
        <View className="fixed top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm flex items-center justify-between px-container-margin h-16">
          <Text className="font-display-lg text-headline-lg-mobile text-primary tracking-tight">Physiq-AI</Text>
          <View className="flex gap-4 flex-row">
            <MaterialIcons name="search" size={24} className="text-on-surface-variant" />
            <MaterialIcons name="settings" size={24} className="text-on-surface-variant" />
          </View>
        </View>

        <View className={`px-container-margin py-lg space-y-xl ${modalVisible ? 'opacity-20 blur-sm pointer-events-none' : ''}`}>
          <View className="space-y-md">
            <View className="flex justify-between items-end flex-row">
              <Text className="font-headline-md text-headline-md">Your Progress</Text>
              <Text className="font-label-md text-label-md text-primary">View Insights</Text>
            </View>
            <View className="grid grid-cols-2 gap-gutter">
              <View className="bento-card bg-surface-container-lowest rounded-xl p-md flex flex-col">
                <Text className="font-label-md text-label-md text-secondary">Steps Today</Text>
                <Text className="font-stats-lg text-stats-lg text-primary">8,432</Text>
              </View>
              <View className="bento-card bg-surface-container-lowest rounded-xl p-md flex flex-col">
                <Text className="font-label-md text-label-md text-secondary">Calorie Burn</Text>
                <Text className="font-stats-lg text-stats-lg text-tertiary">1,240</Text>
              </View>
            </View>
          </View>
          <View className="space-y-md">
            <Text className="font-headline-md text-headline-md">Recent Workouts</Text>
            <View className="bg-surface-container-lowest rounded-xl p-md bento-card h-40"></View>
          </View>
        </View>
      </View>

      {/* MODAL OVERLAY */}
      {modalVisible && (
        <View className="fixed inset-0 z-[100] flex items-center justify-center p-container-margin modal-backdrop transition-opacity duration-300" id="new-feature-modal">
          {/* Modal Card */}
          <View className="bg-surface-container-lowest w-full max-w-md rounded-xl overflow-hidden shadow-[0px_10px_30px_rgba(15,23,42,0.1)] transform scale-100 transition-transform duration-300">
            {/* Modal Header */}
            <View className="pt-xl pb-lg flex flex-col items-center text-center px-lg bg-gradient-to-b from-primary/5 to-transparent">
              <View className="w-20 h-20 bg-primary-container/20 rounded-full flex items-center justify-center mb-md animate-float">
                <MaterialIcons name="auto-awesome" size={48} className="text-primary" />
              </View>
              <Text className="font-headline-lg text-headline-lg-mobile text-on-surface mb-xs">What's New in v2.4</Text>
              <Text className="font-body-md text-body-md text-on-surface-variant">We've upgraded your experience with major improvements.</Text>
            </View>
            
            {/* Feature List */}
            <View className="px-lg pb-xl space-y-lg">
              {/* Feature 1 */}
              <View className="flex items-start gap-md group flex-row">
                <View className="w-12 h-12 flex-shrink-0 bg-surface-container rounded-lg flex items-center justify-center text-primary group-hover:bg-primary-container/20 transition-colors">
                  <MaterialIcons name="restaurant" size={24} className="text-primary" />
                </View>
                <View className="flex-grow flex-shrink">
                  <Text className="font-title-lg text-title-lg text-on-surface">300+ New Indian Foods</Text>
                  <Text className="font-body-md text-body-md text-on-surface-variant">Database expansion for better tracking of local favorites like Paneer Tikka and Ragi Dosa.</Text>
                </View>
              </View>

              {/* Feature 2 */}
              <View className="flex items-start gap-md group flex-row">
                <View className="w-12 h-12 flex-shrink-0 bg-surface-container rounded-lg flex items-center justify-center text-primary group-hover:bg-primary-container/20 transition-colors">
                  <MaterialIcons name="timer" size={24} className="text-primary" />
                </View>
                <View className="flex-grow flex-shrink">
                  <Text className="font-title-lg text-title-lg text-on-surface">Smart Rest Timers</Text>
                  <Text className="font-body-md text-body-md text-on-surface-variant">Auto-adjusting rest periods based on your heart rate intensity and workout load.</Text>
                </View>
              </View>

              {/* Feature 3 */}
              <View className="flex items-start gap-md group flex-row">
                <View className="w-12 h-12 flex-shrink-0 bg-surface-container rounded-lg flex items-center justify-center text-primary group-hover:bg-primary-container/20 transition-colors">
                  <MaterialIcons name="bolt" size={24} className="text-primary" />
                </View>
                <View className="flex-grow flex-shrink">
                  <Text className="font-title-lg text-title-lg text-on-surface">Performance Boost</Text>
                  <Text className="font-body-md text-body-md text-on-surface-variant">Engineered for speed. Enjoy 50% faster loading times for your personalized dashboard.</Text>
                </View>
              </View>
            </View>

            {/* Button Footer */}
            <View className="px-lg pb-xl">
              <TouchableOpacity 
                className="w-full bg-primary hover:bg-on-primary-fixed-variant text-on-primary h-14 rounded-xl font-title-lg text-title-lg shadow-lg active:scale-[0.98] transition-all duration-200 flex items-center justify-center" 
                onPress={closeModal}
              >
                <Text className="text-on-primary font-title-lg text-title-lg">Explore Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* Bottom Navigation */}
      <View className="fixed bottom-0 left-0 w-full h-20 flex flex-row justify-around items-center px-4 pb-safe bg-surface shadow-[0px_-4px_20px_rgba(15,23,42,0.05)] border-t border-outline-variant/20 z-40">
        <View className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-5 py-1">
          <MaterialIcons name="calendar-today" size={24} className="text-on-primary-container" />
          <Text className="font-label-md text-label-md text-on-primary-container">Today</Text>
        </View>
        <View className="flex flex-col items-center justify-center text-secondary px-5 py-1">
          <MaterialIcons name="fitness-center" size={24} className="text-secondary" />
          <Text className="font-label-md text-label-md text-secondary">Workouts</Text>
        </View>
        <View className="flex flex-col items-center justify-center text-secondary px-5 py-1">
          <MaterialIcons name="restaurant" size={24} className="text-secondary" />
          <Text className="font-label-md text-label-md text-secondary">Nutrition</Text>
        </View>
        <View className="flex flex-col items-center justify-center text-secondary px-5 py-1">
          <MaterialIcons name="person" size={24} className="text-secondary" />
          <Text className="font-label-md text-label-md text-secondary">Profile</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
