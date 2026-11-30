import React from 'react';
import { Text, View } from 'react-native';
import { Card, Muted, ProgressBar, Screen } from '@/components/ui';
import { LineChart } from '@/components/LineChart';
import { topicStats, weeklyReport } from '@/lib/stats';
import { useApp } from '@/store/AppStore';

export default function StatsScreen() {
  const { cards, tests, activity, colors, allWords } = useApp();
  const topics = topicStats(cards, tests, allWords).sort((a, b) => b.score - a.score);
  const strong = topics.filter((t) => t.learned > 0 || t.testCount > 0).slice(0, 3);
  const weak = [...topics].reverse().slice(0, 3);
  const report = weeklyReport(activity);

  // S1: test başarı yüzdesi (kronolojik)
  const testPoints = tests
    .slice()
    .sort((a, b) => a.at - b.at)
    .map((r, i) => ({ label: `${i + 1}`, value: Math.round((r.score / r.total) * 100) }));

  const changePct = Math.round(report.change * 100);
  const changeColor = report.change > 0 ? colors.good : report.change < 0 ? colors.again : colors.sub;
  const changeLabel = report.lastWeek === 0
    ? (report.thisWeek > 0 ? 'Yeni başlangıç 🎉' : 'Henüz veri yok')
    : `${changePct > 0 ? '+' : ''}${changePct}% geçen haftaya göre`;

  return (
    <Screen>
      {/* S4: Haftalık rapor */}
      <Card>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Bu hafta</Text>
        <Muted style={{ marginTop: 2, marginBottom: 14 }}>Son 7 günün özeti</Muted>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Stat big={`${report.thisWeek}`} small="tekrar" colors={colors} />
          <Stat big={`${report.activeDays}/7`} small="aktif gün" colors={colors} />
          <Stat big={`${report.lastWeek}`} small="geçen hafta" colors={colors} />
        </View>
        <Text style={{ marginTop: 12, fontWeight: '700', color: changeColor }}>{changeLabel}</Text>
      </Card>

      {/* S1: Test başarı grafiği */}
      <Card style={{ marginTop: 12 }}>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Test başarısı</Text>
        <Muted style={{ marginTop: 2, marginBottom: 14 }}>
          {testPoints.length ? 'Konu testlerindeki doğruluk oranın (%)' : 'Henüz test çözmedin.'}
        </Muted>
        {testPoints.length ? (
          <LineChart points={testPoints} />
        ) : (
          <Muted>Bir konu testi çözünce başarı grafiğin burada görünecek.</Muted>
        )}
      </Card>

      {/* S2: Güçlü yönler */}
      {strong.length ? (
        <Card style={{ marginTop: 12 }}>
          <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Güçlü olduğun konular 💪</Text>
          <View style={{ marginTop: 12, gap: 14 }}>
            {strong.map((t) => <TopicRow key={t.topic.id} t={t} colors={colors} />)}
          </View>
        </Card>
      ) : null}

      {/* S2: Zayıf yönler */}
      <Card style={{ marginTop: 12 }}>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Geliştirebileceğin konular 🎯</Text>
        <Muted style={{ marginTop: 2, marginBottom: 12 }}>Buralara biraz daha zaman ayır.</Muted>
        <View style={{ gap: 14 }}>
          {weak.map((t) => <TopicRow key={t.topic.id} t={t} colors={colors} />)}
        </View>
      </Card>
    </Screen>
  );
}

function Stat({ big, small, colors }: { big: string; small: string; colors: any }) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 24, fontWeight: '900', color: colors.text }}>{big}</Text>
      <Text style={{ color: colors.sub, fontSize: 12, fontWeight: '600' }}>{small}</Text>
    </View>
  );
}

function TopicRow({ t, colors }: { t: ReturnType<typeof topicStats>[number]; colors: any }) {
  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6, alignItems: 'center' }}>
        <Text style={{ fontWeight: '700', color: colors.text }}>{t.topic.emoji} {t.topic.title}</Text>
        <Text style={{ color: colors.sub, fontWeight: '600', fontSize: 13 }}>
          {t.learned}/{t.total}
          {t.testAvg !== null ? ` · test %${Math.round(t.testAvg * 100)}` : ''}
        </Text>
      </View>
      <ProgressBar value={t.score} color={t.topic.color} height={9} />
    </View>
  );
}
