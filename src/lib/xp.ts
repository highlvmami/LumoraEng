// M2: XP ve seviye atlama
// Her "Biliyorum" +5 XP, ilk kez öğrenilen kelime +10 XP, test sorusu doğru +3 XP, günlük hedef +50 XP bonus.
export const XP = { know: 5, newWord: 10, testCorrect: 3, goal: 50 };

// Seviye eşiği artan şekilde: n. seviye için toplam 50*n*(n+1)/2 civarı
export function levelFromXp(totalXp: number) {
  let level = 1;
  let need = 100;
  let acc = 0;
  while (totalXp >= acc + need) {
    acc += need;
    level++;
    need = 100 + (level - 1) * 50;
  }
  return { level, intoLevel: totalXp - acc, levelSpan: need, floor: acc };
}

export const RANKS = ['Çaylak', 'Acemi', 'Öğrenci', 'Gezgin', 'Yetenekli', 'Uzman', 'Usta', 'Bilge', 'Üstat', 'Efsane'];
export const rankName = (level: number) => RANKS[Math.min(RANKS.length - 1, Math.floor((level - 1) / 3))];
