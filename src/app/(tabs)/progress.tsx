import React from 'react';
import { Text, View } from 'react-native';
import { Card, GradientCard, ProgressBar, Screen, Title } from '@/components/ui';
import { LEVELS, WORDS } from '@/data/words';
import { isDue, isLearned } from '@/lib/srs';
import { dayKey, useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';

// Faz 2'de streak, günlük hedef ve detaylı istatistiklerle genişletilecek
export default function ProgressScreen() {
  const { cards, colors, activity } = useApp();
  const learned = WORDS.filter((w) => isLearned(cards[w.id])).length;
  const due = Object.values(cards).filter((c) => isDue(c)).length;
  const today = activity[dayKey()] ?? 0;

  return (
    <Screen>
      <Title sub="Ne kadar yol aldığına bak.">İlerleme</Title>
      <GradientCard>
        <Text style={{ color: '#ffffffcc', fontWeight: '700' }}>Öğrenilen kelime</Text>
        <Text style={{ color: '#fff', fontSize: 46, fontWeight: '900', marginVertical: 2 }}>
          {learned}
          <Text style={{ fontSize: 20, color: '#ffffffaa' }}> / {WORDS.length}</Text>
        </Text>
        <ProgressBar value={learned / WORDS.length} color="#fff" track="#ffffff40" height={10} />
      </GradientCard>
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
        <Card style={{ flex: 1 }}>
          <Text style={{ fontSize: 26, fontWeight: '900', color: colors.again }}>{due}</Text>
          <Text style={{ color: colors.sub, fontWeight: '600' }}>Tekrar bekleyen</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={{ fontSize: 26, fontWeight: '900', color: colors.good }}>{today}</Text>
          <Text style={{ color: colors.sub, fontWeight: '600' }}>Bugün çalışılan</Text>
        </Card>
      </View>
      <Text style={{ fontSize: 19, fontWeight: '800', color: colors.text, marginTop: 22, marginBottom: 10 }}>Seviyelere göre</Text>
      <Card style={{ gap: 16 }}>
        {LEVELS.map((l) => {
          const ws = WORDS.filter((w) => w.l === l);
          const n = ws.filter((w) => isLearned(cards[w.id])).length;
          const pct = Math.round((n / ws.length) * 100);
          return (
            <View key={l}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                <Text style={{ fontWeight: '800', color: colors.text }}>{l}</Text>
                <Text style={{ color: colors.sub, fontWeight: '600' }}>
                  {n}/{ws.length} · %{pct}
                </Text>
              </View>
              <ProgressBar value={n / ws.length} color={LEVEL_COLORS[l]} height={10} />
            </View>
          );
        })}
      </Card>
    </Screen>
  );
}
