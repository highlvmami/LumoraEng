import { Level, LEVELS, shuffle, Word, WORDS } from '@/data/words';

export type PQ = { word: Word; options: string[]; correct: string };
export const PER_LEVEL = 5;

// O10: her seviyeden PER_LEVEL soru. Kolaydan zora.
export function buildPlacement(): PQ[] {
  const qs: PQ[] = [];
  for (const level of LEVELS) {
    const pool = WORDS.filter((w) => w.l === level && w.tr);
    for (const word of shuffle(pool).slice(0, PER_LEVEL)) {
      const distract = shuffle(WORDS.filter((w) => w.id !== word.id && w.tr !== word.tr)).slice(0, 3);
      qs.push({ word, options: shuffle([word.tr, ...distract.map((d) => d.tr)]), correct: word.tr });
    }
  }
  return qs;
}

// Doğru sayısına göre seviye: bir seviyeyi "bildin" saymak için o seviyede en az 3/5 doğru
export function scoreToLevel(scores: Record<Level, number>): { level: Level; known: Level[] } {
  const known: Level[] = [];
  for (const l of LEVELS) {
    if (scores[l] >= 3) known.push(l);
    else break; // bir seviyeyi geçemediysen üstünü de sayma
  }
  const level = known.length ? LEVELS[Math.min(known.length, LEVELS.length - 1)] : 'A1';
  return { level, known };
}

export const levelDescription: Record<Level, string> = {
  A1: 'Başlangıç — temel kelimelerle başla.',
  A2: 'Temel — günlük konuşma kelimelerini biliyorsun.',
  B1: 'Orta — çoğu günlük kelimeye hâkimsin.',
  B2: 'Orta-üstü — geniş bir kelime dağarcığın var.',
};
