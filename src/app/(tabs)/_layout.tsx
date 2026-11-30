import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import React from 'react';
import { useWide } from '@/lib/useWide';
import { useApp } from '@/store/AppStore';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
const icon = (name: IconName) => ({ color, size }: { color: unknown; size: number }) => <Ionicons name={name} size={size} color={color as string} />;

export default function TabsLayout() {
  const { colors } = useApp();
  const wide = useWide();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.sub,
        // Geniş ekranda alttaki menü gizlenir; sol taraftaki Sidebar kullanılır.
        tabBarStyle: wide
          ? { display: 'none' }
          : { backgroundColor: colors.card, borderTopColor: colors.border, maxWidth: 620, width: '100%', alignSelf: 'center' },
        tabBarItemStyle: { maxWidth: 160 },
        tabBarLabelStyle: { fontWeight: '700', fontSize: 11 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Ana Sayfa', tabBarIcon: icon('home') }} />
      <Tabs.Screen name="cards" options={{ title: 'Kartlar', tabBarIcon: icon('albums') }} />
      <Tabs.Screen name="grammar" options={{ title: 'Anlatım', tabBarIcon: icon('school') }} />
      <Tabs.Screen name="progress" options={{ title: 'İlerleme', tabBarIcon: icon('stats-chart') }} />
      <Tabs.Screen name="settings" options={{ title: 'Ayarlar', tabBarIcon: icon('settings') }} />
    </Tabs>
  );
}
