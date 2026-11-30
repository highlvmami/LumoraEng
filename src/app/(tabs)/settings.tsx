import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Switch, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card, Chip, Muted, Screen, Title } from '@/components/ui';
import { disableDailyReminder, enableDailyReminder } from '@/lib/notify';
import { isIOS, isStandalone, isWeb, useInstall } from '@/lib/pwa';
import { ThemePref, useApp } from '@/store/AppStore';

const HOURS = [9, 12, 18, 20, 21];

const THEMES: { id: ThemePref; label: string }[] = [
  { id: 'system', label: 'Sistem' },
  { id: 'light', label: 'Açık' },
  { id: 'dark', label: 'Koyu' },
];

export default function SettingsScreen() {
  const { theme, setTheme, colors, reset, dailyGoal, setDailyGoal, reminder, setReminder, custom, profileName, setProfileName } = useApp();
  const [confirm, setConfirm] = useState(false);
  const [note, setNote] = useState('');

  const toggleReminder = async (on: boolean) => {
    if (on) {
      const ok = await enableDailyReminder(reminder.hour, reminder.minute);
      if (!ok) {
        setNote(Platform.OS === 'web' ? 'Bildirimler yalnızca telefon uygulamasında çalışır.' : 'Bildirim izni verilmedi.');
        return;
      }
      setNote('');
      setReminder({ ...reminder, on: true });
    } else {
      await disableDailyReminder();
      setReminder({ ...reminder, on: false });
    }
  };

  const changeHour = async (hour: number) => {
    setReminder({ ...reminder, hour });
    if (reminder.on) await enableDailyReminder(hour, reminder.minute);
  };
  return (
    <Screen>
      <Title>Ayarlar</Title>
      <InstallCard colors={colors} />
      <Card style={{ marginBottom: 12 }}>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Adın</Text>
        <Muted style={{ marginTop: 2, marginBottom: 12 }}>Ana sayfada seni adınla karşılayalım.</Muted>
        <TextInput
          value={profileName}
          onChangeText={setProfileName}
          placeholder="Adını yaz"
          placeholderTextColor={colors.sub}
          style={{ backgroundColor: colors.cardAlt, color: colors.text, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, borderWidth: 1, borderColor: colors.border }}
        />
      </Card>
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
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Günlük hatırlatma</Text>
          <Switch value={reminder.on} onValueChange={toggleReminder} trackColor={{ true: colors.primary }} />
        </View>
        <Muted style={{ marginTop: 2, marginBottom: reminder.on ? 12 : 0 }}>
          Her gün seni çalışmaya çağıran bir bildirim gönderir.
        </Muted>
        {reminder.on ? (
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {HOURS.map((h) => (
              <Chip key={h} label={`${String(h).padStart(2, '0')}:00`} active={reminder.hour === h} onPress={() => changeHour(h)} />
            ))}
          </View>
        ) : null}
        {note ? <Muted style={{ marginTop: 10, color: colors.again }}>{note}</Muted> : null}
      </Card>
      <Card onPress={() => router.push('/words')} style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Kendi kelimelerin</Text>
          <Muted style={{ marginTop: 2 }}>{custom.length ? `${custom.length} kelime ekledin` : 'Kendi kelimelerini ekle, kart destende çıksın.'}</Muted>
        </View>
        <Ionicons name="add-circle" size={24} color={colors.primary} />
        <Ionicons name="chevron-forward" size={20} color={colors.sub} />
      </Card>
      <Card style={{ marginTop: 12 }}>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Veriler</Text>
        <Muted style={{ marginTop: 2, marginBottom: 12 }}>İlerlemen bu cihazda saklanır, internet olmadan da çalışır.</Muted>
        <Button label="Hesap ve bulut senkron" variant="soft" onPress={() => router.push('/cloud')} />
        <Button label="Yedekle ve geri yükle (hesapsız)" variant="soft" style={{ marginTop: 10 }} onPress={() => router.push('/backup')} />
        <Button
          label={confirm ? 'Emin misin? Tekrar dokun' : 'İlerlemeyi sıfırla'}
          variant={confirm ? 'again' : 'soft'}
          style={{ marginTop: 10 }}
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

function InstallCard({ colors }: { colors: any }) {
  const { available, promptInstall } = useInstall();
  const [msg, setMsg] = useState('');

  if (!isWeb() || isStandalone()) return null; // uygulama içinde / zaten eklenmişse gösterme

  const onPress = async () => {
    if (available) {
      const r = await promptInstall();
      setMsg(r === 'accepted' ? 'Eklendi! Ana ekranından açabilirsin. 🎉' : r === 'dismissed' ? 'İptal edildi.' : '');
    }
  };

  const ios = isIOS();
  return (
    <Card style={{ marginBottom: 12 }}>
      <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Uygulama olarak ekle</Text>
      <Muted style={{ marginTop: 2, marginBottom: 12 }}>
        Ana ekranına ekle, tam ekran mobil uygulama gibi açılsın.
      </Muted>
      {available ? (
        <Button label="📲 Uygulama olarak ekle" variant="primary" onPress={onPress} />
      ) : ios ? (
        <Muted style={{ lineHeight: 21 }}>
          Safari'de alttaki <Text style={{ fontWeight: '700', color: colors.text }}>Paylaş</Text> butonuna bas →{' '}
          <Text style={{ fontWeight: '700', color: colors.text }}>Ana Ekrana Ekle</Text>.
        </Muted>
      ) : (
        <Muted style={{ lineHeight: 21 }}>
          Tarayıcı menüsünü aç (⋮) →{' '}
          <Text style={{ fontWeight: '700', color: colors.text }}>Ana ekrana ekle / Uygulamayı yükle</Text>.
        </Muted>
      )}
      {msg ? <Muted style={{ marginTop: 10, color: colors.good }}>{msg}</Muted> : null}
    </Card>
  );
}
