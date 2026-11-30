import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { DailyHeader } from '@/components/DailyHeader';
import { WordOfDay } from '@/components/WordOfDay';
import { buildQueue, StudySession } from '@/components/StudySession';
import { Card, Chip, Screen } from '@/components/ui';
import { Level, LEVELS } from '@/data/words';
import { useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';

export default function CardsScreen() {
  const { levels, setLevels, cards, colors, placement, allWords } = useApp();
  const pool = useMemo(() => allWords.filter((w) => levels.includes(w.l)), [levels, allWords]);
  const { dueCount, newCount } = buildQueue(pool, cards);

  const toggle = (l: Level) => {
    // Seviye aralığı: dokunulan seviye ile mevcut aralık birleşir, aradaki seviyeler de eklenir
    if (levels.includes(l)) {
      if (levels.length > 1) setLevels(levels.filter((x) => x !== l));
      return;
    }
    const idx = [...levels.map((x) => LEVELS.indexOf(x)), LEVELS.indexOf(l)];
    setLevels(LEVELS.slice(Math.min(...idx), Math.max(...idx) + 1));
  };

  return (
    <Screen>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text, letterSpacing: -0.5 }}>Kelime Kartları</Text>
      <View style={{ marginTop: 14, gap: 12 }}>
        <DailyHeader />
        <WordOfDay />
      </View>
      {!placement && Object.keys(cards).length === 0 ? (
        <Card onPress={() => router.push('/placement')} style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.primarySoft, borderColor: colors.primarySoft }}>
          <Text style={{ fontSize: 26 }}>🎯</Text>
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 15 }}>Seviyeni belirle</Text>
            <Text style={{ color: colors.sub, fontSize: 13, marginTop: 2 }}>3 dakikalık test, bildiğin kelimeleri atlamanı sağlar.</Text>
          </View>
        </Card>
      ) : null}
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
        {LEVELS.map((l) => (
          <Chip key={l} label={l} active={levels.includes(l)} color={LEVEL_COLORS[l]} onPress={() => toggle(l)} />
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 12, marginBottom: 16 }}>
        <Pill text={`${dueCount} tekrar bekliyor`} color={colors.again} bg={colors.againSoft} />
        <Pill text={`${newCount} yeni kelime`} color={colors.primary} bg={colors.primarySoft} />
      </View>
      <StudySession key={levels.join()} pool={pool} />
    </Screen>
  );
}

function Pill({ text, color, bg }: { text: string; color: string; bg: string }) {
  return (
    <View style={{ backgroundColor: bg, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
      <Text style={{ color, fontWeight: '700', fontSize: 13 }}>{text}</Text>
    </View>
  );
}
