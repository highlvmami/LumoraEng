// M3: Rozetler — her biri mevcut duruma göre kazanılmış sayılır (ayrı kayıt gerekmez)
import { CardState, isLearned } from '@/lib/srs';
import { TestResult } from '@/store/AppStore';

export type BadgeInput = {
  cards: Record<number, CardState>;
  tests: TestResult[];
  bestStreak: number;
  totalXp: number;
  activeDays: number;
};

export type Badge = {
  id: string; emoji: string; title: string; desc: string;
  earned: (s: BadgeInput) => boolean;
  progress: (s: BadgeInput) => number; // 0..1
};

const learnedCount = (s: BadgeInput) => Object.values(s.cards).filter(isLearned).length;
const perfectTests = (s: BadgeInput) => s.tests.filter((t) => t.score === t.total).length;
const ratio = (v: number, target: number) => Math.max(0, Math.min(1, v / target));

export const BADGES: Badge[] = [
  { id: 'first', emoji: '🌱', title: 'İlk Adım', desc: 'İlk kelimeni öğren', earned: (s) => learnedCount(s) >= 1, progress: (s) => ratio(learnedCount(s), 1) },
  { id: 'w50', emoji: '📗', title: '50 Kelime', desc: '50 kelime öğren', earned: (s) => learnedCount(s) >= 50, progress: (s) => ratio(learnedCount(s), 50) },
  { id: 'w250', emoji: '📚', title: '250 Kelime', desc: '250 kelime öğren', earned: (s) => learnedCount(s) >= 250, progress: (s) => ratio(learnedCount(s), 250) },
  { id: 'w1000', emoji: '🧠', title: 'Kelime Avcısı', desc: '1000 kelime öğren', earned: (s) => learnedCount(s) >= 1000, progress: (s) => ratio(learnedCount(s), 1000) },
  { id: 's3', emoji: '🔥', title: '3 Gün Seri', desc: '3 gün üst üste çalış', earned: (s) => s.bestStreak >= 3, progress: (s) => ratio(s.bestStreak, 3) },
  { id: 's7', emoji: '⚡', title: 'Haftalık', desc: '7 gün seri yap', earned: (s) => s.bestStreak >= 7, progress: (s) => ratio(s.bestStreak, 7) },
  { id: 's30', emoji: '🏆', title: 'Azimli', desc: '30 gün seri yap', earned: (s) => s.bestStreak >= 30, progress: (s) => ratio(s.bestStreak, 30) },
  { id: 'perfect', emoji: '🎯', title: 'Kusursuz', desc: 'Bir testten tam puan al', earned: (s) => perfectTests(s) >= 1, progress: (s) => ratio(perfectTests(s), 1) },
  { id: 'perfect10', emoji: '💎', title: 'Nişancı', desc: '10 testten tam puan al', earned: (s) => perfectTests(s) >= 10, progress: (s) => ratio(perfectTests(s), 10) },
  { id: 'xp1000', emoji: '⭐', title: 'Yıldız', desc: '1000 XP topla', earned: (s) => s.totalXp >= 1000, progress: (s) => ratio(s.totalXp, 1000) },
  { id: 'days30', emoji: '📅', title: 'Sadık', desc: '30 farklı gün çalış', earned: (s) => s.activeDays >= 30, progress: (s) => ratio(s.activeDays, 30) },
];
