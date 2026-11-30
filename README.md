# LumoraEng

Oxford 3000 kelime listesiyle İngilizce öğrenmek için kişisel mobil uygulama.
Expo (React Native) ile yazıldı: iPhone ve Android'de çalışır, web'de de açılır.

## Özellikler (Faz 0 + Faz 1)

- **Kelime kartları:** Seviye aralığı (A1–B2) seç, kartları kaydır. Sağa kaydır = *Biliyorum*, sola kaydır = *Tekrar et*. Karta dokununca Türkçe anlamı ve örnek cümle görünür.
- **Aralıklı tekrar:** Bilinen kelimeler 1, 3, ~7… gün sonra; "Tekrar" denen kelimeler 10 dakika sonra tekrar gelir.
- **Dersler:** Kelimeler konulara ayrılmıştır (Yiyecek, Seyahat, Duygular…). Her konuda 15 kelimelik dersler ve 10 soruluk konu testi var.
- **İlerleme:** Öğrenilen kelime sayısı ve seviye bazlı yüzde.
- **Karanlık mod** ve **çevrimdışı** çalışma (ilerleme telefonda saklanır).

## Telefonda çalıştırma

```bash
npm install
npx expo start
```

Telefona **Expo Go** uygulamasını kur, terminalde çıkan QR kodu okut.

## Kelime verisi

- Kaynak: `data/source/oxford3000_tr.xlsx`
- Örnek cümleler ve konular: `data/examples/*.tsv` (`id|konu|İngilizce|Türkçe`)
- Veriyi yeniden üretmek için: `npm run data`
