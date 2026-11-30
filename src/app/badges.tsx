import { router, Stack } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { Card, ProgressBar, Screen } from '@/components/ui';
import { BADGES, BadgeInput } from '@/lib/badges';
import { bestStreak } from '@/lib/streak';
import { useApp } from '@/store/AppStore';

export default function BadgesScreen() {
  const app = useApp();
  const { colors } = app;
  const input: BadgeInput = {
    cards: app.cards,
    tests: app.tests,
    bestStreak: bestStreak(app),
    totalXp: app.totalXp,
    activeDays: Object.keys(app.activity).length,
  };
  const earned = BADGES.filter((b) => b.earned(input)).length;

  return (
    <Screen style={{ paddingTop: 8 }}>
      <Stack.Screen options={{ title: 'Rozetler' }} />
      <Text style={{ color: colors.sub, marginBottom: 14 }}>
        {earned} / {BADGES.length} rozet kazanıldı
      </Text>
      <View style={{ gap: 10 }}>
        {BADGES.map((b) => {
          const got = b.earned(input);
          const prog = b.progress(input);
          return (
            <Card key={b.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, opacity: got ? 1 : 0.75 }}>
              <View
                style={{
                  width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
                  backgroundColor: got ? colors.primarySoft : colors.cardAlt,
                }}
              >
                <Text style={{ fontSize: 26, opacity: got ? 1 : 0.4 }}>{b.emoji}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={{ fontWeight: '800', color: colors.text, fontSize: 16 }}>{b.title}</Text>
                  {got ? <Text style={{ color: colors.good }}>✓</Text> : null}
                </View>
                <Text style={{ color: colors.sub, fontSize: 13, marginTop: 2, marginBottom: got ? 0 : 8 }}>{b.desc}</Text>
                {!got ? <ProgressBar value={prog} height={6} /> : null}
              </View>
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}
