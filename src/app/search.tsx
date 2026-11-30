import { router, Stack } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Muted, Screen, Title } from '@/components/ui';
import { TappableSentence } from '@/components/TappableSentence';
import { posLabel, type Word } from '@/data/words';
import { LEVEL_COLORS } from '@/theme';
import { useApp } from '@/store/AppStore';

// Türkçe/İngilizce aksan ve büyük-küçük harf duyarsız normalize
function norm(s: string) {
  return (s || '')
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .trim();
}

export default function SearchScreen() {
  const { colors, allWords } = useApp();
  const [q, setQ] = useState('');

  const results = useMemo(() => {
    const t = norm(q);
    if (t.length < 2) return [] as Word[];
    const starts: Word[] = [];
    const contains: Word[] = [];
    for (const w of allWords) {
      const inW = norm(w.w);
      const inTr = norm(w.tr);
      const inS = norm(w.s);
      if (inW.startsWith(t) || inTr.startsWith(t)) starts.push(w);
      else if (inW.includes(t) || inTr.includes(t) || inS.includes(t)) contains.push(w);
      if (starts.length + contains.length >= 80) break;
    }
    return [...starts, ...contains].slice(0, 60);
  }, [q, allWords]);

  return (
    <Screen>
      <Stack.Screen options={{ headerShown: false }} />
      <Title sub="İngilizce ya da Türkçe kelime ara.">Arama</Title>

      <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: 14, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 14, marginBottom: 16 }}>
        <Ionicons name="search" size={20} color={colors.sub} />
        <TextInput
          value={q}
          onChangeText={setQ}
          autoFocus
          placeholder="örn. apple, ev, run..."
          placeholderTextColor={colors.sub}
          style={{ flex: 1, color: colors.text, fontSize: 16, paddingVertical: 14, paddingHorizontal: 10, outlineStyle: 'none' } as any}
        />
        {q ? (
          <Pressable onPress={() => setQ('')} hitSlop={10}>
            <Ionicons name="close-circle" size={20} color={colors.sub} />
          </Pressable>
        ) : null}
      </View>

      {q.trim().length < 2 ? (
        <Muted style={{ textAlign: 'center', marginTop: 40 }}>Aramak için en az 2 harf yaz.</Muted>
      ) : results.length === 0 ? (
        <Muted style={{ textAlign: 'center', marginTop: 40 }}>"{q}" için sonuç yok.</Muted>
      ) : (
        <>
          <Muted style={{ marginBottom: 8 }}>{results.length} sonuç</Muted>
          <View style={{ gap: 10 }}>
            {results.map((w) => (
              <Card key={w.id}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: colors.text, fontWeight: '800', fontSize: 18 }}>{w.w}</Text>
                    <Text style={{ color: colors.sub, fontSize: 13, marginTop: 1 }}>{posLabel(w.p)}</Text>
                  </View>
                  <View style={{ backgroundColor: (LEVEL_COLORS[w.l] || colors.primary) + '22', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 }}>
                    <Text style={{ color: LEVEL_COLORS[w.l] || colors.primary, fontWeight: '800', fontSize: 12 }}>{w.l}</Text>
                  </View>
                </View>
                <Text style={{ color: colors.text, fontSize: 15, marginTop: 6, fontWeight: '600' }}>{w.tr}</Text>
                {w.ex ? (
                  <View style={{ marginTop: 8 }}>
                    <TappableSentence en={w.ex} tr={w.exTr} />
                  </View>
                ) : null}
              </Card>
            ))}
          </View>
        </>
      )}

      <Pressable onPress={() => router.back()} style={{ alignSelf: 'center', marginTop: 24, padding: 10 }}>
        <Text style={{ color: colors.sub, fontWeight: '700' }}>← Geri</Text>
      </Pressable>
    </Screen>
  );
}
