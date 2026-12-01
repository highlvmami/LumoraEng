import { router } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GoalRing } from '@/components/GoalRing';
import { Button, Card, GradientCard, ProgressBar, Screen, Title } from '@/components/ui';
import { LEVELS } from '@/data/words';
import { GRAMMAR, GRAMMAR_LEVELS, grammarByLevel } from '@/data/grammar';
import { isDue, isLearned } from '@/lib/srs';
import { bestStreak } from '@/lib/streak';
import { BADGES } from '@/lib/badges';
import { levelFromXp, rankName } from '@/lib/xp';
import { dayKey, useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';

export default function ProgressScreen() {
  const app = useApp();
  const { cards, colors, activity, frozen, streak, todayCount, dailyGoal, freezes, placement, allWords: WORDS, grammarRead } = app;
  const learned = WORDS.filter((w) => isLearned(cards[w.id])).length;
  const due = Object.values(cards).filter((c) => isDue(c)).length;
  const best = bestStreak(app);
  const lvl = levelFromXp(app.totalXp);
  const badgeInput = { cards, tests: app.tests, bestStreak: best, totalXp: app.totalXp, activeDays: Object.keys(activity).length };
  const earnedBadges = BADGES.filter((b) => b.earned(badgeInput));

  return (
    <Screen>
      <Title sub="Ne kadar yol aldığına bak.">İlerleme</Title>

      {/* M1 + M4: günlük hedef halkası, streak, dondurma */}
      <GradientCard style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
        <GoalRing value={todayCount / dailyGoal} size={78} stroke={9} color="#fff" track="#ffffff40">
          <Text style={{ color: '#fff', fontWeight: '900', fontSize: 20 }}>{Math.min(todayCount, dailyGoal)}</Text>
          <Text style={{ color: '#ffffffcc', fontSize: 11 }}>/{dailyGoal}</Text>
        </GoalRing>
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 17 }}>
            {todayCount >= dailyGoal ? 'Bugünlük tamam! 🎉' : 'Günlük hedef'}
          </Text>
          <View style={{ flexDirection: 'row', gap: 16, marginTop: 10 }}>
            <View><Text style={{ color: '#fff', fontWeight: '900', fontSize: 22 }}>🔥 {streak}</Text><Text style={{ color: '#ffffffcc', fontSize: 12 }}>gün seri</Text></View>
            <View><Text style={{ color: '#fff', fontWeight: '900', fontSize: 22 }}>🧊 {freezes}</Text><Text style={{ color: '#ffffffcc', fontSize: 12 }}>dondurma</Text></View>
            <View><Text style={{ color: '#fff', fontWeight: '900', fontSize: 22 }}>{best}</Text><Text style={{ color: '#ffffffcc', fontSize: 12 }}>en uzun</Text></View>
          </View>
        </View>
      </GradientCard>

      {/* M2: XP ve seviye */}
      <Card style={{ marginTop: 12 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <View>
            <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 }}>Seviye {lvl.level}</Text>
            <Text style={{ color: colors.sub, fontSize: 13 }}>{rankName(lvl.level)} · {app.totalXp} XP</Text>
          </View>
          <Text style={{ color: colors.sub, fontWeight: '700', fontSize: 13 }}>{lvl.intoLevel} / {lvl.levelSpan}</Text>
        </View>
        <ProgressBar value={lvl.intoLevel / lvl.levelSpan} height={10} />
      </Card>

      {/* S1-S4: İstatistikler */}
      <Card onPress={() => router.push('/stats')} style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 }}>İstatistikler</Text>
          <Text style={{ color: colors.sub, fontSize: 13, marginTop: 2 }}>Test grafiği, güçlü ve zayıf konular, haftalık rapor</Text>
        </View>
        <Ionicons name="bar-chart" size={22} color={colors.primary} />
        <Ionicons name="chevron-forward" size={20} color={colors.sub} style={{ alignSelf: 'center' }} />
      </Card>

      {/* Konu Anlatımı ilerlemesi */}
      <Card onPress={() => router.push('/grammar')} style={{ marginTop: 12 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 }}>Konu Anlatımı</Text>
            <Text style={{ color: colors.sub, fontSize: 13, marginTop: 2 }}>
              {grammarRead.length}/{GRAMMAR.length} konu · %{Math.round((grammarRead.length / GRAMMAR.length) * 100)}
            </Text>
          </View>
          <Text style={{ color: colors.primary, fontWeight: '900', fontSize: 24 }}>
            %{Math.round((grammarRead.length / GRAMMAR.length) * 100)}
          </Text>
        </View>
        <View style={{ gap: 12 }}>
          {GRAMMAR_LEVELS.map((l) => {
            const lessons = grammarByLevel(l);
            if (!lessons.length) return null;
            const done = lessons.filter((x) => grammarRead.includes(x.id)).length;
            const pct = Math.round((done / lessons.length) * 100);
            return (
              <View key={l}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                  <Text style={{ fontWeight: '800', color: colors.text }}>{l}</Text>
                  <Text style={{ color: colors.sub, fontWeight: '600', fontSize: 13 }}>{done}/{lessons.length} · %{pct}</Text>
                </View>
                <ProgressBar value={lessons.length ? done / lessons.length : 0} color={LEVEL_COLORS[l]} height={10} />
              </View>
            );
          })}
        </View>
      </Card>

      {/* M3: Rozetler */}
      <Card onPress={() => router.push('/badges')} style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 }}>Rozetler</Text>
          <Text style={{ color: colors.sub, fontSize: 13, marginTop: 2 }}>{earnedBadges.length} / {BADGES.length} kazanıldı</Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          {(earnedBadges.length ? earnedBadges : BADGES).slice(0, 4).map((b, i) => (
            <Text key={b.id} style={{ fontSize: 22, marginLeft: i ? -4 : 0, opacity: earnedBadges.length ? 1 : 0.35 }}>{b.emoji}</Text>
          ))}
          <Ionicons name="chevron-forward" size={20} color={colors.sub} style={{ alignSelf: 'center', marginLeft: 6 }} />
        </View>
      </Card>

      {/* Aylık çalışma takvimi (M5) */}
      <Card style={{ marginTop: 12 }}>
        <Heatmap activity={activity} frozen={frozen} goal={dailyGoal} />
      </Card>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
        <Card style={{ flex: 1 }}>
          <Text style={{ fontSize: 26, fontWeight: '900', color: colors.again }}>{due}</Text>
          <Text style={{ color: colors.sub, fontWeight: '600' }}>Tekrar bekleyen</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={{ fontSize: 26, fontWeight: '900', color: colors.good }}>
            {learned}<Text style={{ fontSize: 14, color: colors.sub }}>/{WORDS.length}</Text>
          </Text>
          <Text style={{ color: colors.sub, fontWeight: '600' }}>Öğrenilen kelime</Text>
        </Card>
      </View>

      {!placement ? (
        <Button
          label="Seviye belirleme testi"
          variant="soft"
          style={{ marginTop: 12 }}
          onPress={() => router.push('/placement')}
        />
      ) : null}

      <Text style={{ fontSize: 19, fontWeight: '800', color: colors.text, marginTop: 22, marginBottom: 10 }}>Seviyelere göre</Text>
      <Card style={{ gap: 16 }}>
        {LEVELS.map((l) => {
          const ws = WORDS.filter((w) => w.l === l);
          const n = ws.filter((w) => isLearned(cards[w.id])).length;
          const pct = Math.round((n / ws.length) * 100);
          return (
            <View key={l}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                <Text style={{ fontWeight: '800', color: colors.text }}>{l}</Text>
                <Text style={{ color: colors.sub, fontWeight: '600' }}>{n}/{ws.length} · %{pct}</Text>
              </View>
              <ProgressBar value={n / ws.length} color={LEVEL_COLORS[l]} height={10} />
            </View>
          );
        })}
      </Card>
    </Screen>
  );
}

