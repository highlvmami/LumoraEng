import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useColorScheme } from 'react-native';
import { Level, LEVELS, Word, WORDS } from '@/data/words';
import { CardState, review } from '@/lib/srs';
import { applyFreezes, currentStreak, dayKey, FREEZE_EVERY, MAX_FREEZES } from '@/lib/streak';
import { XP } from '@/lib/xp';
import { decodeBackup, encodeBackup } from '@/lib/backup';
import { dark, light, Palette } from '@/theme';

export type ThemePref = 'system' | 'light' | 'dark';
export type TestResult = { topic: string; score: number; total: number; at: number };
export type Placement = { level: Level; scores: Record<Level, number>; at: number };

type Persisted = {
  v: 1;
  cards: Record<number, CardState>;
  theme: ThemePref;
  levels: Level[];
  tests: TestResult[];
  activity: Record<string, number>; // 'YYYY-MM-DD' -> o gün yapılan tekrar sayısı
  dailyGoal: number; // M1: günlük kart hedefi
  freezes: number; // M4: kalan streak dondurma hakkı
  frozen: string[]; // dondurmayla kurtarılan günler
  freezeAwardedAt: string[]; // hak kazanılan günler (aynı gün iki kez verilmesin)
  placement: Placement | null; // O10: seviye testi sonucu
  totalXp: number; // M2
  reminder: { on: boolean; hour: number; minute: number }; // M6
  custom: Word[]; // K3: kullanıcının eklediği kelimeler
  grammarRead: string[]; // okunan konu anlatımı dersleri
  profileName: string; // kullanıcının adı (hoş geldin ekranı)
};

const KEY = 'lumoraeng/state/v1';
const initial: Persisted = {
  v: 1, cards: {}, theme: 'system', levels: ['A1', 'A2'], tests: [], activity: {},
  dailyGoal: 20, freezes: 1, frozen: [], freezeAwardedAt: [], placement: null, totalXp: 0,
  reminder: { on: false, hour: 20, minute: 0 }, custom: [], grammarRead: [], profileName: '',
};

export { dayKey };

// Günlük hedef tamamlandığında, seri 7'nin katına ulaştıysa dondurma hakkı ver
function withActivity(s: Persisted, n: number): Persisted {
  const today = dayKey();
  const next = { ...s, activity: { ...s.activity, [today]: (s.activity[today] ?? 0) + n } };
  const streak = currentStreak(next, today);
  const justMetGoal = (s.activity[today] ?? 0) < s.dailyGoal && next.activity[today] >= s.dailyGoal;
  if (justMetGoal) {
    next.totalXp = s.totalXp + XP.goal;
    if (streak > 0 && streak % FREEZE_EVERY === 0 && !s.freezeAwardedAt.includes(today)) {
      next.freezes = Math.min(MAX_FREEZES, s.freezes + 1);
      next.freezeAwardedAt = [...s.freezeAwardedAt, today];
    }
  }
  return next;
}

type Ctx = Persisted & {
  ready: boolean;
  colors: Palette;
  isDark: boolean;
  answer: (id: number, knew: boolean) => void;
  addActivity: (n: number) => void;
  setDailyGoal: (n: number) => void;
  setPlacement: (p: Placement, markKnown: Level[]) => void;
  streak: number;
  todayCount: number;
  setTheme: (t: ThemePref) => void;
  setLevels: (l: Level[]) => void;
  addTest: (r: TestResult) => void;
  addXp: (n: number) => void;
  setReminder: (r: { on: boolean; hour: number; minute: number }) => void;
  allWords: Word[];
  addWord: (w: Omit<Word, 'id'>) => void;
  removeWord: (id: number) => void;
  exportBackup: () => string;
  importBackup: (code: string) => void;
  markGrammarRead: (id: string) => void;
  toggleGrammarRead: (id: string) => void;
  setProfileName: (name: string) => void;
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
        const loaded: Persisted = s ? { ...initial, ...JSON.parse(s) } : initial;
        const fix = applyFreezes(loaded);
        setState(fix ? { ...loaded, ...fix } : loaded);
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
      const prev = s.cards[id];
      const nextCard = review(prev, knew);
      let gain = 0;
      if (knew) gain += XP.know;
      if (knew && (!prev || prev.reps === 0) && nextCard.reps > 0) gain += XP.newWord; // ilk kez öğrenildi
      return withActivity({ ...s, cards: { ...s.cards, [id]: nextCard }, totalXp: s.totalXp + gain }, 1);
    });
  }, []);
  const addXp = useCallback((n: number) => setState((s) => ({ ...s, totalXp: s.totalXp + n })), []);

  const isDark = state.theme === 'dark' || (state.theme === 'system' && scheme === 'dark');

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      ready,
      streak: currentStreak(state),
      todayCount: state.activity[dayKey()] ?? 0,
      addActivity: (n) => setState((s) => withActivity(s, n)),
      addXp,
      setReminder: (reminder) => setState((s) => ({ ...s, reminder })),
      setDailyGoal: (dailyGoal) => setState((s) => ({ ...s, dailyGoal })),
      setPlacement: (placement, markKnown) =>
        setState((s) => {
          // Geçilen seviyelerdeki kelimeler "öğrenildi" sayılır; tekrarları 10-40 güne yayılır
          const cards = { ...s.cards };
          const now = Date.now();
          for (const w of WORDS) {
            if (!markKnown.includes(w.l) || cards[w.id]) continue;
            const interval = 10 + Math.floor(Math.random() * 30);
            cards[w.id] = { reps: 2, ease: 2.5, interval, due: now + interval * 86400000, lapses: 0, seen: now };
          }
          return { ...s, placement, cards, levels: [placement.level] };
        }),
      isDark,
      colors: isDark ? dark : light,
      answer,
      setTheme: (theme) => setState((s) => ({ ...s, theme })),
      setLevels: (levels) =>
        setState((s) => ({ ...s, levels: levels.length ? LEVELS.filter((l) => levels.includes(l)) : s.levels })),
      addTest: (r) => setState((s) => ({ ...s, tests: [...s.tests, r] })),
      allWords: state.custom.length ? [...WORDS, ...state.custom] : WORDS,
      addWord: (w) => setState((s) => ({ ...s, custom: [...s.custom, { ...w, id: Date.now() }] })),
      removeWord: (id) =>
        setState((s) => {
          const cards = { ...s.cards };
          delete cards[id];
          return { ...s, custom: s.custom.filter((w) => w.id !== id), cards };
        }),
      markGrammarRead: (id) =>
        setState((s) => (s.grammarRead.includes(id) ? s : { ...s, grammarRead: [...s.grammarRead, id] })),
      toggleGrammarRead: (id) =>
        setState((s) =>
          s.grammarRead.includes(id)
            ? { ...s, grammarRead: s.grammarRead.filter((g) => g !== id) }
            : { ...s, grammarRead: [...s.grammarRead, id] },
        ),
      setProfileName: (profileName) => setState((s) => ({ ...s, profileName })),
      exportBackup: () => encodeBackup(state),
      importBackup: (code) => {
        const parsed = decodeBackup(code) as Persisted; // geçersizse hata fırlatır
        const merged = { ...initial, ...parsed };
        const fix = applyFreezes(merged);
        setState(fix ? { ...merged, ...fix } : merged);
      },
      reset: () => setState((s) => ({ ...initial, theme: s.theme, custom: s.custom, profileName: s.profileName })),
    }),
    [state, ready, isDark, answer, addXp],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const c = useContext(AppContext);
  if (!c) throw new Error('useApp must be used inside AppProvider');
  return c;
}
