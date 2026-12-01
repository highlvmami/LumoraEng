// Expo web çıktısı 'single' (SPA) modunda +html.tsx'i kullanmıyor; bu yüzden
// PWA etiketleri statik index.html'e girmiyor. PWABuilder/TWA ve tarayıcı
// kurulumu statik manifesti güvenilir bulsun diye build sonrası enjekte ederiz.
import fs from 'node:fs';
import path from 'node:path';

// Güvenlik: /.well-known/assetlinks.json (TWA doğrulaması) dist'te yoksa public'ten kopyala.
try {
  const dst = path.join(process.cwd(), 'dist', '.well-known', 'assetlinks.json');
  const src = path.join(process.cwd(), 'public', '.well-known', 'assetlinks.json');
  if (!fs.existsSync(dst) && fs.existsSync(src)) {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
    console.log('[patch-pwa] assetlinks.json dist’e kopyalandı');
  }
} catch (e) {
  console.error('[patch-pwa] assetlinks kopyalanamadı:', e?.message);
}

const file = path.join(process.cwd(), 'dist', 'index.html');
if (!fs.existsSync(file)) {
  console.error('[patch-pwa] dist/index.html yok, atlanıyor');
  process.exit(0);
}

let html = fs.readFileSync(file, 'utf8');

if (html.includes('rel="manifest"')) {
  console.log('[patch-pwa] manifest zaten var, atlanıyor');
  process.exit(0);
}

const inject = `
    <link rel="manifest" href="/manifest.json" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="LumoraEng" />
    <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
    <script>if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}</script>
  </head>`;

html = html.replace('</head>', inject);
// lang="en" -> "tr"
html = html.replace('<html lang="en">', '<html lang="tr">');

fs.writeFileSync(file, html);
console.log('[patch-pwa] PWA etiketleri index.html’e eklendi');
