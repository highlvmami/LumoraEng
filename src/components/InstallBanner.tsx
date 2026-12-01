import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { isIOS, isStandalone, isWeb, useInstall } from '@/lib/pwa';
import { useApp } from '@/store/AppStore';

// Ana sayfada tek butonlu "mobil uygulama olarak indir".
// Android/Opera/Chrome: tıklayınca tarayıcının kurulum penceresini açar (tek dokunuş).
// iPhone: tarayıcı programatik kuruluma izin vermediği için tıklayınca kısa bilgi gösterir.
export function InstallBanner() {
  const { colors } = useApp();
  const { requestInstall } = useInstall();
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (!isWeb() || isStandalone() || dismissed) return null;

  const onPress = async () => {
    setBusy(true);
    const r = await requestInstall();
    if (r === 'accepted') setMsg('Eklendi! Ana ekranından açabilirsin 🎉');
    else if (r === 'dismissed') setMsg('Kurulumu iptal ettin.');
    else if (r === 'pending') {
      // Tarayıcı kurulumu birazdan hazırlayacak; hazır olunca kendiliğinden açılır.
      if (isIOS()) setMsg("iPhone'da Safari buna izin vermiyor: alttaki Paylaş → “Ana Ekrana Ekle”.");
      else setMsg('Kurulum hazırlanıyor… Hazır olunca pencere kendiliğinden açılacak. Açılmazsa sayfayı yenileyip tekrar dokun.');
    } else {
      setMsg('Kurulum başlatılamadı. Siteyi https adresinden açtığından emin ol.');
    }
    setBusy(false);
  };

  return (
    <View style={{ backgroundColor: colors.primary, borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Text style={{ fontSize: 26 }}>📲</Text>
      <View style={{ flex: 1 }}>
        <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15 }}>Mobil uygulama olarak indir</Text>
        <Text style={{ color: '#ffffffcc', fontSize: 12.5, marginTop: 1 }}>{msg || 'Tıkla, ana ekranına uygulama gibi insin.'}</Text>
      </View>
      <Pressable disabled={busy} onPress={onPress} style={({ pressed }) => [{ backgroundColor: '#fff', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 16 }, (pressed || busy) && { opacity: 0.7 }]}>
        <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 14 }}>{busy ? '…' : 'İndir'}</Text>
      </Pressable>
      <Pressable onPress={() => setDismissed(true)} hitSlop={8} style={{ marginLeft: 2 }}>
        <Ionicons name="close" size={16} color="#ffffffaa" />
      </Pressable>
    </View>
  );
}
