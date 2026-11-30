import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useColorScheme } from 'react-native';
import { Level, LEVELS } from '@/data/words';
import { CardState, review } from '@/lib/srs';
import { dark, light, Palette } from '@/theme';

export type ThemePref = 'system' | 'light' | 'dark';
export type TestResult = { topic: string; score: number; total: number; at: number };

type Persisted = {
  v: 1;
  cards: Record<number, CardState>;
  theme: ThemePref;
  levels: Level[];
  tests: TestResult[];
  activity: Record<string, number>; // 'YYYY-MM-DD' -> o gün yapılan tekrar sayısı
};

const KEY = 'lumoraeng/state/v1';
const initial: Persisted = { v: 1, cards: {}, theme: 'system', levels: ['A1', 'A2'], tests: [], activity: {} };

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

type Ctx = Persisted & {
  ready: boolean;
  colors: Palette;
  isDark: boolean;
  answer: (id: number, knew: boolean) => void;
  setTheme: (t: ThemePref) => void;
  setLevels: (l: Level[]) => void;
  addTest: (r: TestResult) => void;
  reset: () => void;
};

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Persisted>(initial);
  const [ready, setReady] = useState(false);
  const scheme = useColorScheme();
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((s) => {
        if (s) setState({ ...initial, ...JSON.parse(s) });
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  // K2: tüm ilerleme cihazda saklanır, internet gerekmez
  useEffect(() => {
    if (!ready) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
    }, 300);
  }, [state, ready]);

  const answer = useCallback((id: number, knew: boolean) => {
    setState((s) => {
      const today = dayKey();
      return {
        ...s,
        cards: { ...s.cards, [id]: review(s.cards[id], knew) },
        activity: { ...s.activity, [today]: (s.activity[today] ?? 0) + 1 },
      };
    });
  }, []);

  const isDark = state.theme === 'dark' || (state.theme === 'system' && scheme === 'dark');

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      ready,
      isDark,
      colors: isDark ? dark : light,
      answer,
      setTheme: (theme) => setState((s) => ({ ...s, theme })),
      setLevels: (levels) =>
        setState((s) => ({ ...s, levels: levels.length ? LEVELS.filter((l) => levels.includes(l)) : s.levels })),
      addTest: (r) => setState((s) => ({ ...s, tests: [...s.tests, r] })),
      reset: () => setState((s) => ({ ...initial, theme: s.theme })),
    }),
    [state, ready, isDark, answer],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const c = useContext(AppContext);
  if (!c) throw new Error('useApp must be used inside AppProvider');
  return c;
}
