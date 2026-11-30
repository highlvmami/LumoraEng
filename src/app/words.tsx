import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card, Chip, Muted, Screen } from '@/components/ui';
import { Level, LEVELS } from '@/data/words';
import { TOPICS } from '@/data/topics';
import { useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';

export default function WordsScreen() {
  const { custom, addWord, removeWord, colors } = useApp();
  const [w, setW] = useState('');
  const [tr, setTr] = useState('');
  const [ex, setEx] = useState('');
  const [exTr, setExTr] = useState('');
  const [level, setLevel] = useState<Level>('A1');
  const [topic, setTopic] = useState('other');

  const canSave = w.trim().length > 0 && tr.trim().length > 0;

  const save = () => {
    if (!canSave) return;
    addWord({
      w: w.trim(), tr: tr.trim(), s: '', p: '', l: level, t: topic,
      ex: ex.trim(), exTr: exTr.trim(),
    });
    setW(''); setTr(''); setEx(''); setExTr('');
  };

  const input = {
    backgroundColor: colors.cardAlt, color: colors.text, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 15,
    borderWidth: 1, borderColor: colors.border,
  };

  return (
    <Screen>
      <Card>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Yeni kelime ekle</Text>
        <Muted style={{ marginTop: 2, marginBottom: 14 }}>Eklediğin kelimeler kart destende çıkar.</Muted>

        <View style={{ gap: 10 }}>
          <TextInput style={input} placeholder="İngilizce kelime" placeholderTextColor={colors.sub}
            value={w} onChangeText={setW} autoCapitalize="none" />
          <TextInput style={input} placeholder="Türkçe anlamı" placeholderTextColor={colors.sub}
            value={tr} onChangeText={setTr} />
          <TextInput style={input} placeholder="Örnek cümle (opsiyonel)" placeholderTextColor={colors.sub}
            value={ex} onChangeText={setEx} />
          <TextInput style={input} placeholder="Cümlenin çevirisi (opsiyonel)" placeholderTextColor={colors.sub}
            value={exTr} onChangeText={setExTr} />
        </View>

        <Text style={{ fontWeight: '700', color: colors.text, marginTop: 16, marginBottom: 8 }}>Seviye</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {LEVELS.map((l) => (
            <Chip key={l} label={l} active={level === l} color={LEVEL_COLORS[l]} onPress={() => setLevel(l)} />
          ))}
        </View>

        <Text style={{ fontWeight: '700', color: colors.text, marginTop: 16, marginBottom: 8 }}>Konu</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingRight: 8 }}>
          {TOPICS.map((t) => (
            <Chip key={t.id} label={`${t.emoji} ${t.title}`} active={topic === t.id} color={t.color} onPress={() => setTopic(t.id)} />
          ))}
        </ScrollView>

        <Button label="Kelimeyi ekle" variant={canSave ? 'primary' : 'soft'} style={{ marginTop: 18 }} onPress={save} />
      </Card>

      <Text style={{ fontSize: 19, fontWeight: '800', color: colors.text, marginTop: 22, marginBottom: 10 }}>
        Kelimelerim ({custom.length})
      </Text>

      {custom.length === 0 ? (
        <Card><Muted>Henüz kelime eklemedin. Yukarıdan ilk kelimeni ekle. ✍️</Muted></Card>
      ) : (
        <View style={{ gap: 10 }}>
          {custom.slice().reverse().map((item) => {
            const t = TOPICS.find((x) => x.id === item.t);
            return (
              <Card key={item.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '800', color: colors.text, fontSize: 16 }}>
                    {item.w} <Text style={{ color: colors.sub, fontWeight: '600', fontSize: 14 }}>· {item.tr}</Text>
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
                    <Text style={{ color: LEVEL_COLORS[item.l], fontWeight: '700', fontSize: 12 }}>{item.l}</Text>
                    {t ? <Text style={{ color: colors.sub, fontSize: 12 }}>{t.emoji} {t.title}</Text> : null}
                  </View>
                  {item.ex ? <Text style={{ color: colors.sub, fontSize: 13, marginTop: 6, fontStyle: 'italic' }}>{item.ex}</Text> : null}
                </View>
                <Ionicons name="trash-outline" size={22} color={colors.again} onPress={() => removeWord(item.id)} />
              </Card>
            );
          })}
        </View>
      )}
    </Screen>
  );
}