const TR_MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const TR_WEEKDAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

// Klasik takvim görünümlü aylık çalışma haritası.
function Heatmap({ activity, frozen, goal }: { activity: Record<string, number>; frozen: string[]; goal: number }) {
  const { colors } = useApp();
  const today = dayKey();
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-11

  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7; // Pazartesi = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const rows = Math.ceil((lead + daysInMonth) / 7);
  const cellCount = rows * 7;

  const heatBg = (count: number, isFrozen: boolean) => {
    if (isFrozen) return colors.primarySoft;
    if (count >= goal) return colors.good;
    if (count >= goal / 2) return colors.good + '99';
    if (count > 0) return colors.good + '44';
    return colors.cardAlt;
  };

  return (
    <View>
      <Text style={{ fontWeight: '800', color: colors.text, fontSize: 15, textAlign: 'center', marginBottom: 10 }}>
        {TR_MONTHS[month]} {year}
      </Text>
      <View style={{ flexDirection: 'row', marginBottom: 4 }}>
        {TR_WEEKDAYS.map((w) => (
          <Text key={w} style={{ flex: 1, textAlign: 'center', color: colors.sub, fontSize: 11, fontWeight: '700' }}>{w}</Text>
        ))}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {Array.from({ length: cellCount }, (_, i) => {
          const dt = new Date(year, month, 1 - lead + i);
          const key = dayKey(dt);
          const inMonth = dt.getMonth() === month;
          const count = activity[key] ?? 0;
          const isFrozen = inMonth && frozen.includes(key);
          const isToday = key === today;
          const active = inMonth && (count > 0 || isFrozen);
          return (
            <View key={i} style={{ width: `${100 / 7}%`, padding: 2.5 }}>
              <View
                style={{
                  aspectRatio: 1,
                  borderRadius: 8,
                  backgroundColor: inMonth ? heatBg(count, isFrozen) : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: isToday ? 2 : 0,
                  borderColor: colors.primary,
                  opacity: inMonth ? 1 : 0.3,
                }}
              >
                <Text
                  style={{
                    fontSize: 12.5,
                    fontWeight: isToday ? '900' : '600',
                    color: active && count >= goal / 2 ? '#fff' : colors.text,
                  }}
                >
                  {dt.getDate()}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
