import { router } from 'expo-router';
import React, { useState } from 'react';
import { Switch, Text, TextInput, View } from 'react-native';
import { Button, Card, Muted, Screen } from '@/components/ui';
import { useCloud } from '@/lib/cloud/CloudProvider';
import { useApp } from '@/store/AppStore';

export default function CloudScreen() {
  const { colors } = useApp();
  const cloud = useCloud();

  if (!cloud.enabled) return <Setup colors={colors} />;
  if (!cloud.session) return <Auth colors={colors} cloud={cloud} />;
  return <Account colors={colors} cloud={cloud} />;
}

function Setup({ colors }: { colors: any }) {
  return (
    <Screen>
      <Card>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Bulut senkron kapalı</Text>
        <Muted style={{ marginTop: 8, lineHeight: 20 }}>
          Hesapla senkron için bir Supabase projesi gerekiyor. Projeni açıp URL + anon anahtarını
          <Text style={{ fontWeight: '700', color: colors.text }}> src/lib/cloud/config.ts </Text>
          dosyasına yazınca bu ekran giriş formuna döner.
        </Muted>
        <Muted style={{ marginTop: 12, lineHeight: 20 }}>
          Kurulum adımları depodaki{' '}
          <Text style={{ fontWeight: '700', color: colors.text }}>BULUT_KURULUM.md</Text>{' '}
          dosyasında. O zamana kadar Ayarlar &gt; Yedekle ile hesapsız yedek alabilirsin.
        </Muted>
      </Card>
    </Screen>
  );
}

function friendlyAuthError(e: any, mode: 'in' | 'up'): string {
  const raw = (e?.message || '').toString();
  const m = raw.toLowerCase();
  if (m.includes('failed to fetch') || m.includes('network') || m.includes('load failed') || m.includes('fetch'))
    return 'Supabase’e ulaşılamadı. Büyük olasılıkla proje duraklatılmış (ücretsiz projeler bir süre sonra durur) ya da internet yok. Supabase panelinde projeyi “Restore/Resume” edip tekrar dene.';
  if (m.includes('already registered') || m.includes('already exists'))
    return 'Bu e-posta zaten kayıtlı. Alttaki “Zaten hesabın var mı? Giriş yap”a geç.';
  if (m.includes('signups') && m.includes('disabled'))
    return 'Supabase’de e-posta kaydı kapalı. Panelde Authentication → Providers → Email’i aç.';
  if (m.includes('invalid login credentials'))
    return 'E-posta ya da şifre yanlış.';
  if (m.includes('email not confirmed'))
    return 'E-posta henüz onaylanmadı. Gelen bağlantıya tıkla ya da Supabase’de “Confirm email”i kapat.';
  if (m.includes('api key') || m.includes('apikey'))
    return 'API anahtarı geçersiz görünüyor. config.ts’teki URL ve anahtarı kontrol et.';
  return raw ? `Hata: ${raw}` : (mode === 'up' ? 'Hesap oluşturulamadı.' : 'Giriş yapılamadı.');
}

