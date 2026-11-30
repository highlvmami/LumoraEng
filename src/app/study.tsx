import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import { StudySession } from '@/components/StudySession';
import { Card, Screen } from '@/components/ui';
import { topicById } from '@/data/topics';
import { lessonsOf, wordsByTopic } from '@/lib/lessons';
import { intervalLabel } from '@/lib/srs';
import { useApp } from '@/store/AppStore';

export default function StudyScreen() {
  const { topic, level, part } = useLocalSearchParams<{ topic: string; level?: string; part?: string }>();
  const { cards, colors } = useApp();
  const t = topicById(topic);
  const pool = useMemo(() => {
    if (level && part !== undefined) {
      return lessonsOf(t.id).find((l) => l.level === level && String(l.part) === part)?.words ?? [];
    }
    return wordsByTopic(t.id);
  }, [t.id, level, part]);
  const lessonMode = !!level;

  return (
    <Screen style={{ paddingTop: 8 }}>
      <Stack.Screen options={{ title: lessonMode ? `${t.title} · ${level}` : t.title }} />
      <StudySession pool={pool} limit={lessonMode ? pool.length : 20} />
      {lessonMode ? (
        <>
          <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 26, marginBottom: 10 }}>Bu dersteki kelimeler</Text>
          <Card style={{ padding: 0 }}>
            {pool.map((w, i) => (
              <View key={w.id} style={{ padding: 14, borderTopWidth: i ? 1 : 0, borderColor: colors.border }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontWeight: '800', color: colors.text, fontSize: 16 }}>{w.w}</Text>
                  <Text style={{ color: colors.sub, fontSize: 12 }}>{intervalLabel(cards[w.id])}</Text>
                </View>
                <Text style={{ color: colors.primary, marginTop: 2 }}>{w.tr}</Text>
                {w.ex ? <Text style={{ color: colors.sub, marginTop: 4, fontStyle: 'italic' }}>{w.ex}</Text> : null}
              </View>
            ))}
          </Card>
        </>
      ) : null}
    </Screen>
  );
}
