import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useApp } from '@/store/AppStore';
import { GoalRing } from './GoalRing';
import { shadow } from './ui';

// Kartlar sayfasının üstündeki küçük özet: günlük hedef halkası + streak + dondurma hakkı
export function DailyHeader() {
  const { colors, todayCount, dailyGoal, streak, freezes } = useApp();
  const done = todayCount >= dailyGoal;
  return (
    <Pressable
      onPress={() => router.push('/progress')}
      style={{
        flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.card, borderRadius: 20, padding: 12,
        borderWidth: 1, borderColor: colors.border, ...shadow(colors.shadow),
      }}
    >
      <GoalRing value={todayCount / dailyGoal} size={52} stroke={7}>
        {done ? <Ionicons name="checkmark" size={22} color={colors.good} /> : <Text style={{ fontWeight: '800', color: colors.text, fontSize: 13 }}>{todayCount}</Text>}
      </GoalRing>
      <View style={{ flex: 1 }}>
        <Text style={{ color: colors.text, fontWeight: '800', fontSize: 15 }}>{done ? 'Günlük hedef tamam!' : 'Günlük hedef'}</Text>
        <Text style={{ color: colors.sub, fontSize: 13, marginTop: 2 }}>
          {Math.min(todayCount, dailyGoal)} / {dailyGoal} kart
        </Text>
      </View>
      <View style={{ alignItems: 'center', paddingHorizontal: 6 }}>
        <Text style={{ fontSize: 20 }}>🔥</Text>
        <Text style={{ color: colors.text, fontWeight: '900', fontSize: 15 }}>{streak}</Text>
      </View>
      <View style={{ alignItems: 'center', paddingHorizontal: 6 }}>
        <Text style={{ fontSize: 20 }}>🧊</Text>
        <Text style={{ color: colors.text, fontWeight: '900', fontSize: 15 }}>{freezes}</Text>
      </View>
    </Pressable>
  );
}
