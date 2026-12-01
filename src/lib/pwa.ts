import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

// PWA "uygulama olarak ekle" desteği (yalnızca web).
let deferred: any = null;
// Kullanıcı etkinliği henüz yetmediğinde tarayıcı beforeinstallprompt'u geç
// gönderebilir; kullanıcı butona bu olaydan önce bastıysa olay gelir gelmez
// kurulumu kendiliğinden açmak için bir bekleyen istek tutarız.
let pendingAutoPrompt = false;
const autoListeners = new Set<() => void>();

if (Platform.OS === 'web' && typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: any) => {
    e.preventDefault();
    deferred = e;
    autoListeners.forEach((fn) => fn());
  });
}

export function isWeb() {
  return Platform.OS === 'web' && typeof window !== 'undefined';
}

export function isStandalone() {
  if (!isWeb()) return false;
  try {
    return window.matchMedia?.('(display-mode: standalone)').matches || (navigator as any).standalone === true;
  } catch {
    return false;
  }
}

export function isIOS() {
  if (!isWeb() || typeof navigator === 'undefined') return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent) && !(window as any).MSStream;
}

export function isAndroid() {
  if (!isWeb() || typeof navigator === 'undefined') return false;
  return /android/i.test(navigator.userAgent);
}

// Sitede barındırılan gerçek uygulama dosyası (APK) — İndir tuşu bunu indirir.
export const APK_URL = '/LumoraEng.apk';

export function downloadApk() {
  if (typeof document === 'undefined') return;
  try {
    const a = document.createElement('a');
    a.href = APK_URL;
    a.setAttribute('download', 'LumoraEng.apk');
    document.body.appendChild(a);
    a.click();
    a.remove();
  } catch {
    try { window.location.href = APK_URL; } catch {}
  }
}

async function firePrompt(setAvailable: (v: boolean) => void): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  if (!deferred) return 'unavailable';
  try {
    deferred.prompt();
    const res = await deferred.userChoice;
    deferred = null;
    setAvailable(false);
    return res?.outcome === 'accepted' ? 'accepted' : 'dismissed';
  } catch {
    return 'dismissed';
  }
}

export function useInstall() {
  const [available, setAvailable] = useState(!!deferred);
  const setAvail = useRef(setAvailable);
  setAvail.current = setAvailable;

  useEffect(() => {
    if (!isWeb()) return;
    const onPrompt = (e: any) => { e.preventDefault(); deferred = e; setAvail.current(true); };
    const onInstalled = () => { deferred = null; pendingAutoPrompt = false; setAvail.current(false); };
    // beforeinstallprompt gelince, kullanıcı daha önce bastıysa otomatik aç
    const onAuto = () => {
      setAvail.current(true);
      if (pendingAutoPrompt) { pendingAutoPrompt = false; firePrompt(setAvail.current); }
    };
    autoListeners.add(onAuto);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      autoListeners.delete(onAuto);
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const promptInstall = () => firePrompt(setAvail.current);

  // Butona basınca: hazırsa hemen aç; değilse hazır olunca otomatik açılması için işaretle.
  const requestInstall = async (): Promise<'accepted' | 'dismissed' | 'unavailable' | 'pending'> => {
    if (deferred) return firePrompt(setAvail.current);
    pendingAutoPrompt = true;
    return 'pending';
  };

  return { available, promptInstall, requestInstall };
}
