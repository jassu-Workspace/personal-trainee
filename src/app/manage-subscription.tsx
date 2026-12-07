import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useStore } from '../store';

export default function ManageSubscription() {
  const subscriptionHistory = useStore((state) => state.subscriptionHistory || []);

  return (
    <SafeAreaView className="flex-1 bg-background">
      {/* TopAppBar */}
      <View className="absolute top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm flex-row items-center justify-between px-container-margin h-16">
        <View className="flex-row items-center gap-4">
          <TouchableOpacity className="active:scale-95 duration-200 text-on-surface-variant">
            <MaterialIcons name="arrow-back" size={24} className="text-on-surface-variant" />
          </TouchableOpacity>
          <Text className="font-title-lg text-title-lg-mobile md:text-title-lg text-primary tracking-tight">Physiq-AI</Text>
        </View>
        <TouchableOpacity className="active:scale-95 duration-200 text-on-surface-variant">
          <MaterialIcons name="settings" size={24} className="text-on-surface-variant" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingTop: 80, paddingBottom: 100 }} className="bg-background text-on-background font-body-md min-h-screen">
        <View className="px-container-margin max-w-2xl mx-auto space-y-lg">
          {/* Subscription Status Hero */}
          <View className="relative overflow-hidden rounded-xl bg-primary text-on-primary p-6 shadow-sm">
            {/* Subtle abstract background element */}
            <View className="absolute -right-8 -top-8 w-32 h-32 bg-primary-fixed-dim/20 rounded-full blur-3xl"></View>
            <View className="relative z-10 flex flex-col gap-sm">
              <View className="flex-row justify-between items-start">
                <View>
                  <Text className="font-label-md text-label-md opacity-90 uppercase tracking-wider text-on-primary">Current Plan</Text>
                  <Text className="font-headline-lg-mobile text-headline-lg-mobile font-extrabold text-on-primary mt-1">Pro Tier</Text>
                </View>
                <View className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full">
                  <Text className="text-on-primary-container text-label-md font-label-md">ACTIVE</Text>
                </View>
              </View>
              <View className="mt-4 flex-row items-center gap-2">
                <MaterialIcons name="event-repeat" size={16} className="text-on-primary" />
                <Text className="font-body-md text-on-primary">
                  Next renewal: <Text className="font-bold">July 26, 2026</Text>
                </Text>
              </View>
              <View className="mt-6 flex-row flex-wrap gap-sm">
                <TouchableOpacity className="flex-1 min-w-[140px] bg-on-primary text-primary font-label-md py-3 rounded-lg hover:opacity-90 active:scale-95 transition-all items-center justify-center mr-2">
                  <Text className="text-primary font-label-md">Update Payment</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 min-w-[140px] border border-on-primary text-on-primary font-label-md py-3 rounded-lg hover:bg-on-primary/10 active:scale-95 transition-all items-center justify-center ml-2">
                  <Text className="text-on-primary font-label-md">Change Plan</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Subscription Management Grid */}
          <View className="flex-col md:flex-row gap-md mt-6">
            <View className="glass-card bg-white/80 rounded-xl p-md flex-row items-center gap-md flex-1 mb-4 md:mb-0">
              <View className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <MaterialIcons name="credit-card" size={24} className="text-on-secondary-container" />
              </View>
              <View>
                <Text className="font-body-md text-on-surface-variant">Default Method</Text>
                <Text className="font-title-lg text-sm font-bold text-on-background mt-1">Visa •••• 4242</Text>
              </View>
            </View>
            <View className="glass-card bg-white/80 rounded-xl p-md flex-row items-center gap-md flex-1 md:mt-0">
              <View className="w-12 h-12 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary">
                <MaterialIcons name="workspace-premium" size={24} className="text-tertiary" />
              </View>
              <View>
                <Text className="font-body-md text-on-surface-variant">Pro Benefits</Text>
                <Text className="font-title-lg text-sm font-bold text-primary mt-1">Full Access</Text>
              </View>
            </View>
          </View>

          {/* Payment History */}
          <View className="space-y-sm mt-6">
            <Text className="font-title-lg text-title-lg px-base text-on-background mb-2">Payment History</Text>
            <View className="bg-white rounded-xl shadow-[0px_4px_20px_rgba(15,23,42,0.05)] overflow-hidden">
              {subscriptionHistory.length === 0 ? (
                <View className="p-md items-center justify-center">
                  <Text className="font-body-md text-on-surface-variant">No payment history available.</Text>
                </View>
              ) : (
                subscriptionHistory.map((record, idx) => (
                  <TouchableOpacity key={idx} className="p-md flex-row justify-between items-center hover:bg-surface-container-low transition-colors border-b border-outline-variant/20">
                    <View className="flex-row gap-md items-center">
                      <View className="p-xs bg-surface-container rounded-lg mr-3">
                        <MaterialIcons name="receipt-long" size={24} className="text-secondary" />
                      </View>
                      <View>
                        <Text className="font-body-lg font-bold text-on-background">{record.date}</Text>
                        <Text className="font-body-md text-on-surface-variant text-xs mt-1">{record.description}</Text>
                      </View>
                    </View>
                    <View className="items-end">
                      <Text className="font-body-lg font-bold text-on-background">{record.amount}</Text>
                      <View className="flex-row items-center gap-1 mt-1 justify-end">
                        <Text className="text-primary text-label-md font-label-md">Receipt</Text>
                        <MaterialIcons name="open-in-new" size={12} className="text-primary" />
                      </View>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </View>
          </View>

          {/* Danger Zone */}
          <View className="pt-xl pb-lg mt-6">
            <View className="border border-error/20 bg-error-container/10 rounded-xl p-md items-center">
              <Text className="font-body-md text-on-surface-variant mb-md text-center">
                Thinking of leaving? You'll lose access to personalized meal plans and elite workout routines at the end of your billing cycle.
              </Text>
              <TouchableOpacity className="w-full border border-error py-3 rounded-lg hover:bg-error/5 active:scale-95 transition-all items-center mt-4">
                <Text className="text-error font-label-md">Cancel Subscription</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* BottomNavBar */}
      <View className="absolute bottom-0 left-0 w-full h-20 flex-row justify-around items-center px-4 pb-safe bg-surface shadow-[0px_-4px_20px_rgba(15,23,42,0.05)] border-t border-outline-variant/20 z-50">
        <TouchableOpacity className="flex flex-col items-center justify-center text-secondary px-5 py-1 hover:bg-surface-container-high transition-colors active:scale-90 duration-150">
          <MaterialIcons name="calendar-today" size={24} className="text-secondary" />
          <Text className="font-label-md text-label-md text-secondary mt-1">Today</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex flex-col items-center justify-center text-secondary px-5 py-1 hover:bg-surface-container-high transition-colors active:scale-90 duration-150">
          <MaterialIcons name="fitness-center" size={24} className="text-secondary" />
          <Text className="font-label-md text-label-md text-secondary mt-1">Workouts</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex flex-col items-center justify-center text-secondary px-5 py-1 hover:bg-surface-container-high transition-colors active:scale-90 duration-150">
          <MaterialIcons name="restaurant" size={24} className="text-secondary" />
          <Text className="font-label-md text-label-md text-secondary mt-1">Nutrition</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-5 py-1 active:scale-90 duration-150">
          <MaterialIcons name="person" size={24} className="text-on-primary-container" />
          <Text className="font-label-md text-label-md text-on-primary-container mt-1">Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
