import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { shuffle, Word } from '@/data/words';
import { CardState, isDue } from '@/lib/srs';
import { useApp } from '@/store/AppStore';
import { SwipeDeck } from './SwipeDeck';
import { Button, Card } from './ui';

export function buildQueue(pool: Word[], cards: Record<number, CardState>, limit = 20) {
  const now = Date.now();
  const due = pool.filter((w) => isDue(cards[w.id], now)).sort((a, b) => cards[a.id].due - cards[b.id].due);
  const fresh = shuffle(pool.filter((w) => !cards[w.id]));
  let q = [...due.slice(0, limit), ...fresh].slice(0, limit);
  // Hepsi öğrenildiyse: pekiştirme için rastgele kartlar
  if (q.length === 0) q = shuffle(pool).slice(0, limit);
  return { queue: q, dueCount: due.length, newCount: fresh.length };
}

export function StudySession({ pool, limit = 20 }: { pool: Word[]; limit?: number }) {
  const { cards, answer, colors } = useApp();
  const [round, setRound] = useState(0);
  const [result, setResult] = useState({ knew: 0, again: 0 });
  // Kuyruk tur başında bir kez kurulur; cevaplar kuyruğu değiştirmez
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const { queue } = useMemo(() => buildQueue(pool, cards, limit), [pool, round]);
  const done = result.knew + result.again >= queue.length && queue.length > 0;

  if (pool.length === 0)
    return (
      <Card>
        <Text style={{ color: colors.text }}>Bu seçimde kelime yok.</Text>
      </Card>
    );

  if (done)
    return (
      <Card style={{ alignItems: 'center', paddingVertical: 32 }}>
        <Text style={{ fontSize: 54 }}>🎉</Text>
        <Text style={{ fontSize: 24, fontWeight: '800', color: colors.text, marginTop: 8 }}>Tur tamamlandı!</Text>
        <View style={{ flexDirection: 'row', gap: 26, marginVertical: 22 }}>
          <Stat n={result.knew} label="Biliyorum" color={colors.good} />
          <Stat n={result.again} label="Tekrar" color={colors.again} />
        </View>
        <Text style={{ color: colors.sub, textAlign: 'center', marginBottom: 18, paddingHorizontal: 10 }}>
          "Tekrar" dediğin kelimeler 10 dakika sonra, bildiklerin ise aralıklı tekrar takvimine göre karşına çıkacak.
        </Text>
        <Button
          label="Yeni tur başlat"
          icon={<Ionicons name="play" size={18} color="#fff" />}
          onPress={() => {
            setResult({ knew: 0, again: 0 });
            setRound((r) => r + 1);
          }}
          style={{ alignSelf: 'stretch' }}
        />
      </Card>
    );

  return (
    <SwipeDeck
      key={round}
      words={queue}
      onAnswer={(w, knew) => {
        answer(w.id, knew);
        setResult((r) => (knew ? { ...r, knew: r.knew + 1 } : { ...r, again: r.again + 1 }));
      }}
    />
  );
}

function Stat({ n, label, color }: { n: number; label: string; color: string }) {
  const { colors } = useApp();
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: 34, fontWeight: '900', color }}>{n}</Text>
      <Text style={{ color: colors.sub, fontWeight: '600' }}>{label}</Text>
    </View>
  );
}
