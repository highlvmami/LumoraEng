import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Button, Card, ProgressBar, Screen } from '@/components/ui';
import { Level, LEVELS } from '@/data/words';
import { buildPlacement, levelDescription, PER_LEVEL, scoreToLevel } from '@/lib/placement';
import { useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';

export default function PlacementScreen() {
  const { colors, setPlacement } = useApp();
  const quiz = useMemo(() => buildPlacement(), []);
  const [i, setI] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<Level, number>>({ A1: 0, A2: 0, B1: 0, B2: 0 });
  const [done, setDone] = useState(false);

  const q = quiz[i];

  const pick = (opt: string) => {
    if (chosen) return;
    setChosen(opt);
    if (opt === q.correct) setScores((s) => ({ ...s, [q.word.l]: s[q.word.l] + 1 }));
  };

  const next = () => {
    if (i + 1 >= quiz.length) {
      setDone(true);
      return;
    }
    setI(i + 1);
    setChosen(null);
  };

  if (done) {
    const { level, known } = scoreToLevel(scores);
    return (
      <Screen style={{ paddingTop: 8 }}>
        <Card style={{ alignItems: 'center', paddingVertical: 28 }}>
          <Text style={{ fontSize: 48 }}>🎯</Text>
          <Text style={{ color: colors.sub, marginTop: 6 }}>Senin seviyen</Text>
          <View style={{ backgroundColor: LEVEL_COLORS[level], borderRadius: 14, paddingHorizontal: 20, paddingVertical: 8, marginVertical: 10 }}>
            <Text style={{ color: '#fff', fontWeight: '900', fontSize: 30 }}>{level}</Text>
          </View>
          <Text style={{ color: colors.text, textAlign: 'center', paddingHorizontal: 12 }}>{levelDescription[level]}</Text>
        </Card>
        <Card style={{ marginTop: 12, gap: 10 }}>
          {LEVELS.map((l) => (
            <View key={l} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: colors.text, fontWeight: '700' }}>{l}</Text>
              <Text style={{ color: scores[l] >= 3 ? colors.good : colors.sub, fontWeight: '700' }}>
                {scores[l]} / {PER_LEVEL} doğru
              </Text>
            </View>
          ))}
        </Card>
        <Text style={{ color: colors.sub, fontSize: 14, marginTop: 14, textAlign: 'center', paddingHorizontal: 8 }}>
          {known.length
            ? `${known.join(', ')} seviyesindeki kelimeleri öğrenilmiş sayıyorum. ${level} ile devam edeceksin.`
            : `A1'den başlıyoruz.`}
        </Text>
        <Button
          label="Çalışmaya başla"
          icon={<Ionicons name="play" size={18} color="#fff" />}
          style={{ marginTop: 18 }}
          onPress={() => {
            setPlacement({ level, scores, at: Date.now() }, known);
            router.replace('/');
          }}
        />
      </Screen>
    );
  }

  return (
    <Screen style={{ paddingTop: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <View style={{ flex: 1 }}>
          <ProgressBar value={(i + (chosen ? 1 : 0)) / quiz.length} />
        </View>
        <Text style={{ color: colors.sub, fontWeight: '700' }}>
          {i + 1}/{quiz.length}
        </Text>
      </View>
      <Card style={{ paddingVertical: 28, alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ color: colors.sub, fontWeight: '700', fontSize: 13 }}>Bu kelimenin anlamı ne?</Text>
        <Text style={{ color: colors.text, fontSize: 32, fontWeight: '800', marginTop: 10 }}>{q.word.w}</Text>
      </Card>
      <View style={{ gap: 10 }}>
        {q.options.map((o) => {
          const right = chosen && o === q.correct;
          const wrong = chosen === o && o !== q.correct;
          return (
            <Pressable
              key={o}
              onPress={() => pick(o)}
              style={{
                padding: 16, borderRadius: 16, borderWidth: 2,
                borderColor: right ? colors.good : wrong ? colors.again : colors.border,
                backgroundColor: right ? colors.goodSoft : wrong ? colors.againSoft : colors.card,
                flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
              }}
            >
              <Text style={{ color: colors.text, fontSize: 17, fontWeight: '700', flex: 1 }}>{o}</Text>
              {right ? <Ionicons name="checkmark-circle" size={22} color={colors.good} /> : null}
              {wrong ? <Ionicons name="close-circle" size={22} color={colors.again} /> : null}
            </Pressable>
          );
        })}
      </View>
      {chosen ? <Button label={i + 1 >= quiz.length ? 'Sonucu gör' : 'Devam'} onPress={next} style={{ marginTop: 18 }} /> : null}
      <Pressable onPress={() => router.back()} style={{ marginTop: 16, padding: 8 }}>
        <Text style={{ color: colors.sub, textAlign: 'center' }}>Şimdilik geç, kendim seçeceğim</Text>
      </Pressable>
    </Screen>
  );
}
