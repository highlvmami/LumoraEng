import { Ionicons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { levelFromXp, rankName } from '@/lib/xp';
import { useApp } from '@/store/AppStore';

export const SIDEBAR_WIDTH = 248;

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const NAV: { path: string; label: string; icon: IconName }[] = [
  { path: '/', label: 'Ana Sayfa', icon: 'home' },
  { path: '/cards', label: 'Kartlar', icon: 'albums' },
  { path: '/grammar', label: 'Anlatım', icon: 'school' },
  { path: '/search', label: 'Arama', icon: 'search' },
  { path: '/progress', label: 'İlerleme', icon: 'stats-chart' },
  { path: '/settings', label: 'Ayarlar', icon: 'settings' },
];

function isActive(pathname: string, path: string) {
  if (path === '/') return pathname === '/' || pathname === '/index';
  return pathname === path || pathname.startsWith(path + '/');
}

export function Sidebar() {
  const { colors, profileName, totalXp, streak } = useApp();
  const pathname = usePathname();
  const lvl = levelFromXp(totalXp);
  const name = profileName?.trim() || 'Öğrenci';

  return (
    <View
      style={{
        width: SIDEBAR_WIDTH,
        backgroundColor: colors.card,
        borderRightWidth: 1,
        borderRightColor: colors.border,
        paddingTop: 28,
        paddingHorizontal: 16,
        paddingBottom: 20,
        gap: 8,
      }}
    >
      {/* Marka */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 8, marginBottom: 18 }}>
        <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontWeight: '900', fontSize: 18 }}>L</Text>
        </View>
        <Text style={{ color: colors.text, fontWeight: '900', fontSize: 18 }}>LumoraEng</Text>
      </View>

      {/* Profil */}
      <Pressable
        onPress={() => router.push('/settings')}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.cardAlt, borderRadius: 16, padding: 12, marginBottom: 14 }}
      >
        <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: colors.primary, fontWeight: '900', fontSize: 18 }}>{name.slice(0, 1).toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} style={{ color: colors.text, fontWeight: '800', fontSize: 15 }}>{name}</Text>
          <Text style={{ color: colors.sub, fontSize: 12, marginTop: 1 }}>Seviye {lvl.level} · {rankName(lvl.level)}</Text>
          <Text style={{ color: colors.primary, fontSize: 12, fontWeight: '700', marginTop: 1 }}>🔥 {streak} gün · {totalXp} XP</Text>
        </View>
      </Pressable>

      {/* Menü */}
      {NAV.map((item) => {
        const active = isActive(pathname, item.path);
        return (
          <Pressable
            key={item.path}
            onPress={() => router.push(item.path as any)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              paddingVertical: 11,
              paddingHorizontal: 12,
              borderRadius: 12,
              backgroundColor: active ? colors.primarySoft : 'transparent',
            }}
          >
            <Ionicons name={item.icon} size={21} color={active ? colors.primary : colors.sub} />
            <Text style={{ color: active ? colors.primary : colors.text, fontWeight: active ? '800' : '600', fontSize: 15 }}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
