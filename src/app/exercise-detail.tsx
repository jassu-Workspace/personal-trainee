import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ExerciseDetail() {
  const router = useRouter();
  const [reps, setReps] = useState(12);

  return (
    <SafeAreaView className="flex-1 bg-background text-on-surface antialiased min-h-screen pb-24">
      {/* TopAppBar */}
      <View className="absolute top-0 w-full z-50 bg-surface/80 shadow-sm flex-row items-center justify-between px-container-margin h-16">
        <TouchableOpacity onPress={() => router.back()} className="text-on-surface-variant hover:opacity-80 active:scale-95">
          <MaterialIcons name="arrow-back" size={24} color="#3c4a42" />
        </TouchableOpacity>
        <Text className="font-title-lg text-title-lg text-on-surface">Push Ups</Text>
        <TouchableOpacity className="text-on-surface-variant hover:opacity-80 active:scale-95">
          <MaterialIcons name="more-vert" size={24} color="#3c4a42" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 160 }} className="pt-20 px-container-margin space-y-lg">
        {/* Video Placeholder */}
        <View className="rounded-xl overflow-hidden bg-surface-container-high aspect-video relative shadow-[0px_4px_20px_rgba(15,23,42,0.05)]">
          <ImageBackground
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7acFPxwrwchUjZiG47-oiZEEMJO5Um-hXa-ZFZMxyPtDVVKdQI6q9w_scK_7KC9-udapfNyMpGNf3MTMrc7fYx9AKM3iS6wJedh7paW0XbxDwM2K_dwx3WCyjt0h7Qc8uzcjnVkfsRY1WJpCiVHUCvhxSR1cN5q8l7TQlWAcv539PATFf_mFAN76_FhfEJrmjw8eO2J0V7ncYr8aFBxeG-rYjWLYr1jwmTrgnU3LWvYJz5XyFS2n9XqXdYBp-xcUTqZnWbqZDy0g' }}
            className="w-full h-full absolute inset-0"
            resizeMode="cover"
          >
            <View className="absolute inset-0 flex items-center justify-center bg-black/20">
              <TouchableOpacity className="bg-surface/80 rounded-full p-sm active:scale-105">
                <MaterialIcons name="play-arrow" size={36} color="#006c49" />
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>

        {/* Target Muscles & Info */}
        <View className="bg-surface-container-lowest p-gutter rounded-xl shadow-[0px_4px_20px_rgba(15,23,42,0.05)] space-y-sm">
          <Text className="font-title-lg text-title-lg text-on-surface">Target Muscles</Text>
          <View className="flex-row flex-wrap gap-xs">
            <Text className="bg-primary-container/10 text-primary px-3 py-1 rounded-full font-label-md text-label-md">Chest</Text>
            <Text className="bg-primary-container/10 text-primary px-3 py-1 rounded-full font-label-md text-label-md">Triceps</Text>
            <Text className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full font-label-md text-label-md">Shoulders</Text>
          </View>
          <View className="pt-sm border-t border-surface-variant mt-sm">
            <Text className="font-title-lg text-title-lg text-on-surface mb-xs">Instructions</Text>
            <View className="space-y-base">
              <Text className="font-body-md text-body-md text-on-surface-variant">1. Start in a plank position, hands slightly wider than shoulder-width.</Text>
              <Text className="font-body-md text-body-md text-on-surface-variant">2. Lower your body until your chest nearly touches the floor.</Text>
              <Text className="font-body-md text-body-md text-on-surface-variant">3. Pause, then push yourself back up to the starting position.</Text>
              <Text className="font-body-md text-body-md text-on-surface-variant">4. Keep your core engaged and back straight throughout.</Text>
            </View>
          </View>
        </View>

        {/* Tracker & Controls */}
        <View className="bg-surface-container-lowest p-gutter rounded-xl shadow-[0px_4px_20px_rgba(15,23,42,0.05)] space-y-gutter relative overflow-hidden">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Current Set</Text>
              <Text className="font-headline-lg-mobile text-headline-lg-mobile text-primary">1 <Text className="font-title-lg text-title-lg text-on-surface-variant">/ 4</Text></Text>
            </View>
            <View className="text-right">
              <Text className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-right">Rest Timer</Text>
              <Text className="font-stats-lg text-stats-lg text-secondary text-right">00:60</Text>
            </View>
          </View>
          <View className="flex-row items-center justify-between bg-surface-container rounded-lg p-sm">
            <TouchableOpacity onPress={() => setReps(Math.max(0, reps - 1))} className="p-xs text-on-surface-variant active:scale-95">
              <MaterialIcons name="remove" size={24} color="#3c4a42" />
            </TouchableOpacity>
            <View className="text-center flex-1 items-center">
              <Text className="font-display-lg text-display-lg text-on-surface text-center">{reps}</Text>
              <Text className="font-label-md text-label-md text-on-surface-variant text-center">Reps</Text>
            </View>
            <TouchableOpacity onPress={() => setReps(reps + 1)} className="p-xs text-on-surface-variant active:scale-95">
              <MaterialIcons name="add" size={24} color="#3c4a42" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Action Button */}
      <View className="absolute bottom-0 left-0 w-full p-container-margin bg-surface/90 pb-8">
        <TouchableOpacity className="w-full bg-primary py-sm rounded-lg shadow-[0px_10px_30px_rgba(15,23,42,0.1)] active:scale-[0.98] flex-row items-center justify-center gap-xs min-h-[56px]">
          <MaterialIcons name="check-circle" size={24} color="#ffffff" />
          <Text className="text-on-primary font-title-lg text-title-lg">Mark Set Complete</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
