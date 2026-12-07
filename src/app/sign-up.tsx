import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Image, SafeAreaView, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';
import { supabase } from '../lib/supabase';

export default function SignUpScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!email || !password) {
      alert('Please enter email and password');
      return;
    }
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    setLoading(false);
    
    if (error) {
      alert(error.message);
    } else {
      alert('Success! Please check your email for the confirmation link.');
      router.push('/sign-in');
    }
  };

  return (
    <SafeAreaView className="min-h-screen flex flex-col items-center bg-surface">
      {/* TopAppBar */}
      <View className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-16 flex items-center justify-between px-container-margin flex-row">
        <View className="flex items-center gap-4 flex-row">
          <TouchableOpacity 
            accessibilityLabel="Go back" 
            className="active:scale-95 transition-transform text-primary"
            onPress={() => router.back()}
          >
            <MaterialIcons name="arrow-back" size={24} className="text-primary" color="#006c49" />
          </TouchableOpacity>
          <Text className="font-title-lg text-title-lg text-on-surface">Create Account</Text>
        </View>
        <View className="flex items-center flex-row">
          <Text className="font-display-lg text-headline-md text-primary tracking-tight">physiq-ai</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="w-full">
        {/* Main Content Canvas */}
        <View className="flex-1 w-full max-w-md pt-24 pb-12 px-container-margin flex flex-col items-center self-center">
          {/* Hero Section */}
          <View className="w-full mb-xl flex justify-center flex-row">
            <View className="relative w-48 h-48 rounded-xl overflow-hidden shadow-level-1">
              <Image 
                alt="3D illustration of a fitness app" 
                className="w-full h-full object-cover" 
                source={{ uri: 'https://lh3.googleusercontent.com/aida/AP1WRLsvOJExXABOl4I9H1p6GBaUMEM6l6qJadNUfrUSXeEt6ZBqkwICwiQc_yC5keCxzx9GM0bCMf49QsHQa02i23zq2AGneSv56f1RZ434eEsJ8WTt6CJMXILwfLesUecMer8ECmsEuZtd1Ooou7hUUM7NyY4c_w6p-K7YO0IJwYGlnipg7lF1b_85YNUj9yGp_hAvWxZCXzeKR57p17GXasf7z-XSJGZsgzgnnvBTrQdRo0UI_zk0J3PNAPk' }} 
              />
            </View>
          </View>

          {/* Welcome Text */}
          <View className="w-full text-center mb-lg">
            <Text className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-xs text-center">Join physiq-ai</Text>
            <Text className="font-body-lg text-body-lg text-on-surface-variant text-center">Start your intelligent fitness journey today.</Text>
          </View>

          {/* Signup Form */}
          <View className="w-full space-y-md">
            {/* Email */}
            <View className="flex flex-col gap-xs">
              <Text className="font-label-md text-label-md text-on-surface-variant px-1">Email Address</Text>
              <View className="h-[56px] rounded-lg bg-[#F1F5F9] border-2 border-transparent transition-all input-focus-ring flex items-center px-md flex-row">
                <MaterialIcons name="mail-outline" size={24} className="text-outline mr-xs" color="#6c7a71" />
                <TextInput 
                  className="bg-transparent border-none focus:ring-0 flex-1 text-body-lg font-body-lg placeholder:text-outline-variant"
                  placeholder="you@example.com"
                  placeholderTextColor="#bbcabf"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                />
              </View>
            </View>
            
            {/* Password */}
            <View className="flex flex-col gap-xs">
              <Text className="font-label-md text-label-md text-on-surface-variant px-1">Password</Text>
              <View className="h-[56px] rounded-lg bg-[#F1F5F9] border-2 border-transparent transition-all input-focus-ring flex items-center px-md flex-row">
                <MaterialIcons name="lock-outline" size={24} className="text-outline mr-xs" color="#6c7a71" />
                <TextInput 
                  className="bg-transparent border-none focus:ring-0 flex-1 text-body-lg font-body-lg placeholder:text-outline-variant"
                  placeholder="Min 8 characters"
                  placeholderTextColor="#bbcabf"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity className="text-outline hover:text-primary transition-colors" onPress={() => setShowPassword(!showPassword)}>
                  <MaterialIcons name={showPassword ? 'visibility-off' : 'visibility'} size={24} className="material-symbols-outlined" color="#6c7a71" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Primary CTA */}
            <TouchableOpacity 
              className="w-full h-[56px] bg-primary rounded-xl shadow-level-1 active:scale-95 transition-all hover:bg-primary-container/90 mt-md flex items-center justify-center"
              onPress={handleSignUp}
              disabled={loading}
            >
              <Text className="text-on-primary font-title-lg text-title-lg w-full text-center">
                {loading ? 'Creating...' : 'Create Account'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Social Logins */}
          <View className="w-full mt-xl">
            <View className="relative flex items-center mb-lg flex-row">
              <View className="flex-grow border-t border-outline-variant"></View>
              <Text className="flex-shrink mx-4 text-label-md font-label-md text-outline uppercase tracking-widest">Or continue with</Text>
              <View className="flex-grow border-t border-outline-variant"></View>
            </View>
            
            <View className="grid grid-cols-2 gap-md flex-row justify-between w-full">
              <TouchableOpacity className="h-[56px] flex-1 mr-2 border border-outline-variant rounded-xl flex items-center justify-center gap-xs hover:bg-surface-container-low transition-colors active:scale-95 flex-row">
                <Svg className="w-5 h-5" viewBox="0 0 24 24" width={20} height={20}>
                  <Path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></Path>
                  <Path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></Path>
                  <Path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></Path>
                  <Path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></Path>
                </Svg>
                <Text className="font-label-md text-label-md text-on-surface ml-xs">Google</Text>
              </TouchableOpacity>
              
              <TouchableOpacity className="h-[56px] flex-1 ml-2 border border-outline-variant rounded-xl flex items-center justify-center gap-xs hover:bg-surface-container-low transition-colors active:scale-95 flex-row">
                <Svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" width={20} height={20}>
                  <Path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.88-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4zM12.03 7.25c-.02-2.23 1.76-4.07 3.9-4.25.22 2.15-2.01 4.21-3.9 4.25z" fill="#191c1e"></Path>
                </Svg>
                <Text className="font-label-md text-label-md text-on-surface ml-xs">Apple</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer Links */}
          <View className="mt-xl text-center flex flex-row justify-center items-center">
            <Text className="font-body-md text-body-md text-on-surface-variant">
              Already have an account? 
            </Text>
            <TouchableOpacity onPress={() => router.push('/sign-in')}>
              <Text className="text-primary font-bold hover:underline ml-1">Sign In</Text>
            </TouchableOpacity>
          </View>

          {/* Legal Text */}
          <View className="mt-auto pt-xl pb-base text-center w-full flex flex-col items-center">
            <Text className="text-[10px] uppercase tracking-wider font-label-md text-outline leading-relaxed text-center max-w-[280px]">
              By signing up, you agree to our {'\n'}
              <Text className="underline decoration-outline-variant">Terms of Service</Text> &amp; <Text className="underline decoration-outline-variant">Privacy Policy</Text>.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
