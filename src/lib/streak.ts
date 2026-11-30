// Streak ve streak dondurma (M4)
// Bir gün, günlük hedef tamamlanınca "çalışılmış" sayılır. Dondurulan günler zinciri bozmaz.

export const MAX_FREEZES = 3;
export const FREEZE_EVERY = 7; // her 7 günlük seride 1 dondurma hakkı kazanılır

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function addDays(key: string, n: number) {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + n);
  return dayKey(dt);
}

type Input = { activity: Record<string, number>; frozen: string[]; dailyGoal: number };

export const goalMet = (s: Input, day: string) => (s.activity[day] ?? 0) >= s.dailyGoal;

/** Bugünden geriye doğru kesintisiz seri. Bugün henüz tamamlanmadıysa seri bozulmaz. */
export function currentStreak(s: Input, today = dayKey()) {
  let n = goalMet(s, today) ? 1 : 0;
  let day = addDays(today, -1);
  for (let i = 0; i < 3650; i++) {
    if (goalMet(s, day)) n++;
    else if (!s.frozen.includes(day)) break;
    day = addDays(day, -1);
  }
  return n;
}

export function bestStreak(s: Input) {
  const days = Object.keys(s.activity).filter((d) => goalMet(s, d)).concat(s.frozen).sort();
  let best = 0;
  let run = 0;
  let prev = '';
  for (const d of Array.from(new Set(days))) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    if (goalMet(s, d)) best = Math.max(best, run);
    prev = d;
  }
  return best;
}

/**
 * Uygulama açıldığında kaçırılan günleri dondurma hakkıyla kapatır.
 * Kaçırılan gün sayısı haktan fazlaysa hak harcanmaz (seri zaten kopmuştur).
 */
export function applyFreezes(s: Input & { freezes: number }, today = dayKey()) {
  const metDays = Object.keys(s.activity).filter((d) => goalMet(s, d) && d < today).sort();
  const last = [metDays[metDays.length - 1], ...s.frozen].filter(Boolean).sort().pop();
  if (!last) return null;
  const missed: string[] = [];
  for (let d = addDays(last, 1); d < today; d = addDays(d, 1)) missed.push(d);
  if (!missed.length || missed.length > s.freezes) return null;
  return { frozen: [...s.frozen, ...missed], freezes: s.freezes - missed.length };
}

export function lastNDays(n: number, today = dayKey()) {
  return Array.from({ length: n }, (_, i) => addDays(today, i - n + 1));
}
