import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { posLabel } from '@/data/words';
import { wordOfDay } from '@/lib/dailyWord';
import { useApp } from '@/store/AppStore';
import { Card } from './ui';

// M7: Günün kelimesi kartı (uygulama içi)
export function WordOfDay() {
  const { colors, levels } = useApp();
  const w = wordOfDay(levels);
  const [open, setOpen] = useState(false);
  return (
    <Card onPress={() => setOpen((o) => !o)} style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ color: colors.sub, fontWeight: '800', fontSize: 12, letterSpacing: 0.5 }}>☀️ GÜNÜN KELİMESİ</Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.sub} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 10 }}>
        <Text style={{ color: colors.text, fontSize: 24, fontWeight: '800' }}>{w.w}</Text>
        <Text style={{ color: colors.primary, fontSize: 16, fontWeight: '700' }}>{w.tr}</Text>
      </View>
      {open ? (
        <View style={{ marginTop: 6 }}>
          <Text style={{ color: colors.sub, fontStyle: 'italic', marginBottom: 6 }}>{posLabel(w.p)}</Text>
          {w.ex ? (
            <View style={{ backgroundColor: colors.cardAlt, borderRadius: 12, padding: 12 }}>
              <Text style={{ color: colors.text, fontSize: 15 }}>{w.ex}</Text>
              <Text style={{ color: colors.sub, fontSize: 14, marginTop: 4 }}>{w.exTr}</Text>
            </View>
          ) : null}
          <Pressable onPress={() => router.push(`/lesson/${w.t}`)} style={{ marginTop: 8 }}>
            <Text style={{ color: colors.primary, fontWeight: '700' }}>Bu konuyu çalış →</Text>
          </Pressable>
        </View>
      ) : null}
    </Card>
  );
}
