import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

// PWA "uygulama olarak ekle" desteği (yalnızca web).
let deferred: any = null;
if (Platform.OS === 'web' && typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: any) => {
    e.preventDefault();
    deferred = e;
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

export function useInstall() {
  const [available, setAvailable] = useState(!!deferred);
  useEffect(() => {
    if (!isWeb()) return;
    const onPrompt = (e: any) => { e.preventDefault(); deferred = e; setAvailable(true); };
    const onInstalled = () => { deferred = null; setAvailable(false); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const promptInstall = async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferred) return 'unavailable';
    deferred.prompt();
    try {
      const res = await deferred.userChoice;
      deferred = null;
      setAvailable(false);
      return res?.outcome === 'accepted' ? 'accepted' : 'dismissed';
    } catch {
      return 'dismissed';
    }
  };

  return { available, promptInstall };
}
