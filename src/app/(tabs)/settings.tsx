import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Chip, Muted, Screen, Title } from '@/components/ui';
import { ThemePref, useApp } from '@/store/AppStore';

const THEMES: { id: ThemePref; label: string }[] = [
  { id: 'system', label: 'Sistem' },
  { id: 'light', label: 'Açık' },
  { id: 'dark', label: 'Koyu' },
];

export default function SettingsScreen() {
  const { theme, setTheme, colors, reset, dailyGoal, setDailyGoal } = useApp();
  const [confirm, setConfirm] = useState(false);
  return (
    <Screen>
      <Title>Ayarlar</Title>
      <Card>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Görünüm</Text>
        <Muted style={{ marginTop: 2, marginBottom: 12 }}>Karanlık mod telefonunun ayarını takip edebilir.</Muted>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {THEMES.map((t) => (
            <Chip key={t.id} label={t.label} active={theme === t.id} onPress={() => setTheme(t.id)} />
          ))}
        </View>
      </Card>
      <Card style={{ marginTop: 12 }}>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Günlük hedef</Text>
        <Muted style={{ marginTop: 2, marginBottom: 12 }}>Her gün kaç kart çalışmak istiyorsun?</Muted>
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          {[10, 20, 30, 50].map((g) => (
            <Chip key={g} label={`${g} kart`} active={dailyGoal === g} onPress={() => setDailyGoal(g)} />
          ))}
        </View>
      </Card>
      <Card style={{ marginTop: 12 }}>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Veriler</Text>
        <Muted style={{ marginTop: 2, marginBottom: 12 }}>İlerlemen bu cihazda saklanır, internet olmadan da çalışır.</Muted>
        <Button
          label={confirm ? 'Emin misin? Tekrar dokun' : 'İlerlemeyi sıfırla'}
          variant={confirm ? 'again' : 'soft'}
          onPress={() => {
            if (confirm) {
              reset();
              setConfirm(false);
            } else setConfirm(true);
          }}
        />
      </Card>
      <Muted style={{ textAlign: 'center', marginTop: 24 }}>LumoraEng · Oxford 3000</Muted>
    </Screen>
  );
}
