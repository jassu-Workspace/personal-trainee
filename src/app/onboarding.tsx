import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="bg-surface text-on-surface h-screen w-full overflow-hidden flex flex-col font-body-lg">
      {/* Top Area (Skip Button) */}
      <View className="w-full px-container-margin pt-lg pb-sm flex flex-row justify-end shrink-0 z-20 absolute top-0 left-0">
        <TouchableOpacity onPress={() => router.push('/sign-in')} className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors active:scale-95 px-sm py-xs rounded-full hover:bg-surface-container-low">
          <Text className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">
            Skip
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main Content Carousel Area */}
      <View className="flex-1 w-full flex flex-col relative z-10 pt-16">
        {/* Image Container */}
        <View className="relative w-full flex-1 min-h-[353px] flex flex-row items-center justify-center px-container-margin">
          {/* Background Decoration */}
          <View className="absolute w-[80vw] h-[80vw] max-w-[400px] max-h-[400px] bg-primary-container/20 rounded-full blur-3xl -z-10" />
          <View className="relative w-full max-w-sm aspect-square">
            <Image 
              className="w-full h-full object-contain animate-[float_6s_ease-in-out_infinite]"
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzNN2qomrsvkyHvAJmYjXqRuacumh8rnNHqR8f0VQfannP2bXoJTOm78stHYR4Z3ftqGja8q-cmy6Yf5vYqMfTXjjQGWd0Tz6oZ4XS3ISZvMGiLZQ0is6mYByrX9bDmK09OHjK5swEZqrTSU1NDsSTig0wlG28lOG14waZLE7JPdW8dJqhXOJ8wC8LMXu1QCsQP3Xj2TN5eP2fyhbphGw_8rtEpvJPyE4eygBYrPzXiTsYVwK5E4J5wIcnFKou1A0wXLU3dn5d_kY' }}
              alt="A highly detailed, professional 3D illustration of a vibrant, healthy Indian meal bowl."
            />
          </View>
        </View>

        {/* Text & Action Area */}
        <View className="w-full shrink-0 bg-surface rounded-t-[32px] px-container-margin pt-xl pb-lg flex flex-col shadow-[0px_-10px_30px_rgba(15,23,42,0.03)] z-20">
          {/* Indicators */}
          <View className="flex flex-row items-center justify-center gap-xs mb-lg">
            <View className="w-8 h-1.5 bg-primary rounded-full" />
            <View className="w-2 h-1.5 bg-surface-variant rounded-full transition-all duration-300" />
            <View className="w-2 h-1.5 bg-surface-variant rounded-full transition-all duration-300" />
          </View>

          {/* Typography */}
          <View className="text-center mb-xl">
            <Text className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-sm tracking-tight text-center">
              Track your meals with 300+ Indian foods
            </Text>
            <Text className="font-body-lg text-body-lg text-on-surface-variant px-sm text-center">
              Log your daily nutrition accurately with our extensive local database and smart portion estimates.
            </Text>
          </View>

          {/* Actions */}
          <View className="w-full flex flex-col gap-md mt-auto pb-safe">
            <TouchableOpacity onPress={() => router.push('/sign-up')} className="w-full h-[56px] bg-primary-container text-on-primary-container font-title-lg text-title-lg rounded-xl shadow-[0px_8px_24px_rgba(16,185,129,0.2)] active:scale-[0.98] transition-all flex flex-row items-center justify-center gap-xs">
              <Text className="text-on-primary-container font-title-lg text-title-lg">
                Get Started
              </Text>
              <MaterialIcons name="arrow-forward" size={20} color="#00422b" />
            </TouchableOpacity>
            
            <View className="text-center flex flex-row justify-center items-center">
              <Text className="font-body-md text-body-md text-on-surface-variant">
                Already have an account?
              </Text>
              <TouchableOpacity onPress={() => router.push('/sign-in')} className="font-title-lg text-title-lg text-primary ml-1 hover:opacity-80 active:scale-95 transition-all">
                <Text className="font-title-lg text-title-lg text-primary">
                  Sign In
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
