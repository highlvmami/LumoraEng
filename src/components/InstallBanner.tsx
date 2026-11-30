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
  const { available, promptInstall } = useInstall();
  const [msg, setMsg] = useState('');
  const [dismissed, setDismissed] = useState(false);

  if (!isWeb() || isStandalone() || dismissed) return null;

  const onPress = async () => {
    if (available) {
      const r = await promptInstall();
      if (r === 'accepted') setMsg('Eklendi! Ana ekranından açabilirsin 🎉');
      else if (r === 'dismissed') setMsg('Kurulumu iptal ettin.');
      else setMsg('Şu an kurulum başlatılamadı, birazdan tekrar dene.');
      return;
    }
    if (isIOS()) {
      setMsg("iPhone'da tarayıcı tek tık kuruluma izin vermiyor. Alttaki Paylaş → “Ana Ekrana Ekle” ile eklersin.");
      return;
    }
    setMsg('Kurulum butonu için siteyi uygulama adresinden (https) aç, sonra tekrar dokun.');
  };

  return (
    <View style={{ backgroundColor: colors.primary, borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Text style={{ fontSize: 26 }}>📲</Text>
      <View style={{ flex: 1 }}>
        <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15 }}>Mobil uygulama olarak indir</Text>
        <Text style={{ color: '#ffffffcc', fontSize: 12.5, marginTop: 1 }}>{msg || 'Tıkla, ana ekranına uygulama gibi insin.'}</Text>
      </View>
      <Pressable onPress={onPress} style={({ pressed }) => [{ backgroundColor: '#fff', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 16 }, pressed && { opacity: 0.85 }]}>
        <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 14 }}>İndir</Text>
      </Pressable>
      <Pressable onPress={() => setDismissed(true)} hitSlop={8} style={{ marginLeft: 2 }}>
        <Ionicons name="close" size={16} color="#ffffffaa" />
      </Pressable>
    </View>
  );
}
