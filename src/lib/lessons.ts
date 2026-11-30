import { TOPICS } from '@/data/topics';
import { Level, LEVELS, Word, WORDS } from '@/data/words';

export const LESSON_SIZE = 15;

export const wordsByTopic = (topic: string) => WORDS.filter((w) => w.t === topic);

export function lessonsOf(topic: string) {
  const all = wordsByTopic(topic);
  const out: { level: Level; part: number; words: Word[] }[] = [];
  for (const level of LEVELS) {
    const lw = all.filter((w) => w.l === level);
    const parts: Word[][] = [];
    for (let i = 0; i < lw.length; i += LESSON_SIZE) parts.push(lw.slice(i, i + LESSON_SIZE));
    // Çok kısa kalan son dersi bir öncekiyle birleştir
    if (parts.length > 1 && parts[parts.length - 1].length < 6) parts[parts.length - 2].push(...parts.pop()!);
    parts.forEach((words, part) => out.push({ level, part, words }));
  }
  return out;
}

export const activeTopics = () => TOPICS.filter((t) => WORDS.some((w) => w.t === t.id));
