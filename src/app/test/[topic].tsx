import { Ionicons } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Button, Card, ProgressBar, Screen } from '@/components/ui';
import { topicById } from '@/data/topics';
import { shuffle, Word, WORDS } from '@/data/words';
import { wordsByTopic } from '@/lib/lessons';
import { useApp } from '@/store/AppStore';
import { XP } from '@/lib/xp';

type Q = { word: Word; kind: 'en2tr' | 'tr2en' | 'fill'; prompt: string; hint?: string; options: string[]; correct: string };

const QUESTIONS = 10;

function blank(sentence: string, word: string) {
  const stem = word.split(/[ ,]/)[0].toLowerCase().replace(/e$/, '');
  if (stem.length < 2) return null;
  const parts = sentence.split(/(\s+)/);
  const i = parts.findIndex((p) => p.toLowerCase().replace(/[^a-z]/g, '').startsWith(stem));
  if (i < 0) return null;
  const tail = parts[i].match(/[^A-Za-z]+$/)?.[0] ?? '';
  parts[i] = '_____' + tail;
  return parts.join('');
}

function makeQuiz(topic: string): Q[] {
  const pool = wordsByTopic(topic);
  const picked = shuffle(pool).slice(0, QUESTIONS);
  return picked.map((word, i) => {
    const others = shuffle(pool.filter((w) => w.id !== word.id && w.tr !== word.tr));
    const extra = shuffle(WORDS.filter((w) => w.l === word.l && w.t !== topic));
    const distract = [...others, ...extra].slice(0, 3);
    const kinds: Q['kind'][] = ['en2tr', 'tr2en', 'fill'];
    let kind = kinds[i % 3];
    const blanked = word.ex ? blank(word.ex, word.w) : null;
    if (kind === 'fill' && !blanked) kind = 'en2tr';
    if (kind === 'en2tr')
      return { word, kind, prompt: word.w, hint: 'Türkçe anlamı hangisi?', options: shuffle([word.tr, ...distract.map((d) => d.tr)]), correct: word.tr };
    if (kind === 'tr2en')
      return { word, kind, prompt: word.tr, hint: 'İngilizcesi hangisi?', options: shuffle([word.w, ...distract.map((d) => d.w)]), correct: word.w };
    return { word, kind, prompt: blanked!, hint: `Boşluğa hangisi gelir? (${word.exTr})`, options: shuffle([word.w, ...distract.map((d) => d.w)]), correct: word.w };
  });
}

export default function TestScreen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  const t = topicById(topic);
  const { colors, addTest, answer, addXp } = useApp();
  const [seed, setSeed] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const quiz = useMemo(() => makeQuiz(t.id), [t.id, seed]);
  const [i, setI] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [wrong, setWrong] = useState<Q[]>([]);
  const [finished, setFinished] = useState(false);

  const q = quiz[i];
  const score = i + (chosen ? 1 : 0) - wrong.length;

  const pick = (opt: string) => {
    if (chosen) return;
    setChosen(opt);
    if (opt === q.correct) addXp(XP.testCorrect);
    else {
      setWrong((w) => [...w, q]);
      answer(q.word.id, false); // yanlış bilinen kelime tekrar kuyruğuna girer
    }
  };

  const next = () => {
    if (i + 1 >= quiz.length) {
      const total = quiz.length;
      addTest({ topic: t.id, score: total - wrong.length, total, at: Date.now() });
      setFinished(true);
      return;
    }
    setI(i + 1);
    setChosen(null);
  };

  if (quiz.length < 4)
    return (
      <Screen>
        <Text style={{ color: colors.text }}>Bu konuda test için yeterli kelime yok.</Text>
      </Screen>
    );

  if (finished) {
    const pct = Math.round(((quiz.length - wrong.length) / quiz.length) * 100);
    return (
      <Screen style={{ paddingTop: 8 }}>
        <Stack.Screen options={{ title: `${t.title} testi` }} />
        <Card style={{ alignItems: 'center', paddingVertical: 28 }}>
          <Text style={{ fontSize: 52 }}>{pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'}</Text>
          <Text style={{ fontSize: 44, fontWeight: '900', color: colors.primary, marginTop: 6 }}>%{pct}</Text>
          <Text style={{ color: colors.sub, fontSize: 16 }}>
            {quiz.length - wrong.length} / {quiz.length} doğru
          </Text>
        </Card>
        {wrong.length ? (
          <>
            <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 22, marginBottom: 10 }}>Tekrar edilecekler</Text>
            <Card style={{ padding: 0 }}>
              {wrong.map((w, k) => (
                <View key={w.word.id} style={{ padding: 14, borderTopWidth: k ? 1 : 0, borderColor: colors.border }}>
                  <Text style={{ fontWeight: '800', color: colors.text }}>{w.word.w}</Text>
                  <Text style={{ color: colors.primary }}>{w.word.tr}</Text>
                </View>
              ))}
            </Card>
          </>
        ) : null}
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
          <Button label="Konuya dön" variant="soft" style={{ flex: 1 }} onPress={() => router.back()} />
          <Button
            label="Yeniden dene"
            style={{ flex: 1 }}
            onPress={() => {
              setSeed((s) => s + 1);
              setI(0);
              setChosen(null);
              setWrong([]);
              setFinished(false);
            }}
          />
        </View>
      </Screen>
    );
  }

  return (
    <Screen style={{ paddingTop: 8 }}>
      <Stack.Screen options={{ title: `${t.title} testi` }} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <View style={{ flex: 1 }}>
          <ProgressBar value={(i + (chosen ? 1 : 0)) / quiz.length} />
        </View>
        <Text style={{ color: colors.sub, fontWeight: '700' }}>
          {i + 1}/{quiz.length}
        </Text>
      </View>
      <Card style={{ paddingVertical: 28, alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ color: colors.sub, fontWeight: '700', fontSize: 13, textAlign: 'center' }}>{q.hint}</Text>
        <Text
          style={{
            color: colors.text,
            fontSize: q.kind === 'fill' ? 21 : 32,
            fontWeight: '800',
            textAlign: 'center',
            marginTop: 10,
            lineHeight: q.kind === 'fill' ? 30 : 40,
          }}
        >
          {q.prompt}
        </Text>
      </Card>
      <View style={{ gap: 10 }}>
        {q.options.map((o) => {
          const isRight = chosen && o === q.correct;
          const isWrong = chosen === o && o !== q.correct;
          return (
            <Pressable
              key={o}
              onPress={() => pick(o)}
              style={{
                padding: 16,
                borderRadius: 16,
                borderWidth: 2,
                borderColor: isRight ? colors.good : isWrong ? colors.again : colors.border,
                backgroundColor: isRight ? colors.goodSoft : isWrong ? colors.againSoft : colors.card,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Text style={{ color: colors.text, fontSize: 17, fontWeight: '700', flex: 1 }}>{o}</Text>
              {isRight ? <Ionicons name="checkmark-circle" size={22} color={colors.good} /> : null}
              {isWrong ? <Ionicons name="close-circle" size={22} color={colors.again} /> : null}
            </Pressable>
          );
        })}
      </View>
      {chosen ? <Button label={i + 1 >= quiz.length ? 'Sonucu gör' : 'Devam'} onPress={next} style={{ marginTop: 18 }} /> : null}
      <Text style={{ color: colors.sub, textAlign: 'center', marginTop: 14 }}>Puan: {score}</Text>
    </Screen>
  );
}
