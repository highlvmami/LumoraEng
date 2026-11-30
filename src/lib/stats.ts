import { CardState, isLearned } from '@/lib/srs';
import { TOPICS } from '@/data/topics';
import { Word, WORDS } from '@/data/words';
import { addDays, dayKey } from '@/lib/streak';
import { TestResult } from '@/store/AppStore';

// S2: Konu bazlı güçlü/zayıf — öğrenilme oranı + test ortalaması birleşik skoru
export function topicStats(cards: Record<number, CardState>, tests: TestResult[], words: Word[] = WORDS) {
  return TOPICS.map((t) => {
    const ws = words.filter((w) => w.t === t.id);
    if (!ws.length) return null;
    const learned = ws.filter((w) => isLearned(cards[w.id])).length;
    const learnRate = learned / ws.length;
    const tt = tests.filter((r) => r.topic === t.id);
    const testAvg = tt.length ? tt.reduce((a, r) => a + r.score / r.total, 0) / tt.length : null;
    const score = testAvg === null ? learnRate : learnRate * 0.5 + testAvg * 0.5;
    return { topic: t, total: ws.length, learned, learnRate, testAvg, testCount: tt.length, score };
  }).filter(Boolean) as {
    topic: (typeof TOPICS)[number]; total: number; learned: number; learnRate: number;
    testAvg: number | null; testCount: number; score: number;
  }[];
}

// S4: Haftalık rapor — son 7 gün vs önceki 7 gün
export function weeklyReport(activity: Record<string, number>, today = dayKey()) {
  const sum = (from: number, to: number) => {
    let s = 0;
    for (let i = from; i < to; i++) s += activity[addDays(today, -i)] ?? 0;
    return s;
  };
  const thisWeek = sum(0, 7);
  const lastWeek = sum(7, 14);
  const activeThis = Array.from({ length: 7 }, (_, i) => (activity[addDays(today, -i)] ?? 0) > 0).filter(Boolean).length;
  const change = lastWeek === 0 ? (thisWeek > 0 ? 1 : 0) : (thisWeek - lastWeek) / lastWeek;
  return { thisWeek, lastWeek, activeDays: activeThis, change };
}

// Günlük çalışma serisi (son n gün) — grafik için
export function dailyActivitySeries(activity: Record<string, number>, n: number, today = dayKey()) {
  return Array.from({ length: n }, (_, i) => ({
    day: addDays(today, i - n + 1),
    count: activity[addDays(today, i - n + 1)] ?? 0,
  }));
}
