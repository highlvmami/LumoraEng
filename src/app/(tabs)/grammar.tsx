import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Screen, Title } from '@/components/ui';
import { GRAMMAR_LEVELS, grammarByLevel } from '@/data/grammar';
import { useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';

export default function GrammarScreen() {
  const { colors, grammarRead } = useApp();

  return (
    <Screen>
      <Title sub="Sıfırdan konu konu İngilizce dilbilgisi, A1'den B2'ye.">Konu Anlatımı</Title>
      {GRAMMAR_LEVELS.map((lvl) => {
        const lessons = grammarByLevel(lvl);
        if (!lessons.length) return (
          <View key={lvl} style={{ marginBottom: 18 }}>
            <LevelHeader lvl={lvl} done={0} total={0} colors={colors} />
            <Card><Text style={{ color: colors.sub }}>Bu seviye yakında eklenecek. 🚧</Text></Card>
          </View>
        );
        const done = lessons.filter((l) => grammarRead.includes(l.id)).length;
        return (
          <View key={lvl} style={{ marginBottom: 18 }}>
            <LevelHeader lvl={lvl} done={done} total={lessons.length} colors={colors} />
            <View style={{ gap: 10 }}>
              {lessons.map((l) => {
                const read = grammarRead.includes(l.id);
                return (
                  <Card key={l.id} onPress={() => router.push(`/grammar/${l.id}`)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: read ? colors.good + '22' : colors.cardAlt, alignItems: 'center', justifyContent: 'center' }}>
                      {read
                        ? <Ionicons name="checkmark" size={20} color={colors.good} />
                        : <Text style={{ fontWeight: '800', color: colors.sub, fontSize: 13 }}>{l.order}</Text>}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 15.5, fontWeight: '700', color: colors.text }}>{l.title}</Text>
                      <Text style={{ color: colors.sub, fontSize: 12.5, marginTop: 1 }}>{l.summary}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={colors.sub} />
                  </Card>
                );
              })}
            </View>
          </View>
        );
      })}
    </Screen>
  );
}

function LevelHeader({ lvl, done, total, colors }: { lvl: string; done: number; total: number; colors: any }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }}>
      <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: (LEVEL_COLORS as any)[lvl] }}>
        <Text style={{ color: '#fff', fontWeight: '800', fontSize: 13 }}>{lvl}</Text>
      </View>
      {total ? <Text style={{ color: colors.sub, fontSize: 13, fontWeight: '600' }}>{done}/{total} okundu</Text> : null}
    </View>
  );
}