function Auth({ colors, cloud }: { colors: any; cloud: ReturnType<typeof useCloud> }) {
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const input = {
    backgroundColor: colors.cardAlt, color: colors.text, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, borderWidth: 1, borderColor: colors.border,
  };

  const submit = async () => {
    if (!email.trim() || pw.length < 6) {
      setMsg({ ok: false, text: 'E-posta gir ve en az 6 karakterlik bir şifre seç.' });
      return;
    }
    setBusy(true); setMsg(null);
    try {
      if (mode === 'in') {
        await cloud.signIn(email, pw);
        router.replace('/');
      } else {
        const { needsConfirm, alreadyRegistered } = await cloud.signUp(email, pw);
        if (alreadyRegistered) { setMode('in'); setMsg({ ok: false, text: 'Bu e-posta zaten kayıtlı. Aşağıdan şifrenle giriş yap.' }); }
        else if (needsConfirm) setMsg({ ok: true, text: 'Hesap oluşturuldu! E-postana bir onay bağlantısı gönderildi; tıklayınca giriş yapabilirsin. (Bağlantı gelmediyse spam kutusuna bak.)' });
        else { setMsg({ ok: true, text: 'Hesap oluşturuldu ve giriş yapıldı. 🎉' }); router.replace('/'); }
      }
    } catch (e: any) {
      setMsg({ ok: false, text: friendlyAuthError(e, mode) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen>
      <Card>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>
          {mode === 'in' ? 'Giriş yap' : 'Hesap oluştur'}
        </Text>
        <Muted style={{ marginTop: 2, marginBottom: 14 }}>
          İlerlemeni buluta yedekle, başka cihazda aynı hesapla devam et.
        </Muted>
        <View style={{ gap: 10 }}>
          <TextInput style={input} placeholder="E-posta" placeholderTextColor={colors.sub}
            value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoCorrect={false} />
          <TextInput style={input} placeholder="Şifre (en az 6 karakter)" placeholderTextColor={colors.sub}
            value={pw} onChangeText={setPw} secureTextEntry />
        </View>
        <Button label={busy ? 'Lütfen bekle…' : mode === 'in' ? 'Giriş yap' : 'Hesap oluştur'}
          variant="primary" style={{ marginTop: 16 }} onPress={busy ? () => {} : submit} />
        <Button label={mode === 'in' ? 'Hesabın yok mu? Oluştur' : 'Zaten hesabın var mı? Giriş yap'}
          variant="soft" style={{ marginTop: 10 }} onPress={() => { setMode(mode === 'in' ? 'up' : 'in'); setMsg(null); }} />
        {msg ? <Muted style={{ marginTop: 12, color: msg.ok ? colors.good : colors.again }}>{msg.text}</Muted> : null}
      </Card>
    </Screen>
  );
}

function Account({ colors, cloud }: { colors: any; cloud: ReturnType<typeof useCloud> }) {
  const [busy, setBusy] = useState<'' | 'push' | 'pull'>('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const run = async (kind: 'push' | 'pull') => {
    setBusy(kind); setMsg(null);
    try {
      if (kind === 'push') {
        await cloud.pushNow();
        setMsg({ ok: true, text: 'İlerlemen buluta yedeklendi. ☁️' });
      } else {
        const found = await cloud.pullNow();
        setMsg({ ok: true, text: found ? 'Buluttaki yedek yüklendi. ✅' : 'Bulutta henüz yedek yok.' });
      }
    } catch (e: any) {
      setMsg({ ok: false, text: e?.message ? `Hata: ${e.message}` : 'Senkron başarısız.' });
    } finally {
      setBusy('');
    }
  };

  return (
    <Screen>
      <Card>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Hesabın</Text>
        <Muted style={{ marginTop: 4 }}>{cloud.email}</Muted>
        {cloud.lastSyncAt ? (
          <Muted style={{ marginTop: 8, fontSize: 12 }}>
            Son senkron: {new Date(cloud.lastSyncAt).toLocaleString('tr-TR')}
          </Muted>
        ) : null}
      </Card>

      <Card style={{ marginTop: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '800', color: colors.text }}>Otomatik senkron</Text>
            <Muted style={{ marginTop: 2 }}>Değişiklikler birkaç saniye içinde buluta yazılır.</Muted>
          </View>
          <Switch value={cloud.autoSync} onValueChange={cloud.setAutoSync} trackColor={{ true: colors.primary }} />
        </View>
      </Card>

      <Card style={{ marginTop: 12 }}>
        <Button label={busy === 'push' ? 'Yedekleniyor…' : 'Şimdi buluta yedekle'}
          variant="primary" onPress={busy ? () => {} : () => run('push')} />
        <Button label={busy === 'pull' ? 'Yükleniyor…' : 'Buluttan geri yükle'}
          variant="soft" style={{ marginTop: 10 }} onPress={busy ? () => {} : () => run('pull')} />
        <Muted style={{ marginTop: 10, fontSize: 12 }}>
          Geri yükleme bu cihazdaki ilerlemenin üzerine yazar.
        </Muted>
        {msg ? <Muted style={{ marginTop: 10, color: msg.ok ? colors.good : colors.again }}>{msg.text}</Muted> : null}
      </Card>

      <Button label="Çıkış yap" variant="again" style={{ marginTop: 16 }} onPress={() => cloud.signOut()} />
    </Screen>
  );
}
