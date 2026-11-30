import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { isIOS, isStandalone, isWeb, useInstall } from '@/lib/pwa';
import { useApp } from '@/store/AppStore';

// Ana sayfada görünen "tek tıkla uygulama olarak indir" afişi.
export function InstallBanner() {
  const { colors } = useApp();
  const { available, promptInstall } = useInstall();
  const [msg, setMsg] = useState('');
  const [dismissed, setDismissed] = useState(false);

  // Uygulama içinde (native) veya zaten kuruluysa gösterme.
  if (!isWeb() || isStandalone() || dismissed) return null;

  const ios = isIOS();

  const onInstall = async () => {
    const r = await promptInstall();
    if (r === 'accepted') setMsg('Eklendi! Ana ekranından açabilirsin 🎉');
    else if (r === 'dismissed') setMsg('İptal edildi.');
    else setMsg('');
  };

  // Android/masaüstü: tarayıcı kuruluma hazır → tek tık buton.
  if (available) {
    return (
      <View style={{ backgroundColor: colors.primary, borderRadius: 18, padding: 16, marginBottom: 4, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Text style={{ fontSize: 26 }}>📲</Text>
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15 }}>Uygulama olarak indir</Text>
          <Text style={{ color: '#ffffffcc', fontSize: 13, marginTop: 1 }}>{msg || 'Tek dokunuşla ana ekranına ekle.'}</Text>
        </View>
        <Pressable onPress={onInstall} style={{ backgroundColor: '#fff', borderRadius: 12, paddingVertical: 9, paddingHorizontal: 14 }}>
          <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 14 }}>İndir</Text>
        </Pressable>
      </View>
    );
  }

  // iOS (Safari): tek tık mümkün değil (Apple kısıtı) → kısa yönerge.
  if (ios) {
    return (
      <View style={{ backgroundColor: colors.card, borderRadius: 18, padding: 16, marginBottom: 4, borderWidth: 1, borderColor: colors.border }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Text style={{ fontSize: 22 }}>📲</Text>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 15, flex: 1 }}>Ana ekrana ekle</Text>
          <Pressable onPress={() => setDismissed(true)} hitSlop={10}><Ionicons name="close" size={18} color={colors.sub} /></Pressable>
        </View>
        <Text style={{ color: colors.sub, fontSize: 13.5, lineHeight: 20, marginTop: 8 }}>
          Safari'de alttaki <Text style={{ fontWeight: '700', color: colors.text }}>Paylaş</Text> → <Text style={{ fontWeight: '700', color: colors.text }}>Ana Ekrana Ekle</Text>. (iPhone'da Apple tek tık kuruluma izin vermiyor.)
        </Text>
      </View>
    );
  }

  // Diğer tarayıcılar / henüz hazır değilse (ör. HTTPS'ten açılmamış).
  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 18, padding: 16, marginBottom: 4, borderWidth: 1, borderColor: colors.border }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Text style={{ fontSize: 22 }}>📲</Text>
        <Text style={{ color: colors.text, fontWeight: '800', fontSize: 15, flex: 1 }}>Uygulama olarak ekle</Text>
        <Pressable onPress={() => setDismissed(true)} hitSlop={10}><Ionicons name="close" size={18} color={colors.sub} /></Pressable>
      </View>
      <Text style={{ color: colors.sub, fontSize: 13.5, lineHeight: 20, marginTop: 8 }}>
        Tarayıcı menüsünü aç (⋮) → <Text style={{ fontWeight: '700', color: colors.text }}>Uygulamayı yükle / Ana ekrana ekle</Text>. Buton çıkmıyorsa siteyi https linkinden açtığından emin ol.
      </Text>
    </View>
  );
}
