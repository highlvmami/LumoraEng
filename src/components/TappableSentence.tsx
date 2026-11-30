import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { lookup } from '@/lib/dict';
import { useApp } from '@/store/AppStore';

const RED = '#E23B3B';

// Örnek cümle: her İngilizce kelimeye dokununca altı kırmızı çizilir ve anlamı altta çıkar.
export function TappableSentence({ en, tr, paper = false }: { en: string; tr: string; paper?: boolean }) {
  const { colors } = useApp();
  const [active, setActive] = useState<Record<number, boolean>>({});
  const [found, setFound] = useState<{ word: string; tr: string }[]>([]);

  const tokens = en.split(/(\s+)/);
  const mainColor = paper ? colors.paperText : colors.text;
  const subColor = paper ? colors.paperText + 'AA' : colors.sub;

  const tap = (i: number, raw: string) => {
    const clean = raw.replace(/[^A-Za-z']/g, '');
    if (!clean) return;
    setActive((a) => ({ ...a, [i]: !a[i] }));
    const willShow = !active[i];
    if (willShow) {
      const m = lookup(clean);
      setFound((f) => (f.some((x) => x.word === clean.toLowerCase()) ? f : [...f, { word: clean.toLowerCase(), tr: m ?? '—' }]));
    }
  };

  return (
    <View>
      <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 26 }}>
        {tokens.map((tok, i) =>
          /^\s+$/.test(tok) ? (
            <Text key={i} style={{ color: mainColor }}>{tok}</Text>
          ) : (
            <Text
              key={i}
              onPress={() => tap(i, tok)}
              suppressHighlighting
              style={{
                color: active[i] ? RED : mainColor,
                textDecorationLine: active[i] ? 'underline' : 'none',
                textDecorationColor: RED,
              }}
            >
              {tok}
            </Text>
          ),
        )}
      </Text>
      <Text style={{ color: subColor, fontSize: 14, marginTop: 3 }}>{tr}</Text>
      {found.length ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
          {found.map((f) => (
            <View key={f.word} style={{ flexDirection: 'row', backgroundColor: RED + '18', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 }}>
              <Text style={{ color: RED, fontWeight: '700', fontSize: 12.5, textDecorationLine: 'underline', textDecorationColor: RED }}>{f.word}</Text>
              <Text style={{ color: paper ? colors.paperText : colors.text, fontSize: 12.5 }}>  {f.tr}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}
