import '../../global.css';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useStore } from '../store';
import { LogLevel, OneSignal } from 'react-native-onesignal';

SplashScreen.preventAutoHideAsync();

// Initialize OneSignal Push Notifications
if (process.env.EXPO_PUBLIC_ONESIGNAL_APP_ID) {
  OneSignal.Debug.setLogLevel(LogLevel.Verbose);
  OneSignal.initialize(process.env.EXPO_PUBLIC_ONESIGNAL_APP_ID);
  OneSignal.Notifications.requestPermission(true);
}


export default function TabLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();
  const setUser = useStore((state) => state.setUser);
  const user = useStore((state) => state.user);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
      setInitialized(true);
      if (session?.user?.id) {
        OneSignal.login(session.user.id);
      }
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (session?.user?.id) {
        OneSignal.login(session.user.id);
      } else {
        OneSignal.logout();
      }
    });
  }, []);

  useEffect(() => {
    if (!initialized) return;

    const inAuthGroup = segments[0] === 'sign-in' || segments[0] === 'sign-up' || segments[0] === 'onboarding';

    if (!user && !inAuthGroup) {
      // Redirect unauthenticated users to onboarding
      router.replace('/onboarding');
    } else if (user && inAuthGroup) {
      // Redirect authenticated users to workouts
      router.replace('/workouts');
    }
  }, [user, initialized, segments]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
