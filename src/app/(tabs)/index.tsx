import { router } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { InstallBanner } from '@/components/InstallBanner';
import { WordOfDay } from '@/components/WordOfDay';
import { Button, Card, ProgressBar, Screen } from '@/components/ui';
import { GRAMMAR } from '@/data/grammar';
import { isDue } from '@/lib/srs';
import { useExitGuard } from '@/lib/useExitGuard';
import { useApp } from '@/store/AppStore';

export default function HomeScreen() {
  const { colors, todayCount, dailyGoal, streak, cards, grammarRead, profileName } = useApp();

  // Geri tuşuyla kazara çıkışı engelle (çift bas)
  const [exitHint, setExitHint] = useState(false);
  const hintTimer = useRef<any>(null);
  const onBlock = useCallback(() => {
    setExitHint(true);
    clearTimeout(hintTimer.current);
    hintTimer.current = setTimeout(() => setExitHint(false), 2000);
  }, []);
  useExitGuard(onBlock);

  const due = Object.values(cards).filter((c) => isDue(c)).length;
  const hour = new Date().getHours();
  const greet = hour < 6 ? 'İyi geceler' : hour < 12 ? 'Günaydın' : hour < 18 ? 'İyi günler' : 'İyi akşamlar';
  const name = profileName.trim();
  const pct = dailyGoal ? Math.min(1, todayCount / dailyGoal) : 0;
  const goalDone = todayCount >= dailyGoal;

  return (
    <Screen>
      {/* Karşılama */}
      <Text style={{ fontSize: 15, color: colors.sub }}>
        {greet}{name ? ',' : ' 👋'}
      </Text>
      {name ? (
        <Text style={{ fontSize: 22, fontWeight: '800', color: colors.text, marginTop: 2 }}>Hoş geldin, {name} 👋</Text>
      ) : (
        <Text onPress={() => router.push('/settings')} style={{ fontSize: 22, fontWeight: '800', color: colors.text, marginTop: 2 }}>Hoş geldin 👋</Text>
      )}

      {/* Slogan */}
      <View style={{ marginTop: 22, marginBottom: 6 }}>
        <Text style={{ fontSize: 30, fontWeight: '900', color: colors.text, letterSpacing: -0.8, lineHeight: 36 }}>
          İngilizce öğrenmenin{'\n'}en basit hali.
        </Text>
        <Text style={{ fontSize: 15, color: colors.sub, marginTop: 10, lineHeight: 22 }}>
          Her gün birkaç kart, kısa konular. Acele yok, istikrar var.
        </Text>
      </View>

      {/* Uygulama olarak indir afişi (yalnızca web, kurulmadıysa) */}
      <View style={{ marginTop: 18 }}><InstallBanner /></View>

      {/* Günlük durum – sade şerit */}
      <Card style={{ marginTop: 14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 15 }}>
            {goalDone ? 'Bugünlük tamam 🎉' : 'Bugün'}
          </Text>
          <Text style={{ color: colors.sub, fontWeight: '600', fontSize: 13 }}>
            🔥 {streak} · {todayCount}/{dailyGoal} kart
          </Text>
        </View>
        <ProgressBar value={pct} height={10} />
      </Card>

      <Button
        label={due ? `Çalışmaya başla · ${due} tekrar` : 'Çalışmaya başla'}
        icon={<Ionicons name="play" size={18} color="#fff" />}
        style={{ marginTop: 12 }}
        onPress={() => router.push('/cards')}
      />

      <View style={{ marginTop: 14 }}><WordOfDay /></View>

      <Text style={{ fontSize: 15, fontWeight: '800', color: colors.sub, marginTop: 24, marginBottom: 10, letterSpacing: 0.3 }}>KEŞFET</Text>
      <View style={{ gap: 10 }}>
        <Tile icon="school" color="#8B5CF6" title="Konu Anlatımı" sub={`Dilbilgisi · ${grammarRead.length}/${GRAMMAR.length} okundu`} onPress={() => router.push('/grammar')} colors={colors} />
        <Tile icon="create" color="#F59E0B" title="Yazarak alıştırma" sub="Anlamını gördüğün kelimeyi yaz" onPress={() => router.push('/typing')} colors={colors} />
        <Tile icon="search" color="#EC4899" title="Kelime ara" sub="İngilizce ya da Türkçe ara" onPress={() => router.push('/search')} colors={colors} />
        <Tile icon="library" color="#2E9BEA" title="Konulara göre çalış" sub="18 konu, ders + test" onPress={() => router.push('/topics')} colors={colors} />
        <Tile icon="stats-chart" color="#22B07D" title="İlerleme" sub="Seri, XP, rozetler, istatistik" onPress={() => router.push('/progress')} colors={colors} />
      </View>

      {exitHint ? (
        <View
          style={{ position: 'fixed' as any, left: 0, right: 0, bottom: 90, alignItems: 'center', zIndex: 50 } as any}
          pointerEvents="none"
        >
          <View style={{ backgroundColor: colors.text, borderRadius: 999, paddingVertical: 10, paddingHorizontal: 18 }}>
            <Text style={{ color: colors.bg, fontWeight: '700', fontSize: 13 }}>Çıkmak için tekrar geri'ye bas</Text>
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

function Tile({ icon, color, title, sub, onPress, colors }: { icon: any; color: string; title: string; sub: string; onPress: () => void; colors: any }) {
  return (
    <Card onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
      <View style={{ width: 46, height: 46, borderRadius: 13, backgroundColor: color + '22', alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={23} color={color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '800', color: colors.text }}>{title}</Text>
        <Text style={{ color: colors.sub, fontSize: 13, marginTop: 2 }}>{sub}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.sub} />
    </Card>
  );
}
