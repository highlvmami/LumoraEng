import { Stack, router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button, Screen } from '@/components/ui';
import { TappableSentence } from '@/components/TappableSentence';
import { GrammarBlock, GrammarQuiz, grammarById, grammarByLevel } from '@/data/grammar';
import { useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';

export default function GrammarDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, markGrammarRead, toggleGrammarRead, grammarRead } = useApp();
  const lesson = grammarById(String(id));

  if (!lesson)
    return <Screen><Text style={{ color: colors.text }}>Ders bulunamadı.</Text></Screen>;

  const done = grammarRead.includes(lesson.id);
  const siblings = grammarByLevel(lesson.level);
  const idx = siblings.findIndex((l) => l.id === lesson.id);
  const next = siblings[idx + 1];

  return (
    <Screen>
      <Stack.Screen options={{ title: `${lesson.level} · Konu Anlatımı` }} />
      <NotebookPage colors={colors}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <View style={{ paddingHorizontal: 9, paddingVertical: 3, borderRadius: 999, backgroundColor: LEVEL_COLORS[lesson.level] }}>
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 12 }}>{lesson.level}</Text>
          </View>
          <Text style={{ color: colors.paperText + '99', fontSize: 13 }}>Konu {lesson.order}</Text>
        </View>
        <Text style={{ fontSize: 23, fontWeight: '800', color: colors.paperText, letterSpacing: -0.3, marginBottom: 16 }}>{lesson.title}</Text>

        <View style={{ gap: 14 }}>
          {lesson.blocks.map((b, i) => <Block key={i} b={b} colors={colors} />)}
        </View>

        {lesson.quiz ? <QuizCard quiz={lesson.quiz} colors={colors} /> : null}
      </NotebookPage>

      {/* Dersi tamamla / geri al */}
      {done ? (
        <View style={{ marginTop: 16, gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.goodSoft, borderRadius: 16, paddingVertical: 15 }}>
            <Ionicons name="checkmark-circle" size={20} color={colors.good} />
            <Text style={{ color: colors.good, fontWeight: '800', fontSize: 16 }}>Bu dersi tamamladın</Text>
          </View>
          <Pressable onPress={() => toggleGrammarRead(lesson.id)} style={{ alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 12 }}>
            <Ionicons name="refresh" size={16} color={colors.sub} />
            <Text style={{ color: colors.sub, fontWeight: '700', fontSize: 14 }}>Tamamlanmadı olarak işaretle</Text>
          </Pressable>
        </View>
      ) : (
        <Button
          label="Dersi tamamla"
          variant="good"
          style={{ marginTop: 16 }}
          icon={<Ionicons name="checkmark-done" size={18} color="#fff" />}
          onPress={() => markGrammarRead(lesson.id)}
        />
      )}

      {next ? (
        <Button label={`Sonraki: ${next.title}`} variant={done ? 'primary' : 'soft'} style={{ marginTop: 12 }}
          onPress={() => router.replace(`/grammar/${next.id}`)} />
      ) : (
        <Button label="Konu listesine dön" variant="soft" style={{ marginTop: 12 }} onPress={() => router.back()} />
      )}
    </Screen>
  );
}

// Çizgili defter sayfası
function NotebookPage({ children, colors }: { children: React.ReactNode; colors: any }) {
  return (
    <View style={{ backgroundColor: colors.paper, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: colors.paperLine }}>
      {/* satır çizgileri */}
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, paddingTop: 44 }} pointerEvents="none">
        {Array.from({ length: 60 }).map((_, i) => (
          <View key={i} style={{ height: 1, backgroundColor: colors.paperLine, marginTop: 27 }} />
        ))}
      </View>
      {/* kırmızı kenar çizgisi */}
      <View pointerEvents="none" style={{ position: 'absolute', top: 0, bottom: 0, left: 34, width: 2, backgroundColor: colors.paperMargin, opacity: 0.6 }} />
      <View style={{ paddingLeft: 48, paddingRight: 18, paddingVertical: 20 }}>{children}</View>
    </View>
  );
}

