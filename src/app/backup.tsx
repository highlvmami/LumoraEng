import * as Clipboard from 'expo-clipboard';
import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Button, Card, Muted, Screen } from '@/components/ui';
import { useApp } from '@/store/AppStore';

export default function BackupScreen() {
  const { exportBackup, importBackup, colors, custom } = useApp();
  const [code, setCode] = useState('');
  const [paste, setPaste] = useState('');
  const [copied, setCopied] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const create = async () => {
    const c = exportBackup();
    setCode(c);
    try {
      await Clipboard.setStringAsync(c);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const restore = () => {
    if (!paste.trim()) { setMsg({ ok: false, text: 'Önce yedek kodunu yapıştır.' }); return; }
    if (!confirm) { setConfirm(true); return; }
    try {
      importBackup(paste);
      setMsg({ ok: true, text: 'Yedek geri yüklendi! ✅' });
      setPaste('');
      setConfirm(false);
    } catch {
      setMsg({ ok: false, text: 'Kod geçersiz görünüyor. Tam kodu yapıştırdığından emin ol.' });
      setConfirm(false);
    }
  };

  const box = {
    backgroundColor: colors.cardAlt, color: colors.text, borderRadius: 12,
    padding: 14, fontSize: 13, borderWidth: 1, borderColor: colors.border,
  };

  return (
    <Screen>
      <Card>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Yedek oluştur</Text>
        <Muted style={{ marginTop: 2, marginBottom: 14 }}>
          Tüm ilerlemeni, kelimelerini ve ayarlarını bir koda çevirir. Kodu not al ya da kendine gönder; başka cihazda geri yükleyebilirsin.
        </Muted>
        <Button label={copied ? 'Kopyalandı! ✓' : 'Yedek kodu oluştur ve kopyala'} variant={copied ? 'good' : 'primary'} onPress={create} />
        {code ? (
          <View style={{ marginTop: 12 }}>
            <TextInput style={[box, { minHeight: 90 }]} value={code} multiline editable={false} selectTextOnFocus />
            <Muted style={{ marginTop: 8, fontSize: 12 }}>{custom.length} özel kelime dahil tüm veriler yedeklendi.</Muted>
          </View>
        ) : null}
      </Card>

      <Card style={{ marginTop: 12 }}>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>Geri yükle</Text>
        <Muted style={{ marginTop: 2, marginBottom: 14 }}>
          Yedek kodunu buraya yapıştır. Bu, mevcut ilerlemenin üzerine yazar.
        </Muted>
        <TextInput
          style={[box, { minHeight: 90 }]}
          placeholder="LUMORA1:... kodunu buraya yapıştır"
          placeholderTextColor={colors.sub}
          value={paste}
          onChangeText={(t) => { setPaste(t); setConfirm(false); setMsg(null); }}
          multiline
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Button
          label={confirm ? 'Emin misin? Üzerine yazılacak — tekrar dokun' : 'Yedeği geri yükle'}
          variant={confirm ? 'again' : 'soft'}
          style={{ marginTop: 12 }}
          onPress={restore}
        />
        {msg ? (
          <Muted style={{ marginTop: 10, color: msg.ok ? colors.good : colors.again }}>{msg.text}</Muted>
        ) : null}
      </Card>
    </Screen>
  );
}
