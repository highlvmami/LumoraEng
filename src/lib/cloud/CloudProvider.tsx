import type { Session } from '@supabase/supabase-js';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useApp } from '@/store/AppStore';
import { cloudEnabled } from './config';
import { pullBackup, pushBackup, supabase } from './supabase';

type SyncState = 'idle' | 'syncing' | 'ok' | 'error';

type CloudCtx = {
  enabled: boolean;
  session: Session | null;
  email: string | null;
  autoSync: boolean;
  setAutoSync: (v: boolean) => void;
  syncState: SyncState;
  lastSyncAt: number | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<{ needsConfirm: boolean; alreadyRegistered: boolean }>;
  signOut: () => Promise<void>;
  pushNow: () => Promise<void>;
  pullNow: () => Promise<boolean>; // true = veri bulundu ve yüklendi
};

const Ctx = createContext<CloudCtx | null>(null);

export function CloudProvider({ children }: { children: React.ReactNode }) {
  const { exportBackup, importBackup } = useApp();
  const [session, setSession] = useState<Session | null>(null);
  const [autoSync, setAutoSync] = useState(false);
  const [syncState, setSyncState] = useState<SyncState>('idle');
  const [lastSyncAt, setLastSyncAt] = useState<number | null>(null);
  const pushTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPushed = useRef<string>('');

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  const pushNow = async () => {
    setSyncState('syncing');
    try {
      const code = exportBackup();
      await pushBackup(code);
      lastPushed.current = code;
      setLastSyncAt(Date.now());
      setSyncState('ok');
    } catch (e) {
      setSyncState('error');
      throw e;
    }
  };

  const pullNow = async () => {
    setSyncState('syncing');
    try {
      const remote = await pullBackup();
      if (!remote) { setSyncState('ok'); return false; }
      importBackup(remote.code);
      lastPushed.current = remote.code;
      setLastSyncAt(Date.now());
      setSyncState('ok');
      return true;
    } catch (e) {
      setSyncState('error');
      throw e;
    }
  };

  // Otomatik senkron: oturum açıkken, yerel değişiklikten 3 sn sonra buluta yaz.
  const signature = session ? exportBackup() : '';
  useEffect(() => {
    if (!autoSync || !session || !signature) return;
    if (signature === lastPushed.current) return;
    if (pushTimer.current) clearTimeout(pushTimer.current);
    pushTimer.current = setTimeout(() => { pushNow().catch(() => {}); }, 3000);
    return () => { if (pushTimer.current) clearTimeout(pushTimer.current); };
  }, [signature, autoSync, session]);

  const signIn = async (email: string, password: string) => {
    if (!supabase) throw new Error('cloud-off');
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) throw error;
  };

  const signUp = async (email: string, password: string) => {
    if (!supabase) throw new Error('cloud-off');
    const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
    if (error) throw error;
    // Supabase, var olan bir e-postayla kayıtta (hesap sızıntısını önlemek için)
    // sahte bir "başarı" döndürür: user gelir ama identities boş olur.
    const alreadyRegistered = !!data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0;
    return { needsConfirm: !data.session && !alreadyRegistered, alreadyRegistered };
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const value: CloudCtx = {
    enabled: cloudEnabled,
    session,
    email: session?.user?.email ?? null,
    autoSync,
    setAutoSync,
    syncState,
    lastSyncAt,
    signIn,
    signUp,
    signOut,
    pushNow,
    pullNow,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCloud() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCloud must be used inside CloudProvider');
  return c;
}
