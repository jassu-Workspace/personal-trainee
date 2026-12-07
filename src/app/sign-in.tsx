import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { supabase } from '../lib/supabase';
import { useStore } from '../store';
export default function SignInScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const setUser = useStore((state) => state.setUser);

  const handleSignIn = async () => {
    if (!email || !password) {
      alert('Please enter email and password');
      return;
    }
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    
    if (error) {
      alert(error.message);
    } else {
      setUser(data.user);
      router.replace('/workouts');
    }
  };
  return (
    <SafeAreaView className="text-on-surface antialiased overflow-x-hidden min-h-screen flex flex-col bg-background">
      {/* TopAppBar */}
      <View className="absolute top-0 w-full z-50 bg-surface/80 glass-nav h-16 flex flex-row items-center justify-between px-container-margin shadow-sm" style={{ backgroundColor: 'rgba(247, 249, 251, 0.8)' }}>
        <View className="flex flex-row items-center gap-4">
          <TouchableOpacity className="active:scale-95 transition-transform hover:opacity-80" onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={24} color="#006c49" />
          </TouchableOpacity>
          <Text className="font-title-lg text-title-lg text-primary tracking-tight">Sign In</Text>
        </View>
        <Text className="font-display-lg text-headline-md text-primary tracking-tight">physiq-ai</Text>
      </View>

      {/* Main Content Canvas */}
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-grow pt-24 pb-12 px-container-margin flex flex-col max-w-md mx-auto w-full">
        {/* Hero Section */}
        <View className="flex flex-col items-center mb-xl">
          <View className="w-20 h-20 bg-primary-container rounded-xl flex items-center justify-center shadow-lg mb-md">
            <MaterialIcons name="fitness-center" size={48} color="white" />
          </View>
          <View className="text-center">
            <Text className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-xs text-center">Welcome Back</Text>
            <Text className="font-body-md text-body-md text-on-surface-variant text-center">Sign in to continue your progress.</Text>
          </View>
        </View>

        {/* Sign In Form */}
        <View className="space-y-lg">
          {/* Email Field */}
          <View className="space-y-base">
            <Text className="font-label-md text-label-md text-on-surface-variant ml-1">Email Address</Text>
            <View className="relative flex flex-row items-center group">
              <View className="absolute left-4 z-10">
                <MaterialIcons name="mail" size={24} color="#6c7a71" />
              </View>
              <TextInput 
                className="w-full h-14 pl-12 pr-4 bg-surface-container-low border-2 border-transparent rounded-xl font-body-md text-body-md transition-all outline-none focus:border-primary focus:bg-white text-on-surface" 
                placeholder="name@example.com" 
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>

          {/* Password Field */}
          <View className="space-y-base mt-4">
            <Text className="font-label-md text-label-md text-on-surface-variant ml-1">Password</Text>
            <View className="relative flex flex-row items-center group">
              <View className="absolute left-4 z-10">
                <MaterialIcons name="lock" size={24} color="#6c7a71" />
              </View>
              <TextInput 
                className="w-full h-14 pl-12 pr-12 bg-surface-container-low border-2 border-transparent rounded-xl font-body-md text-body-md transition-all outline-none focus:border-primary focus:bg-white text-on-surface" 
                placeholder="••••••••" 
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity className="absolute right-4 z-10" onPress={() => setShowPassword(!showPassword)}>
                <MaterialIcons name={showPassword ? "visibility" : "visibility-off"} size={24} color="#6c7a71" />
              </TouchableOpacity>
            </View>
            <View className="flex flex-row justify-end mt-2">
              <TouchableOpacity>
                <Text className="font-label-md text-label-md text-primary hover:underline py-base">Forgot Password?</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Primary CTA */}
          <TouchableOpacity 
            className="w-full h-14 bg-primary rounded-xl shadow-md active:scale-[0.98] transition-transform flex flex-row items-center justify-center gap-2 mt-md"
            onPress={handleSignIn}
            disabled={loading}
          >
            <Text className="text-white font-title-lg text-title-lg">
              {loading ? 'Signing In...' : 'Sign In'}
            </Text>
            <MaterialIcons name="login" size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View className="relative flex flex-row items-center my-xl">
          <View className="flex-grow border-t border-outline-variant h-[1px]" />
          <Text className="mx-4 font-label-md text-label-md text-on-surface-variant bg-surface px-2">or continue with</Text>
          <View className="flex-grow border-t border-outline-variant h-[1px]" />
        </View>

        {/* Social Logins */}
        <View className="flex flex-row gap-md">
          <TouchableOpacity className="flex-1 h-14 bg-white border border-outline-variant rounded-xl flex flex-row items-center justify-center gap-2 active:bg-surface-container-high transition-colors shadow-sm">
            <Image 
              className="w-6 h-6" 
              source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBO5RqS7y7ewKHF1d3wj7HNeiAyqqTzSryQO6gGpiQ50CG_AbnRfzI26Ein_hT7dmi_rVT_Y8QyILIPnED6vGPX9v38IJafAdruIfaSRPEayW8PJ4dYoYJy3YizUzxw5SJ3pCnz-E5GPDkX4rSsGRf7gsmvqq1_zSNifYZzfB22qdM0_0QmPJ5lGLKGKgT4CWDR_UYZmLLHbpgcGRz2VmbMH4b4IY9ZJAtXHLx-xfF3E_kgly3_jPJwZm4-Q0MvZiaMORqpNNpLA0M" }} 
            />
            <Text className="font-title-lg text-body-lg text-on-surface">Google</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 h-14 bg-black border border-transparent rounded-xl flex flex-row items-center justify-center gap-2 active:opacity-90 transition-opacity shadow-sm">
            <Image 
              className="w-6 h-6" 
              source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGpmbvTXdbAWBxfmrrwE1n7G-yWZNPMyVlZmUyMyLvTkouPTfjIdxP8TLFPYmHAU_oXKYw8aJpWPt54lgZKWaX1TjZGgSdQejLHSFYhIraA-cNIUTHF6BAE-5HrCOAtjzSYIm01pPVgVnTxMp4lGAYXGHDC7q4kKs1XAj63iE74BPlU5DT-HcMHiUMD-Z9be_w7r_ebds9ufm9REdzKIEDgpUImu-EW16NQ-jJo9aFm46uPmGOlDoICZh8AP2g2bUb_O4PF-4a-wY" }} 
              style={{ tintColor: 'white' }}
            />
            <Text className="font-title-lg text-body-lg text-white">Apple</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View className="mt-auto pt-lg text-center flex flex-row justify-center items-center">
          <Text className="font-body-md text-body-md text-on-surface-variant">
            Don't have an account? 
          </Text>
          <TouchableOpacity onPress={() => router.push('/sign-up')} className="ml-1">
            <Text className="text-primary font-bold hover:underline font-body-md text-body-md">Sign Up</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Spacing for focused inputs on mobile */}
        <View className="h-8"></View>
      </ScrollView>
    </SafeAreaView>
  );
}