function Block({ b, colors }: { b: GrammarBlock; colors: any }) {
  if (b.type === 'heading')
    return <Text style={{ fontSize: 16, fontWeight: '800', color: colors.paperText, marginTop: 4 }}>{b.text}</Text>;
  if (b.type === 'p')
    return <Text style={{ fontSize: 15.5, lineHeight: 27, color: colors.paperText }}>{b.text}</Text>;
  if (b.type === 'structure')
    return (
      <View style={{ backgroundColor: colors.primary + '14', borderRadius: 12, padding: 14, borderLeftWidth: 4, borderLeftColor: colors.primary }}>
        <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 12, marginBottom: 4 }}>YAPI</Text>
        <Text style={{ color: colors.paperText, fontSize: 15, fontWeight: '700' }}>{b.text}</Text>
      </View>
    );
  if (b.type === 'note')
    return (
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Text style={{ fontSize: 15 }}>💡</Text>
        <Text style={{ color: colors.paperText + 'CC', fontSize: 14, lineHeight: 22, flex: 1 }}>{b.text}</Text>
      </View>
    );
  if (b.type === 'mistakes')
    return (
      <View style={{ backgroundColor: colors.again + '12', borderRadius: 12, padding: 14, borderLeftWidth: 4, borderLeftColor: colors.again }}>
        <Text style={{ color: colors.again, fontWeight: '800', fontSize: 12, marginBottom: 10 }}>⚠️ SIK YAPILAN HATALAR</Text>
        <View style={{ gap: 12 }}>
          {b.items.map((it, i) => (
            <View key={i} style={{ gap: 2 }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 6 }}>
                <Text style={{ fontSize: 13 }}>❌</Text>
                <Text style={{ color: colors.again, fontSize: 14.5, fontWeight: '600', textDecorationLine: 'line-through', flex: 1 }}>{it.wrong}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 6 }}>
                <Text style={{ fontSize: 13 }}>✅</Text>
                <Text style={{ color: colors.good, fontSize: 14.5, fontWeight: '700', flex: 1 }}>{it.right}</Text>
              </View>
              {it.note ? <Text style={{ color: colors.paperText + 'AA', fontSize: 12.5, marginLeft: 20 }}>{it.note}</Text> : null}
            </View>
          ))}
        </View>
      </View>
    );
  // examples — dokunulabilir
  return (
    <View style={{ gap: 14 }}>
      {b.items.map((it, i) => <TappableSentence key={i} en={it.en} tr={it.tr} paper />)}
    </View>
  );
}

function QuizCard({ quiz, colors }: { quiz: GrammarQuiz; colors: any }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  return (
    <View style={{ marginTop: 20, backgroundColor: colors.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border }}>
      <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 12, marginBottom: 6 }}>MİNİ TEST</Text>
      <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: 12 }}>{quiz.q}</Text>
      <View style={{ gap: 8 }}>
        {quiz.options.map((opt, i) => {
          const correct = i === quiz.answer;
          const show = answered && (correct || i === picked);
          const bg = show ? (correct ? colors.goodSoft : colors.againSoft) : colors.cardAlt;
          const fg = show ? (correct ? colors.good : colors.again) : colors.text;
          return (
            <Pressable key={i} disabled={answered} onPress={() => setPicked(i)}
              style={{ backgroundColor: bg, borderRadius: 10, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={{ color: fg, fontWeight: '700', fontSize: 15, flex: 1 }}>{opt}</Text>
              {show ? <Text>{correct ? '✅' : '❌'}</Text> : null}
            </Pressable>
          );
        })}
      </View>
      {answered ? (
        <Text style={{ marginTop: 10, color: picked === quiz.answer ? colors.good : colors.sub, fontSize: 14 }}>
          {picked === quiz.answer ? 'Doğru! 🎉' : 'Olmadı. '}{quiz.explain ?? ''}
        </Text>
      ) : null}
    </View>
  );
}
