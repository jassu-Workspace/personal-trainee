import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Workouts() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="bg-background text-on-background pb-24 flex-1">
                {/* TopAppBar */}
                <View className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-on-surface/80 backdrop-blur-md shadow-sm">
                    <View className="flex flex-row items-center justify-between px-container-margin h-16 w-full">
                        <TouchableOpacity 
                            accessibilityLabel="Go back" 
                            className="text-on-surface-variant dark:text-outline-variant hover:opacity-80 transition-opacity active:scale-95 transition-transform"
                            onPress={() => router.back()}
                        >
                            <MaterialIcons name="arrow-back" size={24} className="text-on-surface-variant dark:text-outline-variant" />
                        </TouchableOpacity>
                        <Text className="font-display-lg text-headline-md text-primary dark:text-primary-fixed tracking-tight">physiq-ai</Text>
                        <View className="w-6"></View>
                    </View>
                </View>

                <ScrollView className="pt-20 px-container-margin space-y-xl">
                    {/* Header Section */}
                    <View className="mt-lg">
                        <Text className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Week 2 of 4</Text>
                        <Text className="font-body-lg text-body-lg text-on-surface-variant mt-base">Strength & Conditioning Phase</Text>
                        <View className="flex flex-row items-center space-x-sm mt-sm">
                            <View className="flex-1 h-2 bg-surface-container-high rounded-full overflow-hidden">
                                <View className="h-full bg-primary-container w-1/4 rounded-full"></View>
                            </View>
                            <Text className="font-label-md text-label-md text-on-surface-variant">1/4 Complete</Text>
                        </View>
                    </View>

                    {/* Prominent Today Card (Day 1) */}
                    <View>
                        <View className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(15,23,42,0.05)] overflow-hidden flex flex-col relative">
                            {/* Image Header */}
                            <View className="h-48 relative w-full">
                                <Image 
                                    className="object-cover w-full h-full" 
                                    source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrNHLLnSQ3rFc79aW2xBb6ticSUOxHwkF40yOm7wUE1XGcE-YZfpul2QbsGrFhdF9Lgoikr3fIUhAjjls6EDg_gRK2IgH-orlsGYXKEHflXbkfd_q2QmzSNRt5XEOZVOuU6tJDBLWaKXkRBDt4z2vj5vE8FQz1cNOuEdksIXZscgqPnUNfc9NhfLDkNS1QQJH3A6vJrZNXbaIo0iq8KgBjjBwoApuOZbJrNvvu1HgxRcnqQs_B9KRJgh13F6ZjPmWsZKTLyCzV6TI' }} 
                                    accessibilityLabel="A bright, high-quality photograph of a modern gym setting focusing on upper body equipment. A pair of professional dumbbells resting on a clean, modern bench. Soft, encouraging, natural light filtering in from large windows. Minimalist, high-tech fitness aesthetic with a color palette of crisp whites, slate greys, and energetic emerald green accents. Professional, clinical precision."
                                />
                                <View className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></View>
                                <View className="absolute bottom-md left-md right-md flex flex-row justify-between items-end">
                                    <View className="bg-primary-container/90 backdrop-blur-sm px-3 py-1 rounded-full">
                                        <Text className="text-on-primary-container font-label-md text-label-md">TODAY</Text>
                                    </View>
                                </View>
                            </View>
                            {/* Content */}
                            <View className="p-gutter">
                                <Text className="font-title-lg text-title-lg text-on-surface">Day 1: Upper Body</Text>
                                <View className="flex flex-row items-center space-x-gutter mt-sm">
                                    <View className="flex flex-row items-center space-x-xs">
                                        <MaterialIcons name="schedule" size={18} className="text-[18px] text-on-surface-variant" />
                                        <Text className="text-on-surface-variant font-body-md text-body-md">45 min</Text>
                                    </View>
                                    <View className="flex flex-row items-center space-x-xs">
                                        <MaterialIcons name="fitness-center" size={18} className="text-[18px] text-on-surface-variant" />
                                        <Text className="text-on-surface-variant font-body-md text-body-md">6 exercises</Text>
                                    </View>
                                </View>
                                <View className="mt-lg">
                                    <TouchableOpacity className="w-full bg-primary-container py-3 rounded-lg flex flex-row items-center justify-center space-x-xs shadow-[0px_10px_30px_rgba(16,185,129,0.2)] active:scale-95 transition-transform">
                                        <Text className="text-on-primary-container font-title-lg text-title-lg">Start Workout</Text>
                                        <MaterialIcons name="play-arrow" size={24} className="text-on-primary-container" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Upcoming Days List */}
                    <View className="space-y-sm">
                        <Text className="font-title-lg text-title-lg text-on-surface mb-md">Upcoming this week</Text>
                        
                        {/* Day 2: Core (Upcoming) */}
                        <View className="bg-surface-container-lowest rounded-lg p-md shadow-[0px_4px_20px_rgba(15,23,42,0.05)] flex flex-row items-center justify-between">
                            <View className="flex flex-row items-center space-x-md">
                                <View className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
                                    <MaterialIcons name="self-improvement" size={24} className="text-on-surface-variant" />
                                </View>
                                <View>
                                    <Text className="font-body-lg text-body-lg text-on-surface font-semibold">Day 2: Core</Text>
                                    <View className="flex flex-row items-center space-x-xs">
                                        <MaterialIcons name="schedule" size={16} className="text-[16px] text-on-surface-variant" />
                                        <Text className="text-on-surface-variant font-body-md text-body-md">20 min</Text>
                                    </View>
                                </View>
                            </View>
                            <View className="bg-surface-container px-3 py-1 rounded-full">
                                <Text className="text-on-surface-variant font-label-md text-label-md">UPCOMING</Text>
                            </View>
                        </View>
                        
                        {/* Day 3: Lower Body (Upcoming) */}
                        <View className="bg-surface-container-lowest rounded-lg p-md shadow-[0px_4px_20px_rgba(15,23,42,0.05)] flex flex-row items-center justify-between">
                            <View className="flex flex-row items-center space-x-md">
                                <View className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
                                    <MaterialIcons name="directions-run" size={24} className="text-on-surface-variant" />
                                </View>
                                <View>
                                    <Text className="font-body-lg text-body-lg text-on-surface font-semibold">Day 3: Lower Body</Text>
                                    <View className="flex flex-row items-center space-x-xs">
                                        <MaterialIcons name="schedule" size={16} className="text-[16px] text-on-surface-variant" />
                                        <Text className="text-on-surface-variant font-body-md text-body-md">50 min</Text>
                                    </View>
                                </View>
                            </View>
                            <View className="bg-surface-container px-3 py-1 rounded-full">
                                <Text className="text-on-surface-variant font-label-md text-label-md">UPCOMING</Text>
                            </View>
                        </View>
                        
                        {/* Day 4: Rest */}
                        <View className="bg-surface-variant rounded-lg p-md flex flex-row items-center justify-between border border-outline-variant/30 opacity-70">
                            <View className="flex flex-row items-center space-x-md">
                                <View className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                                    <MaterialIcons name="bed" size={24} className="text-on-surface-variant" />
                                </View>
                                <View>
                                    <Text className="font-body-lg text-body-lg text-on-surface font-semibold">Day 4: Active Recovery</Text>
                                    <Text className="text-on-surface-variant font-body-md text-body-md">Light stretching or walk</Text>
                                </View>
                            </View>
                            <View className="bg-surface-container-high px-3 py-1 rounded-full">
                                <Text className="text-on-surface-variant font-label-md text-label-md">REST</Text>
                            </View>
                        </View>
                    </View>
                    <View className="h-6"></View>
                </ScrollView>

                {/* BottomNavBar */}
                <View className="md:hidden fixed bottom-0 w-full z-50 rounded-t-xl bg-surface dark:bg-on-surface shadow-[0px_-4px_20px_rgba(15,23,42,0.05)]">
                    <View className="fixed bottom-0 left-0 w-full flex flex-row justify-around items-center py-sm px-gutter bg-surface dark:bg-on-surface">
                        <TouchableOpacity className="flex flex-col items-center justify-center hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors active:scale-90 transition-transform duration-200 p-2 rounded-lg">
                            <MaterialIcons name="home" size={24} className="text-on-surface-variant dark:text-outline-variant" />
                            <Text className="text-on-surface-variant dark:text-outline-variant font-label-md text-label-md mt-base">Home</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => router.push('/log')} className="flex flex-col items-center justify-center hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors active:scale-90 transition-transform duration-200 p-2 rounded-lg">
                            <MaterialIcons name="add-circle" size={24} className="text-on-surface-variant dark:text-outline-variant" />
                            <Text className="text-on-surface-variant dark:text-outline-variant font-label-md text-label-md mt-base">Log</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex flex-col items-center justify-center bg-primary-container/10 rounded-xl px-3 py-1 hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors active:scale-90 transition-transform duration-200">
                            <MaterialIcons name="fitness-center" size={24} className="text-primary dark:text-primary-fixed" />
                            <Text className="text-primary dark:text-primary-fixed font-bold font-label-md text-label-md mt-base">Workouts</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex flex-col items-center justify-center hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors active:scale-90 transition-transform duration-200 p-2 rounded-lg">
                            <MaterialIcons name="person" size={24} className="text-on-surface-variant dark:text-outline-variant" />
                            <Text className="text-on-surface-variant dark:text-outline-variant font-label-md text-label-md mt-base">Profile</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}
