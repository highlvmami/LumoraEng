import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GoalRing } from '@/components/GoalRing';
import { WordOfDay } from '@/components/WordOfDay';
import { Card, GradientCard, Screen } from '@/components/ui';
import { GRAMMAR } from '@/data/grammar';
import { isDue } from '@/lib/srs';
import { useApp } from '@/store/AppStore';

export default function HomeScreen() {
  const { colors, todayCount, dailyGoal, streak, cards, grammarRead } = useApp();
  const due = Object.values(cards).filter((c) => isDue(c)).length;
  const hour = new Date().getHours();
  const greet = hour < 6 ? 'İyi geceler' : hour < 12 ? 'Günaydın' : hour < 18 ? 'İyi günler' : 'İyi akşamlar';
  const goalDone = todayCount >= dailyGoal;

  return (
    <Screen>
      <Text style={{ fontSize: 15, color: colors.sub, marginBottom: 2 }}>{greet} 👋</Text>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text, letterSpacing: -0.5, marginBottom: 16 }}>LumoraEng</Text>

      {/* Günlük hedef + devam et */}
      <GradientCard style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
        <GoalRing value={dailyGoal ? todayCount / dailyGoal : 0} size={74} stroke={9} color="#fff" track="#ffffff40">
          <Text style={{ color: '#fff', fontWeight: '900', fontSize: 19 }}>{Math.min(todayCount, dailyGoal)}</Text>
          <Text style={{ color: '#ffffffcc', fontSize: 11 }}>/{dailyGoal}</Text>
        </GoalRing>
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 17 }}>
            {goalDone ? 'Bugünlük tamam! 🎉' : 'Bugünkü hedefin'}
          </Text>
          <Text style={{ color: '#ffffffdd', fontSize: 13, marginTop: 2 }}>
            🔥 {streak} gün seri{due ? ` · ${due} tekrar bekliyor` : ''}
          </Text>
        </View>
      </GradientCard>

      <Card onPress={() => router.push('/cards')} style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.primary, borderColor: colors.primary }}>
        <Ionicons name="albums" size={24} color="#fff" />
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 16 }}>Çalışmaya başla</Text>
          <Text style={{ color: '#ffffffcc', fontSize: 13, marginTop: 1 }}>Kelime kartlarıyla tekrar yap</Text>
        </View>
        <Ionicons name="arrow-forward" size={20} color="#fff" />
      </Card>

      <View style={{ marginTop: 12 }}><WordOfDay /></View>

      <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 22, marginBottom: 10 }}>Keşfet</Text>
      <View style={{ gap: 12 }}>
        <Tile icon="school" color="#8B5CF6" title="Konu Anlatımı" sub={`Dilbilgisi · ${grammarRead.length}/${GRAMMAR.length} okundu`} onPress={() => router.push('/grammar')} colors={colors} />
        <Tile icon="library" color="#2E9BEA" title="Konulara göre çalış" sub="18 konu başlığı, ders + test" onPress={() => router.push('/topics')} colors={colors} />
        <Tile icon="stats-chart" color="#22B07D" title="İlerleme" sub="Seri, XP, rozetler, istatistik" onPress={() => router.push('/progress')} colors={colors} />
      </View>
    </Screen>
  );
}

function Tile({ icon, color, title, sub, onPress, colors }: { icon: any; color: string; title: string; sub: string; onPress: () => void; colors: any }) {
  return (
    <Card onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
      <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: color + '22', alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '800', color: colors.text }}>{title}</Text>
        <Text style={{ color: colors.sub, fontSize: 13, marginTop: 2 }}>{sub}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.sub} />
    </Card>
  );
}
