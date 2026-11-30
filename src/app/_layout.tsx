import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import { CloudProvider } from '@/lib/cloud/CloudProvider';
import { setupPwa } from '@/lib/pwaSetup';
import { AppProvider, useApp } from '@/store/AppStore';

function Root() {
  const { isDark, colors, ready } = useApp();
  const base = isDark ? DarkTheme : DefaultTheme;

  useEffect(() => {
    if (Platform.OS === 'web') setupPwa();
  }, []);
  if (!ready)
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  return (
    <ThemeProvider
      value={{ ...base, colors: { ...base.colors, background: colors.bg, card: colors.card, text: colors.text, border: colors.border, primary: colors.primary } }}
    >
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShadowVisible: false, headerStyle: { backgroundColor: colors.bg }, headerTintColor: colors.text, headerBackTitle: 'Geri' }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="search" options={{ headerShown: false }} />
        <Stack.Screen name="typing" options={{ headerShown: false }} />
        <Stack.Screen name="topics" options={{ title: 'Dersler' }} />
        <Stack.Screen name="lesson/[topic]" options={{ title: '' }} />
        <Stack.Screen name="grammar/[id]" options={{ title: 'Konu Anlatımı' }} />
        <Stack.Screen name="study" options={{ title: 'Çalış' }} />
        <Stack.Screen name="test/[topic]" options={{ title: 'Konu testi' }} />
        <Stack.Screen name="placement" options={{ title: 'Seviye testi' }} />
        <Stack.Screen name="badges" options={{ title: 'Rozetler' }} />
        <Stack.Screen name="stats" options={{ title: 'İstatistikler' }} />
        <Stack.Screen name="words" options={{ title: 'Kelimelerim' }} />
        <Stack.Screen name="backup" options={{ title: 'Yedekle ve geri yükle' }} />
        <Stack.Screen name="cloud" options={{ title: 'Hesap ve senkron' }} />
      </Stack>
    </ThemeProvider>
  );
}

export default function Layout() {
  return (
    <AppProvider>
      <CloudProvider>
        <Root />
      </CloudProvider>
    </AppProvider>
  );
}
