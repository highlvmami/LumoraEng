import { WORDS } from '@/data/words';

// Örnek cümlelerdeki kelimelere dokununca anlam göstermek için
// kelime -> Türkçe anlam sözlüğü (Oxford 3000'den).
const map = new Map<string, string>();
for (const w of WORDS) {
  const key = w.w.toLowerCase();
  if (!map.has(key) && w.tr) map.set(key, w.tr);
}

// Basit düzensiz/çekim normalizasyonu: bulunamazsa köke inmeyi dene.
function stems(word: string): string[] {
  const w = word.toLowerCase();
  const out = [w];
  if (w.endsWith('ies')) out.push(w.slice(0, -3) + 'y');
  if (w.endsWith('es')) out.push(w.slice(0, -2));
  if (w.endsWith('s') && w.length > 3) out.push(w.slice(0, -1));
  if (w.endsWith('ing')) { out.push(w.slice(0, -3)); out.push(w.slice(0, -3) + 'e'); }
  if (w.endsWith('ied')) out.push(w.slice(0, -3) + 'y');
  if (w.endsWith('ed')) { out.push(w.slice(0, -2)); out.push(w.slice(0, -1)); }
  return out;
}

const IRREGULAR: Record<string, string> = {
  am: 'olmak', is: 'olmak', are: 'olmak', was: 'idi', were: 'idiler', been: 'olmuş', be: 'olmak',
  went: 'gitti', gone: 'gitmiş', saw: 'gördü', seen: 'görülmüş', had: 'sahipti', got: 'aldı/oldu',
  did: 'yaptı', done: 'yapılmış', made: 'yaptı', bought: 'satın aldı', said: 'söyledi',
  this: 'bu', that: 'şu/o', these: 'bunlar', those: 'onlar', here: 'burada', there: 'orada',
  my: 'benim', your: 'senin', his: 'onun', her: 'onun', our: 'bizim', their: 'onların',
  i: 'ben', you: 'sen/siz', he: 'o', she: 'o', it: 'o', we: 'biz', they: 'onlar',
  a: 'bir', an: 'bir', the: '(belirli)', not: 'değil', and: 've', but: 'ama', or: 'veya',
  in: 'içinde/-de', on: 'üstünde/-de', at: '-de', to: '-e', for: 'için', with: 'ile',
  will: '-ecek', would: '-erdi', can: '-ebilir', could: '-ebilirdi', should: '-meli', must: 'zorunda',
};

export function lookup(word: string): string | null {
  const w = word.toLowerCase().replace(/[^a-z']/g, '');
  if (!w) return null;
  if (IRREGULAR[w]) return IRREGULAR[w];
  for (const s of stems(w)) {
    const hit = map.get(s);
    if (hit) return hit;
  }
  return null;
}
