import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { Card, ProgressBar, Screen, Title } from '@/components/ui';
import { activeTopics, wordsByTopic } from '@/lib/lessons';
import { isLearned } from '@/lib/srs';
import { useApp } from '@/store/AppStore';

export default function LessonsScreen() {
  const { cards, colors, tests } = useApp();
  return (
    <Screen>
      <Title sub="Konu konu çalış, sonra kendini test et.">Dersler</Title>
      <View style={{ gap: 12 }}>
        {activeTopics().map((t) => {
          const ws = wordsByTopic(t.id);
          const learned = ws.filter((w) => isLearned(cards[w.id])).length;
          const best = Math.max(0, ...tests.filter((r) => r.topic === t.id).map((r) => Math.round((r.score / r.total) * 100)));
          return (
            <Card key={t.id} onPress={() => router.push(`/lesson/${t.id}`)} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: t.color + '22', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 26 }}>{t.emoji}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>{t.title}</Text>
                <Text style={{ color: colors.sub, fontSize: 13, marginTop: 2, marginBottom: 8 }}>
                  {learned}/{ws.length} kelime{best ? ` · En iyi test %${best}` : ''}
                </Text>
                <ProgressBar value={ws.length ? learned / ws.length : 0} color={t.color} height={6} />
              </View>
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}
