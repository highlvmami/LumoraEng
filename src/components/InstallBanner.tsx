import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { APK_URL, downloadApk, isAndroid, isIOS, isStandalone, isWeb, useInstall } from '@/lib/pwa';
import { useApp } from '@/store/AppStore';

// Ana sayfadaki "mobil uygulama olarak indir" afişi.
// Android: gerçek uygulama dosyasını (APK) indirir.
// iPhone: Apple izin vermediği için "Ana Ekrana Ekle" yolu gösterilir.
// Masaüstü: tarayıcının PWA kurulum penceresini açar.
export function InstallBanner() {
  const { colors } = useApp();
  const { requestInstall } = useInstall();
  const [msg, setMsg] = useState('');
  const [dismissed, setDismissed] = useState(false);

  if (!isWeb() || isStandalone() || dismissed) return null;

  const android = isAndroid();
  const ios = isIOS();

  const onPress = async () => {
    if (android) {
      downloadApk();
      setMsg('İndirme başladı. Bitince dosyaya dokun → "Yükle".');
      return;
    }
    if (ios) {
      setMsg("iPhone'da: alttaki Paylaş ↑ → “Ana Ekrana Ekle”.");
      return;
    }
    // Masaüstü: tarayıcı kurulumu
    const r = await requestInstall();
    if (r === 'accepted') setMsg('Eklendi! 🎉');
    else if (r === 'pending') setMsg('Kurulum hazırlanıyor… pencere birazdan açılır.');
    else if (r === 'dismissed') setMsg('İptal edildi.');
    else setMsg('Telefonda açarsan uygulama olarak indirebilirsin.');
  };

  const sub = android
    ? 'Android için gerçek uygulama (APK). Dokun, insin.'
    : ios
      ? "iPhone: Paylaş → Ana Ekrana Ekle ile ekle."
      : 'Tıkla, ana ekranına uygulama gibi insin.';

  const btnLabel = ios ? 'Nasıl?' : 'İndir';

  return (
    <View style={{ backgroundColor: colors.primary, borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Text style={{ fontSize: 26 }}>📲</Text>
      <View style={{ flex: 1 }}>
        <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15 }}>Mobil uygulama olarak indir</Text>
        <Text style={{ color: '#ffffffcc', fontSize: 12.5, marginTop: 1 }}>{msg || sub}</Text>
      </View>
      <Pressable onPress={onPress} style={({ pressed }) => [{ backgroundColor: '#fff', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 16 }, pressed && { opacity: 0.8 }]}>
        <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 14 }}>{btnLabel}</Text>
      </Pressable>
      <Pressable onPress={() => setDismissed(true)} hitSlop={8} style={{ marginLeft: 2 }}>
        <Ionicons name="close" size={16} color="#ffffffaa" />
      </Pressable>
    </View>
  );
}

// Doğrudan indirme bağlantısı gerekirse kullanılabilir.
export const APK_DOWNLOAD_URL = APK_URL;
