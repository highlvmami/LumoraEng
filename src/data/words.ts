import raw from './words.json';

export type Level = 'A1' | 'A2' | 'B1' | 'B2';
export const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2'];

export type Word = {
  id: number;
  w: string; // kelime
  s: string; // anlam notu (ör. "money")
  p: string; // tür (n., v., adj.)
  l: Level;
  tr: string; // Türkçe anlamı
  t: string; // konu
  ex: string; // örnek cümle
  exTr: string; // örnek cümlenin çevirisi
};

export const WORDS = raw as Word[];
export const WORD_BY_ID = new Map(WORDS.map((w) => [w.id, w]));

export const POS_TR: Record<string, string> = {
  'n.': 'isim', 'v.': 'fiil', 'adj.': 'sıfat', 'adv.': 'zarf', 'prep.': 'edat', 'conj.': 'bağlaç',
  'pron.': 'zamir', 'det.': 'belirleyici', 'number': 'sayı', 'exclam.': 'ünlem', 'modal v.': 'yardımcı fiil',
};

export function posLabel(p: string) {
  const first = p.split(/[,/]/)[0].trim();
  return POS_TR[first] ?? first;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
