import { Stack, router, useLocalSearchParams } from 'expo-router';
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Screen } from '@/components/ui';
import { GrammarBlock, grammarById, grammarByLevel } from '@/data/grammar';
import { useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';

export default function GrammarDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, markGrammarRead } = useApp();
  const lesson = grammarById(String(id));

  useEffect(() => {
    if (lesson) markGrammarRead(lesson.id);
  }, [lesson?.id]);

  if (!lesson)
    return (
      <Screen>
        <Text style={{ color: colors.text }}>Ders bulunamadı.</Text>
      </Screen>
    );

  const siblings = grammarByLevel(lesson.level);
  const idx = siblings.findIndex((l) => l.id === lesson.id);
  const next = siblings[idx + 1];

  return (
    <Screen>
      <Stack.Screen options={{ title: `${lesson.level} · Konu Anlatımı` }} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <View style={{ paddingHorizontal: 9, paddingVertical: 3, borderRadius: 999, backgroundColor: LEVEL_COLORS[lesson.level] }}>
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 12 }}>{lesson.level}</Text>
        </View>
        <Text style={{ color: colors.sub, fontSize: 13 }}>Konu {lesson.order}</Text>
      </View>
      <Text style={{ fontSize: 24, fontWeight: '800', color: colors.text, letterSpacing: -0.4, marginBottom: 16 }}>{lesson.title}</Text>

      <View style={{ gap: 12 }}>
        {lesson.blocks.map((b, i) => <Block key={i} b={b} colors={colors} />)}
      </View>

      {next ? (
        <Button label={`Sonraki: ${next.title}`} variant="primary" style={{ marginTop: 20 }}
          onPress={() => router.replace(`/grammar/${next.id}`)} />
      ) : (
        <Button label="Konu listesine dön" variant="soft" style={{ marginTop: 20 }} onPress={() => router.back()} />
      )}
    </Screen>
  );
}

function Block({ b, colors }: { b: GrammarBlock; colors: any }) {
  if (b.type === 'heading')
    return <Text style={{ fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 4 }}>{b.text}</Text>;
  if (b.type === 'p')
    return <Text style={{ fontSize: 15, lineHeight: 23, color: colors.text }}>{b.text}</Text>;
  if (b.type === 'structure')
    return (
      <View style={{ backgroundColor: colors.primarySoft, borderRadius: 12, padding: 14, borderLeftWidth: 4, borderLeftColor: colors.primary }}>
        <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 12, marginBottom: 4 }}>YAPI</Text>
        <Text style={{ color: colors.text, fontSize: 15, fontWeight: '600' }}>{b.text}</Text>
      </View>
    );
  if (b.type === 'note')
    return (
      <View style={{ backgroundColor: colors.cardAlt, borderRadius: 12, padding: 14, flexDirection: 'row', gap: 8 }}>
        <Text style={{ fontSize: 15 }}>💡</Text>
        <Text style={{ color: colors.sub, fontSize: 14, lineHeight: 21, flex: 1 }}>{b.text}</Text>
      </View>
    );
  // examples
  return (
    <Card style={{ gap: 10 }}>
      {b.items.map((it, i) => (
        <View key={i} style={{ gap: 2 }}>
          <Text style={{ color: colors.text, fontSize: 15.5, fontWeight: '700' }}>{it.en}</Text>
          <Text style={{ color: colors.sub, fontSize: 14 }}>{it.tr}</Text>
        </View>
      ))}
    </Card>
  );
}
