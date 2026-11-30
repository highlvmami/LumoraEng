import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_ANON_KEY, SUPABASE_URL, cloudEnabled } from './config';

// cloudEnabled false ise istemci oluşturulmaz; ekranlar kurulum talimatı gösterir.
export const supabase: SupabaseClient | null = cloudEnabled
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;

export const BACKUP_TABLE = 'backups';

// Buluttaki yedek satırı: { user_id, code, updated_at }
export type RemoteBackup = { code: string; updated_at: string };

export async function pushBackup(code: string): Promise<void> {
  if (!supabase) throw new Error('cloud-off');
  const { data: userRes } = await supabase.auth.getUser();
  const uid = userRes.user?.id;
  if (!uid) throw new Error('no-session');
  const { error } = await supabase
    .from(BACKUP_TABLE)
    .upsert({ user_id: uid, code, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
  if (error) throw error;
}

export async function pullBackup(): Promise<RemoteBackup | null> {
  if (!supabase) throw new Error('cloud-off');
  const { data: userRes } = await supabase.auth.getUser();
  const uid = userRes.user?.id;
  if (!uid) throw new Error('no-session');
  const { data, error } = await supabase
    .from(BACKUP_TABLE)
    .select('code, updated_at')
    .eq('user_id', uid)
    .maybeSingle();
  if (error) throw error;
  return data ?? null;
}
