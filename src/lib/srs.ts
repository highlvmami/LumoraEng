// O1: Aralıklı tekrar (SM-2'nin sadeleştirilmiş hâli)
export type CardState = {
  reps: number; // art arda "Biliyorum" sayısı
  ease: number; // kolaylık katsayısı
  interval: number; // gün
  due: number; // bir sonraki tekrar zamanı (ms)
  lapses: number; // unutma sayısı
  seen: number; // son görülme (ms)
};

const MIN = 60 * 1000;
const DAY = 24 * 60 * MIN;

export function review(prev: CardState | undefined, knew: boolean, now = Date.now()): CardState {
  const c = prev ?? { reps: 0, ease: 2.5, interval: 0, due: 0, lapses: 0, seen: 0 };
  if (knew) {
    const reps = c.reps + 1;
    const interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(Math.max(c.interval, 1) * c.ease);
    return { reps, ease: Math.min(3, c.ease + 0.05), interval, due: now + interval * DAY, lapses: c.lapses, seen: now };
  }
  return {
    reps: 0,
    ease: Math.max(1.3, c.ease - 0.2),
    interval: 0,
    due: now + 10 * MIN,
    lapses: c.lapses + (c.reps > 0 ? 1 : 0),
    seen: now,
  };
}

export const isLearned = (c?: CardState) => !!c && c.reps > 0;
export const isDue = (c: CardState | undefined, now = Date.now()) => !!c && c.due <= now;

export function intervalLabel(c?: CardState) {
  if (!c) return 'Yeni';
  if (c.reps === 0) return '10 dk sonra';
  return c.interval === 1 ? 'Yarın' : `${c.interval} gün sonra`;
}
