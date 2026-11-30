import { router, Stack } from 'expo-router';
import React, { useMemo, useRef, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card, Chip, Muted, ProgressBar, Screen, Title } from '@/components/ui';
import { LEVELS, posLabel, shuffle, type Level, type Word } from '@/data/words';
import { LEVEL_COLORS } from '@/theme';
import { useApp } from '@/store/AppStore';

const SESSION_SIZE = 10;

function norm(s: string) {
  return (s || '')
    .toLocaleLowerCase('en')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// "run / ran" gibi birden çok karşılığı ayır; "to go" -> "go" kabul et
function accepted(w: Word): string[] {
  const raw = w.w.split(/[\/,;]| or /i).map((x) => norm(x)).filter(Boolean);
  const extra: string[] = [];
  for (const r of raw) {
    if (r.startsWith('to ')) extra.push(r.slice(3));
    if (r.startsWith('a ')) extra.push(r.slice(2));
    if (r.startsWith('an ')) extra.push(r.slice(3));
    if (r.startsWith('the ')) extra.push(r.slice(4));
  }
  return [...new Set([...raw, ...extra])].filter(Boolean);
}

export default function TypingScreen() {
  const { colors, allWords, placement, answer, addXp } = useApp();
  const [level, setLevel] = useState<Level | 'all'>(placement?.level ?? 'all');
  const [started, setStarted] = useState(false);
  const [queue, setQueue] = useState<Word[]>([]);
  const [idx, setIdx] = useState(0);
  const [value, setValue] = useState('');
  const [state, setState] = useState<'typing' | 'right' | 'wrong'>('typing');
  const [correct, setCorrect] = useState(0);
  const inputRef = useRef<any>(null);

  const pool = useMemo(
    () => allWords.filter((w) => (level === 'all' ? true : w.l === level) && w.tr?.trim()),
    [allWords, level],
  );

  const start = () => {
    const q = shuffle(pool).slice(0, SESSION_SIZE);
    setQueue(q);
    setIdx(0);
    setValue('');
    setState('typing');
    setCorrect(0);
    setStarted(true);
  };

  const current = queue[idx];

  const check = () => {
    if (!current || state !== 'typing') return;
    const ok = accepted(current).includes(norm(value));
    setState(ok ? 'right' : 'wrong');
    if (ok) setCorrect((c) => c + 1);
    answer(current.id, ok);
    if (ok) addXp(5);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      setStarted(false);
      return;
    }
    setIdx((i) => i + 1);
    setValue('');
    setState('typing');
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  // ---- Başlangıç ekranı ----
  if (!started) {
    const finished = queue.length > 0 && idx + 1 >= queue.length && state !== 'typing';
    return (
      <Screen>
        <Stack.Screen options={{ headerShown: false }} />
        <Title sub="Anlamını gördüğün kelimeyi İngilizce yaz.">Yazarak alıştırma</Title>

        {finished ? (
          <Card style={{ marginBottom: 16, alignItems: 'center', paddingVertical: 24 }}>
            <Text style={{ fontSize: 40 }}>{correct >= queue.length * 0.7 ? '🎉' : '💪'}</Text>
            <Text style={{ color: colors.text, fontWeight: '900', fontSize: 24, marginTop: 8 }}>
              {correct}/{queue.length} doğru
            </Text>
            <Muted style={{ marginTop: 4 }}>+{correct * 5} XP kazandın</Muted>
          </Card>
        ) : null}

        <Card style={{ marginBottom: 16 }}>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16, marginBottom: 10 }}>Seviye seç</Text>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            <Chip label="Hepsi" active={level === 'all'} onPress={() => setLevel('all')} />
            {LEVELS.map((l) => (
              <Chip key={l} label={l} active={level === l} onPress={() => setLevel(l)} color={LEVEL_COLORS[l]} />
            ))}
          </View>
          <Muted style={{ marginTop: 10 }}>{pool.length} kelimeden {Math.min(SESSION_SIZE, pool.length)} tanesiyle çalışırsın.</Muted>
        </Card>

        <Button label={finished ? 'Tekrar çöz' : 'Başla'} onPress={start} icon={<Ionicons name="create" size={18} color="#fff" />} />
        <Pressable onPress={() => router.back()} style={{ alignSelf: 'center', marginTop: 20, padding: 10 }}>
          <Text style={{ color: colors.sub, fontWeight: '700' }}>← Geri</Text>
        </Pressable>
      </Screen>
    );
  }

  // ---- Alıştırma ekranı ----
  if (!current) return null;
  const answers = accepted(current).join(' / ');
  return (
    <Screen>
      <View style={{ marginBottom: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
          <Muted>{idx + 1} / {queue.length}</Muted>
          <Muted>✓ {correct}</Muted>
        </View>
        <ProgressBar value={(idx + (state !== 'typing' ? 1 : 0)) / queue.length} height={8} />
      </View>

      <Card style={{ alignItems: 'center', paddingVertical: 28, marginBottom: 16 }}>
        <Muted>Bu kelimeyi İngilizce yaz</Muted>
        <Text style={{ color: colors.text, fontWeight: '900', fontSize: 26, marginTop: 8, textAlign: 'center' }}>{current.tr}</Text>
        <Text style={{ color: colors.sub, fontSize: 13, marginTop: 4 }}>{posLabel(current.p)} · {current.l}</Text>
      </Card>

      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={setValue}
        editable={state === 'typing'}
        autoFocus
        autoCapitalize="none"
        autoCorrect={false}
        onSubmitEditing={check}
        placeholder="İngilizcesini yaz..."
        placeholderTextColor={colors.sub}
        style={{
          backgroundColor: colors.card,
          color: state === 'right' ? colors.good : state === 'wrong' ? colors.again : colors.text,
          borderRadius: 14,
          borderWidth: 2,
          borderColor: state === 'right' ? colors.good : state === 'wrong' ? colors.again : colors.border,
          paddingHorizontal: 16,
          paddingVertical: 16,
          fontSize: 18,
          fontWeight: '700',
          textAlign: 'center',
          outlineStyle: 'none',
        } as any}
      />

      {state === 'typing' ? (
        <Button label="Kontrol et" onPress={check} style={{ marginTop: 14 }} />
      ) : (
        <>
          <View style={{ marginTop: 14, backgroundColor: (state === 'right' ? colors.good : colors.again) + '18', borderRadius: 14, padding: 14, alignItems: 'center' }}>
            <Text style={{ color: state === 'right' ? colors.good : colors.again, fontWeight: '800', fontSize: 16 }}>
              {state === 'right' ? 'Doğru! +5 XP 🎉' : 'Doğrusu:'}
            </Text>
            {state === 'wrong' ? <Text style={{ color: colors.text, fontWeight: '900', fontSize: 22, marginTop: 4 }}>{answers}</Text> : null}
          </View>
          <Button label={idx + 1 >= queue.length ? 'Bitir' : 'Sonraki'} onPress={next} style={{ marginTop: 14 }} />
        </>
      )}
    </Screen>
  );
}
