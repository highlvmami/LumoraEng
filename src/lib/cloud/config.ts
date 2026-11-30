// K6 — Bulut senkron ayarı.
// Supabase projeni açtıktan sonra aşağıdaki iki değeri doldur:
//   Supabase panel > Project Settings > API
//   - Project URL  -> SUPABASE_URL
//   - anon public  -> SUPABASE_ANON_KEY  (gizli "service_role" anahtarını DEĞİL)
// Bu iki alan boş kaldığı sürece uygulama tamamen çevrimdışı çalışır ve
// "Hesap & senkron" ekranı kurulum talimatını gösterir.

export const SUPABASE_URL = '';
export const SUPABASE_ANON_KEY = '';

export const cloudEnabled = SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0;
