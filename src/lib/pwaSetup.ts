// SPA (output: 'single') modunda +html.tsx kullanılmadığı için PWA etiketlerini
// ve service worker'ı çalışma zamanında enjekte ederiz. Böylece tarayıcı
// uygulamayı "kurulabilir" sayar ve "İndir" butonu gerçekten çalışır.
export function setupPwa() {
  if (typeof document === 'undefined' || typeof navigator === 'undefined') return;

  const ensure = (selector: string, make: () => HTMLElement) => {
    if (!document.head.querySelector(selector)) document.head.appendChild(make());
  };

  ensure('link[rel="manifest"]', () => {
    const l = document.createElement('link');
    l.rel = 'manifest';
    l.href = '/manifest.json';
    return l;
  });

  ensure('link[rel="apple-touch-icon"]', () => {
    const l = document.createElement('link');
    l.rel = 'apple-touch-icon';
    l.href = '/icons/apple-touch-icon.png';
    return l;
  });

  const metas: [string, string][] = [
    ['mobile-web-app-capable', 'yes'],
    ['apple-mobile-web-app-capable', 'yes'],
    ['apple-mobile-web-app-status-bar-style', 'black-translucent'],
    ['apple-mobile-web-app-title', 'LumoraEng'],
  ];
  for (const [name, content] of metas) {
    ensure(`meta[name="${name}"]`, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', name);
      m.setAttribute('content', content);
      return m;
    });
  }

  if ('serviceWorker' in navigator) {
    // Sayfa yüklendikten sonra kaydet (kurulabilirlik + çevrimdışı)
    const reg = () => navigator.serviceWorker.register('/sw.js').catch(() => {});
    if (document.readyState === 'complete') reg();
    else window.addEventListener('load', reg, { once: true });
  }
}
