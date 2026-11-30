# Bulut senkron kurulumu (K6)

LumoraEng'de hesapla bulut senkronu **Supabase** üzerinden çalışır. Ücretsiz
kademe kişisel kullanım için fazlasıyla yeterli. Aşağıdaki adımları bir kez
yapman yeterli.

## 1. Supabase projesi aç

1. https://supabase.com adresine gir, ücretsiz hesap aç.
2. **New project** de. Bir isim ve güçlü bir veritabanı şifresi seç, bölge
   olarak sana yakın olanı (ör. Frankfurt) seç. Proje hazırlanması ~2 dk sürer.

## 2. Tabloyu oluştur

Sol menüden **SQL Editor**'ü aç, aşağıdaki SQL'i yapıştır ve **Run** de:

```sql
create table if not exists public.backups (
  user_id uuid primary key references auth.users on delete cascade,
  code text not null,
  updated_at timestamptz not null default now()
);

alter table public.backups enable row level security;

-- Herkes yalnızca kendi satırını görebilir/yazabilir
create policy "own backup - select" on public.backups
  for select using (auth.uid() = user_id);
create policy "own backup - insert" on public.backups
  for insert with check (auth.uid() = user_id);
create policy "own backup - update" on public.backups
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

## 3. Anahtarları al

Sol menüden **Project Settings > API** aç:

- **Project URL** → kopyala
- **Project API keys > anon public** → kopyala
  (⚠️ `service_role` anahtarını DEĞİL; o gizlidir, uygulamaya konmaz.)

## 4. Uygulamaya gir

`src/lib/cloud/config.ts` dosyasını aç ve iki satırı doldur:

```ts
export const SUPABASE_URL = 'https://xxxx.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOi...'; // anon public
```

Kaydet. Artık uygulamada **Ayarlar > Hesap ve bulut senkron** ekranı giriş
formu gösterir.

## 5. (İsteğe bağlı) E-posta onayını kapat

Hızlı test için e-posta onayını kapatabilirsin: **Authentication > Providers >
Email** altında "Confirm email" seçeneğini kapat. Açık kalırsa, hesap
oluşturduktan sonra e-postana gelen bağlantıyı onaylaman gerekir.

## Nasıl çalışır

- E-posta + şifre ile hesap açarsın.
- "Şimdi buluta yedekle" tüm ilerlemeni (kelimeler, kartlar, XP, seri, ayarlar)
  `backups` tablosundaki kendi satırına yazar.
- "Buluttan geri yükle" o satırı çeker ve bu cihaza uygular.
- "Otomatik senkron" açıkken her değişiklikten birkaç saniye sonra buluta yazılır.
- Her kullanıcı yalnızca kendi verisine erişir (Row Level Security ile güvence altında).

> Anahtarlar bu dosyada tutulur. `anon` anahtarı herkese açık olacak şekilde
> tasarlanmıştır; güvenlik RLS kurallarıyla sağlanır, bu yüzden uygulamaya
> konması normaldir.
