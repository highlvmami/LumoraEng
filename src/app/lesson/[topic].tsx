import { Ionicons } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { Button, Card, GradientCard, ProgressBar, Screen } from '@/components/ui';
import { topicById } from '@/data/topics';
import { lessonsOf, wordsByTopic } from '@/lib/lessons';
import { isLearned } from '@/lib/srs';
import { useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';

export default function LessonScreen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  const { cards, colors } = useApp();
  const t = topicById(topic);
  const words = wordsByTopic(t.id);
  const learned = words.filter((w) => isLearned(cards[w.id])).length;
  const lessons = lessonsOf(t.id);

  return (
    <Screen style={{ paddingTop: 8 }}>
      <Stack.Screen options={{ title: t.title }} />
      <GradientCard>
        <Text style={{ fontSize: 40 }}>{t.emoji}</Text>
        <Text style={{ color: '#fff', fontSize: 24, fontWeight: '800', marginTop: 6 }}>{t.title}</Text>
        <Text style={{ color: '#ffffffcc', marginTop: 4, marginBottom: 12 }}>
          {words.length} kelime · {learned} öğrenildi
        </Text>
        <ProgressBar value={words.length ? learned / words.length : 0} color="#fff" track="#ffffff40" />
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
          <Button label="Tümünü çalış" variant="soft" style={{ flex: 1 }} onPress={() => router.push({ pathname: '/study', params: { topic: t.id } })} />
          <Button
            label="Konu testi"
            style={{ flex: 1, backgroundColor: '#ffffff26' }}
            icon={<Ionicons name="help-circle" size={18} color="#fff" />}
            onPress={() => router.push(`/test/${t.id}`)}
          />
        </View>
      </GradientCard>

      <Text style={{ fontSize: 19, fontWeight: '800', color: colors.text, marginTop: 22, marginBottom: 10 }}>Dersler</Text>
      <View style={{ gap: 10 }}>
        {lessons.map((l, i) => {
          const done = l.words.filter((w) => isLearned(cards[w.id])).length;
          return (
            <Card
              key={`${l.level}-${l.part}`}
              onPress={() => router.push({ pathname: '/study', params: { topic: t.id, level: l.level, part: String(l.part) } })}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}
            >
              <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: LEVEL_COLORS[l.level], alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontWeight: '900' }}>{i + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '800', color: colors.text, fontSize: 15 }}>
                  Ders {i + 1} · {l.level}
                </Text>
                <Text numberOfLines={1} style={{ color: colors.sub, fontSize: 13, marginTop: 2 }}>
                  {l.words.map((w) => w.w).join(', ')}
                </Text>
              </View>
              {done === l.words.length ? (
                <Ionicons name="checkmark-circle" size={24} color={colors.good} />
              ) : (
                <Text style={{ color: colors.sub, fontWeight: '700', fontSize: 13 }}>
                  {done}/{l.words.length}
                </Text>
              )}
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}
