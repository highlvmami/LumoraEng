import { Word, WORDS } from '@/data/words';
import { dayKey } from '@/lib/streak';

// M7: Günün kelimesi — tarihe göre belirlenir, gün boyu aynı kalır
export function wordOfDay(levels: string[], day = dayKey()): Word {
  const pool = WORDS.filter((w) => levels.includes(w.l) && w.ex);
  const list = pool.length ? pool : WORDS;
  let h = 0;
  for (const c of day) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return list[h % list.length];
}
