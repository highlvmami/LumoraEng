import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import { buildQueue, StudySession } from '@/components/StudySession';
import { Chip, Screen } from '@/components/ui';
import { Level, LEVELS, WORDS } from '@/data/words';
import { useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';

export default function CardsScreen() {
  const { levels, setLevels, cards, colors } = useApp();
  const pool = useMemo(() => WORDS.filter((w) => levels.includes(w.l)), [levels]);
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
      <Text style={{ color: colors.sub, fontSize: 15, marginTop: 4 }}>Seviye aralığını seç, kartları kaydır.</Text>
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
