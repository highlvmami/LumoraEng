import { Level } from './words';

export type GrammarBlock =
  | { type: 'p'; text: string }
  | { type: 'structure'; text: string }
  | { type: 'examples'; items: { en: string; tr: string }[] }
  | { type: 'note'; text: string }
  | { type: 'heading'; text: string }
  // Sık yapılan hatalar: her biri alt alta, yanlış → doğru
  | { type: 'mistakes'; items: { wrong: string; right: string; note?: string }[] };

export type GrammarQuiz = { q: string; options: string[]; answer: number; explain?: string };

export type GrammarLesson = {
  id: string;
  level: Level;
  order: number;
  title: string;
  summary: string;
  blocks: GrammarBlock[];
  quiz?: GrammarQuiz;
};

export const GRAMMAR: GrammarLesson[] = [
  // ---------------- A1 ----------------
  {
    id: 'a1-intro', level: 'A1', order: 1,
    title: 'İngilizceye giriş: zamirler',
    summary: 'Cümlenin öznesi olan temel kişi zamirleri.',
    blocks: [
      { type: 'p', text: 'Her İngilizce cümlenin bir öznesi (kim/ne) vardır. En sık kullanılan özneler kişi zamirleridir.' },
      { type: 'heading', text: 'Kişi zamirleri' },
      { type: 'examples', items: [
        { en: 'I', tr: 'ben' }, { en: 'you', tr: 'sen / siz' }, { en: 'he', tr: 'o (erkek)' },
        { en: 'she', tr: 'o (kadın)' }, { en: 'it', tr: 'o (cansız/hayvan)' },
        { en: 'we', tr: 'biz' }, { en: 'they', tr: 'onlar' },
      ] },
      { type: 'note', text: '"I" her zaman büyük harfle yazılır. Türkçedeki "o" İngilizcede üçe ayrılır: he (erkek), she (kadın), it (nesne/hayvan).' },
    ],
  },
  {
    id: 'a1-tobe', level: 'A1', order: 2,
    title: '"to be" – am / is / are',
    summary: 'Olmak fiili: cümlenin en temel yapı taşı.',
    blocks: [
      { type: 'p', text: '"to be" fiili "olmak/-dır" anlamına gelir. Özneye göre am, is, are olarak değişir.' },
      { type: 'structure', text: 'I am · You/We/They are · He/She/It is' },
      { type: 'examples', items: [
        { en: 'I am a student.', tr: 'Ben bir öğrenciyim.' },
        { en: 'She is happy.', tr: 'O mutlu.' },
        { en: 'They are at home.', tr: 'Onlar evde.' },
      ] },
      { type: 'heading', text: 'Olumsuz ve soru' },
      { type: 'examples', items: [
        { en: "He is not (isn't) tired.", tr: 'O yorgun değil.' },
        { en: 'Are you ready?', tr: 'Hazır mısın?' },
      ] },
      { type: 'note', text: 'Kısaltmalar günlük dilde çok yaygın: I am → I\'m, is not → isn\'t, are not → aren\'t.' },
      { type: 'mistakes', items: [
        { wrong: 'I am student.', right: 'I am a student.', note: 'tekil meslek/isimde a/an gerekir.' },
        { wrong: 'She are happy.', right: 'She is happy.', note: 'he/she/it → is.' },
        { wrong: 'You is late.', right: 'You are late.', note: 'you → are.' },
      ] },
    ],
  },
  {
    id: 'a1-articles', level: 'A1', order: 3,
    title: 'a / an / the (tanımlıklar)',
    summary: 'İsimlerin önüne gelen belirteçler.',
    blocks: [
      { type: 'p', text: 'a / an "herhangi bir" demektir (belirsiz). the ise "o bildiğimiz" demektir (belirli).' },
      { type: 'structure', text: 'a + sessiz harfle başlayan · an + sesli harfle (a,e,i,o,u) başlayan · the + belirli isim' },
      { type: 'examples', items: [
        { en: 'a car', tr: 'bir araba' },
        { en: 'an apple', tr: 'bir elma' },
        { en: 'the sun', tr: 'güneş (tek olan)' },
        { en: 'I have a dog. The dog is big.', tr: 'Bir köpeğim var. (O) köpek büyük.' },
      ] },
      { type: 'note', text: 'Ses önemlidir, harf değil: "an hour" (saat) — h okunmaz; "a university" — "yu" sesiyle başlar.' },
      { type: 'mistakes', items: [
        { wrong: 'a apple', right: 'an apple', note: 'sesli harf sesi → an.' },
        { wrong: 'an university', right: 'a university', note: '"yu" sesi → a.' },
        { wrong: 'I have the car. (ilk kez)', right: 'I have a car.', note: 'ilk kez bahsediyorsan a/an.' },
      ] },
    ],
  },
  {
    id: 'a1-plurals', level: 'A1', order: 4,
    title: 'Çoğullar (plurals)',
    summary: 'Birden fazla nesneyi anlatmak.',
    blocks: [
      { type: 'p', text: 'İsmi çoğul yapmak için çoğunlukla sonuna -s ekleriz. Ama kelimenin son harfine göre yazım değişir.' },
      { type: 'heading', text: 'Yazım kuralları' },
      { type: 'examples', items: [
        { en: 'çoğu isim → +s: book → books', tr: 'kitap → kitaplar' },
        { en: '-s, -ss, -sh, -ch, -x, -z → +es: bus → buses, box → boxes, church → churches', tr: 'otobüs, kutu, kilise' },
        { en: 'ünsüz + y → -ies: city → cities, baby → babies', tr: 'şehir → şehirler, bebek → bebekler' },
        { en: 'sesli + y → sadece +s: boy → boys, key → keys', tr: 'çocuk → çocuklar, anahtar → anahtarlar' },
        { en: '-f / -fe → -ves: leaf → leaves, knife → knives', tr: 'yaprak → yapraklar, bıçak → bıçaklar' },
        { en: 'çoğu -o → +es: potato → potatoes, tomato → tomatoes', tr: 'patates, domates' },
      ] },
      { type: 'note', text: 'İstisnalar var: photo → photos, piano → pianos (−o ama +s); roof → roofs (−f ama +s). Bunları kullanım içinde öğrenirsin.' },
      { type: 'heading', text: 'Düzensiz çoğullar (kural dışı)' },
      { type: 'examples', items: [
        { en: 'man → men', tr: 'adam → adamlar' },
        { en: 'woman → women', tr: 'kadın → kadınlar' },
        { en: 'child → children', tr: 'çocuk → çocuklar' },
        { en: 'foot → feet · tooth → teeth', tr: 'ayak → ayaklar · diş → dişler' },
        { en: 'person → people · mouse → mice', tr: 'kişi → insanlar · fare → fareler' },
      ] },
      { type: 'note', text: 'Bazı isimler hiç değişmez: one fish → two fish, one sheep → two sheep.' },
      { type: 'mistakes', items: [
        { wrong: 'two childs', right: 'two children', note: 'düzensiz çoğul.' },
        { wrong: 'three citys', right: 'three cities', note: 'ünsüz + y → -ies.' },
        { wrong: 'five mans', right: 'five men', note: 'man → men.' },
      ] },
    ],
  },
  {
    id: 'a1-demonstratives', level: 'A1', order: 5,
    title: 'this / that / these / those',
    summary: 'Bir şeyi işaret etme.',
    blocks: [
      { type: 'structure', text: 'Yakın: this (bu, tekil) / these (bunlar, çoğul) · Uzak: that (şu/o) / those (şunlar/onlar)' },
      { type: 'examples', items: [
        { en: 'This is my phone.', tr: 'Bu benim telefonum.' },
        { en: 'These are my friends.', tr: 'Bunlar arkadaşlarım.' },
        { en: 'That house is old.', tr: 'Şu ev eski.' },
        { en: 'Those shoes are nice.', tr: 'Şu ayakkabılar güzel.' },
      ] },
    ],
  },
  {
    id: 'a1-havegot', level: 'A1', order: 6,
    title: 'have got (sahiplik)',
    summary: 'Sahip olmayı anlatmanın yaygın yolu.',
    blocks: [
      { type: 'structure', text: 'I/You/We/They have got · He/She/It has got' },
      { type: 'examples', items: [
        { en: 'I have got a sister.', tr: 'Bir kız kardeşim var.' },
        { en: 'She has got blue eyes.', tr: 'Onun mavi gözleri var.' },
        { en: "They haven't got a car.", tr: 'Onların arabası yok.' },
        { en: 'Have you got a pen?', tr: 'Kalemin var mı?' },
      ] },
      { type: 'note', text: '"have got" = "have" (sahip olmak). Amerikan İngilizcesinde genelde sadece "have" kullanılır: I have a sister.' },
    ],
  },
  {
    id: 'a1-present-simple', level: 'A1', order: 7,
    title: 'Present Simple – Geniş Zaman (olumlu)',
    summary: 'Alışkanlıklar, rutinler ve genel doğrular.',
    blocks: [
      { type: 'p', text: 'Geniş zaman üç şey için kullanılır: (1) alışkanlıklar ve rutinler (every day, usually), (2) değişmeyen gerçekler, (3) durumlar ve hisler (like, know, want).' },
      { type: 'structure', text: 'I / You / We / They + fiil (yalın) · He / She / It + fiil + -s' },
      { type: 'examples', items: [
        { en: 'I work in an office.', tr: 'Ofiste çalışırım.' },
        { en: 'We live in Istanbul.', tr: 'İstanbul’da yaşarız.' },
        { en: 'The sun rises in the east.', tr: 'Güneş doğudan doğar.' },
      ] },
      { type: 'heading', text: 'He / she / it: fiile ne eklenir?' },
      { type: 'p', text: 'Sadece 3. tekil kişide (he, she, it) fiil değişir. Kural, kelimenin sonuna göredir:' },
      { type: 'examples', items: [
        { en: 'çoğu fiil → +s: work → works, play → plays, read → reads', tr: 'He works. / She plays. / It reads.' },
        { en: '-s, -ss, -sh, -ch, -x, -o → +es', tr: 'miss → misses, wash → washes, watch → watches, fix → fixes, go → goes, do → does' },
        { en: 'ünsüz + y → y düşer, -ies gelir', tr: 'study → studies, fly → flies, carry → carries' },
        { en: 'ama sesli + y → sadece +s', tr: 'play → plays, buy → buys, enjoy → enjoys' },
      ] },
      { type: 'note', text: 'Düzensiz tek fiil: have → has (She has a car). be → is zaten ayrı. “goes” ve “does” çift sessizden değil, sondaki -o yüzünden -es alır.' },
      { type: 'examples', items: [
        { en: 'She studies English every day.', tr: 'O her gün İngilizce çalışır.' },
        { en: 'He watches TV in the evening.', tr: 'O akşamları televizyon izler.' },
        { en: 'My brother has two dogs.', tr: 'Kardeşimin iki köpeği var.' },
      ] },
      { type: 'mistakes', items: [
        { wrong: 'He play football.', right: 'He plays football.', note: '3. tekil kişide -s unutuldu.' },
        { wrong: 'I plays tennis.', right: 'I play tennis.', note: '-s yalnızca he/she/it için.' },
        { wrong: 'She have a car.', right: 'She has a car.', note: 'have → has.' },
        { wrong: 'She studys English.', right: 'She studies English.', note: 'ünsüz + y → -ies.' },
      ] },
    ],
  },
  {
    id: 'a1-present-simple-neg', level: 'A1', order: 8,
    title: 'Present Simple – olumsuz & soru',
    summary: 'do / does ile olumsuz ve soru yapmak.',
    blocks: [
      { type: 'structure', text: 'Olumsuz: don\'t / doesn\'t + fiil · Soru: Do / Does + özne + fiil?' },
      { type: 'examples', items: [
        { en: "I don't like tea.", tr: 'Çayı sevmem.' },
        { en: "He doesn't play football.", tr: 'O futbol oynamaz.' },
        { en: 'Do you speak English?', tr: 'İngilizce konuşur musun?' },
        { en: 'Does she live here?', tr: 'O burada mı yaşıyor?' },
      ] },
      { type: 'note', text: 'does/doesn\'t kullanınca fiildeki -s kalkar: He doesn\'t plays ❌ → He doesn\'t play ✅.' },
      { type: 'mistakes', items: [
        { wrong: "He doesn't plays.", right: "He doesn't play.", note: 'does varken -s kalkar.' },
        { wrong: 'Do she like it?', right: 'Does she like it?', note: 'he/she/it → Does.' },
        { wrong: "She don't know.", right: "She doesn't know.", note: 'he/she/it → doesn’t.' },
      ] },
    ],
  },
  {
    id: 'a1-adverbs-frequency', level: 'A1', order: 9,
    title: 'Sıklık zarfları',
    summary: 'Bir şeyi ne sıklıkla yaptığımız.',
    blocks: [
      { type: 'structure', text: 'always (hep) > usually (genelde) > often (sık) > sometimes (bazen) > never (asla)' },
      { type: 'p', text: 'Sıklık zarfları normal fiilden önce, ama "to be" fiilinden sonra gelir.' },
      { type: 'examples', items: [
        { en: 'I always drink water.', tr: 'Her zaman su içerim.' },
        { en: 'She is usually late.', tr: 'O genelde geç kalır.' },
        { en: 'We never give up.', tr: 'Asla pes etmeyiz.' },
      ] },
    ],
  },
  {
    id: 'a1-there-is', level: 'A1', order: 10,
    title: 'there is / there are',
    summary: 'Bir şeyin var olduğunu söylemek.',
    blocks: [
      { type: 'structure', text: 'Tekil: There is (there\'s) · Çoğul: There are' },
      { type: 'examples', items: [
        { en: 'There is a book on the table.', tr: 'Masada bir kitap var.' },
        { en: 'There are two cats in the garden.', tr: 'Bahçede iki kedi var.' },
        { en: "There isn't any milk.", tr: 'Hiç süt yok.' },
        { en: 'Are there any questions?', tr: 'Hiç soru var mı?' },
      ] },
    ],
  },
  {
    id: 'a1-can', level: 'A1', order: 11,
    title: 'can (yetenek / izin)',
    summary: '-ebilmek: yapabildiklerin ve izin.',
    blocks: [
      { type: 'structure', text: 'can / can\'t + yalın fiil (özneye göre değişmez)' },
      { type: 'examples', items: [
        { en: 'I can swim.', tr: 'Yüzebilirim.' },
        { en: "He can't drive.", tr: 'O araba süremez.' },
        { en: 'Can you help me?', tr: 'Bana yardım edebilir misin?' },
      ] },
      { type: 'mistakes', items: [
        { wrong: 'She can sings.', right: 'She can sing.', note: "can'dan sonra yalın fiil." },
        { wrong: 'He cans swim.', right: 'He can swim.', note: 'can özneye göre değişmez (cans ❌).' },
        { wrong: 'Can you to help?', right: 'Can you help?', note: 'can + to yok.' },
      ] },
    ],
  },
  {
    id: 'a1-possessive', level: 'A1', order: 12,
    title: 'İyelik: my / your + \'s',
    summary: 'Bir şeyin kime ait olduğunu söylemek.',
    blocks: [
      { type: 'structure', text: 'İyelik sıfatları: my, your, his, her, its, our, their + isim' },
      { type: 'examples', items: [
        { en: 'This is my bag.', tr: 'Bu benim çantam.' },
        { en: 'Her name is Lisa.', tr: 'Onun adı Lisa.' },
      ] },
      { type: 'heading', text: "'s ile sahiplik" },
      { type: 'examples', items: [
        { en: "Tom's car", tr: "Tom'un arabası" },
        { en: "my sister's room", tr: 'kız kardeşimin odası' },
      ] },
    ],
  },
  {
    id: 'a1-prepositions', level: 'A1', order: 13,
    title: 'Edatlar: in / on / at',
    summary: 'Yer ve zaman edatlarının mantığı.',
    blocks: [
      { type: 'heading', text: 'Yer' },
      { type: 'structure', text: 'in (içinde) · on (üstünde) · at (noktada)' },
      { type: 'examples', items: [
        { en: 'in the box', tr: 'kutunun içinde' },
        { en: 'on the table', tr: 'masanın üstünde' },
        { en: 'at the door', tr: 'kapıda' },
      ] },
      { type: 'heading', text: 'Zaman' },
      { type: 'structure', text: 'in + ay/yıl/mevsim · on + gün/tarih · at + saat' },
      { type: 'examples', items: [
        { en: 'in July, in 2026', tr: 'Temmuz\'da, 2026\'da' },
        { en: 'on Monday', tr: 'Pazartesi günü' },
        { en: 'at 7 o\'clock', tr: 'saat 7\'de' },
      ] },
    ],
  },
  {
    id: 'a1-present-continuous', level: 'A1', order: 14,
    title: 'Present Continuous – Şimdiki Zaman',
    summary: 'Şu an olan eylemler (-iyor).',
    blocks: [
      { type: 'p', text: 'Tam şu anda olan ya da bu aralar süren eylemler için kullanılır. Türkçedeki “-iyor” gibi düşün.' },
      { type: 'structure', text: 'özne + am / is / are + fiil-ing' },
      { type: 'examples', items: [
        { en: 'I am reading a book.', tr: 'Bir kitap okuyorum.' },
        { en: 'She is cooking now.', tr: 'O şu an yemek yapıyor.' },
        { en: 'They are playing outside.', tr: 'Onlar dışarıda oynuyor.' },
      ] },
      { type: 'heading', text: '-ing nasıl eklenir?' },
      { type: 'examples', items: [
        { en: 'çoğu fiil → +ing: read → reading, play → playing', tr: 'okumak, oynamak' },
        { en: 'sessiz + e → e düşer: make → making, write → writing', tr: 'yapmak, yazmak' },
        { en: 'kısa sesli + tek sessiz → sessiz çiftlenir: run → running, sit → sitting, swim → swimming', tr: 'koşmak, oturmak, yüzmek' },
        { en: '-ie → -ying: lie → lying, die → dying', tr: 'uzanmak/yalan söylemek, ölmek' },
      ] },
      { type: 'note', text: 'now, at the moment, right now, today ile sık kullanılır.' },
      { type: 'mistakes', items: [
        { wrong: 'I reading a book.', right: 'I am reading a book.', note: '“to be” (am/is/are) unutuldu.' },
        { wrong: 'She is cook now.', right: 'She is cooking now.', note: 'fiile -ing gerekir.' },
        { wrong: 'I am knowing the answer.', right: 'I know the answer.', note: 'know durum fiili, -ing almaz.' },
      ] },
    ],
  },

  // ---------------- A2 ----------------
  {
    id: 'a2-was-were', level: 'A2', order: 15,
    title: 'was / were (geçmişte "to be")',
    summary: '"idi/-dı": geçmişteki durumlar.',
    blocks: [
      { type: 'structure', text: 'I/He/She/It was · You/We/They were' },
      { type: 'examples', items: [
        { en: 'I was tired yesterday.', tr: 'Dün yorgundum.' },
        { en: 'They were at school.', tr: 'Onlar okuldaydı.' },
        { en: "She wasn't happy.", tr: 'O mutlu değildi.' },
        { en: 'Were you there?', tr: 'Orada mıydın?' },
      ] },
    ],
  },
  {
    id: 'a2-past-regular', level: 'A2', order: 16,
    title: 'Past Simple – düzenli fiiller',
    summary: 'Geçmiş zaman: fiile -ed eklenir.',
    blocks: [
      { type: 'p', text: 'Geçmişte bitmiş eylemler için kullanılır (yesterday, last week, in 2010). Düzenli fiillerde sona -ed gelir ve bu özneye göre DEĞİŞMEZ — herkes için aynıdır.' },
      { type: 'structure', text: 'özne + fiil + -ed' },
      { type: 'examples', items: [
        { en: 'I worked yesterday.', tr: 'Dün çalıştım.' },
        { en: 'She watched a film.', tr: 'O bir film izledi.' },
        { en: 'We played football.', tr: 'Futbol oynadık.' },
      ] },
      { type: 'heading', text: '-ed nasıl eklenir?' },
      { type: 'examples', items: [
        { en: 'çoğu fiil → +ed: work → worked, watch → watched', tr: 'çalışmak, izlemek' },
        { en: '-e ile biter → +d: like → liked, live → lived', tr: 'sevmek, yaşamak' },
        { en: 'ünsüz + y → -ied: study → studied, carry → carried', tr: 'çalışmak, taşımak' },
        { en: 'sesli + y → sadece +ed: play → played, enjoy → enjoyed', tr: 'oynamak, keyif almak' },
        { en: 'kısa sesli + tek sessiz → sessiz çiftlenir: stop → stopped, plan → planned', tr: 'durmak, planlamak' },
      ] },
      { type: 'mistakes', items: [
        { wrong: "I didn't worked.", right: "I didn't work.", note: 'did varken -ed kalkar.' },
        { wrong: 'Did you watched it?', right: 'Did you watch it?', note: 'soruda yalın fiil.' },
        { wrong: 'She studyed hard.', right: 'She studied hard.', note: 'ünsüz + y → -ied.' },
      ] },
    ],
  },
  {
    id: 'a2-past-irregular', level: 'A2', order: 17,
    title: 'Past Simple – düzensiz fiiller',
    summary: 'Ezberlenmesi gereken geçmiş biçimler + olumsuz/soru.',
    blocks: [
      { type: 'p', text: 'Birçok yaygın fiil -ed almaz, ikinci biçimi (V2) ayrıdır ve ezberlenir.' },
      { type: 'examples', items: [
        { en: 'go → went', tr: 'gitmek → gitti' },
        { en: 'see → saw', tr: 'görmek → gördü' },
        { en: 'have → had', tr: 'sahip olmak → sahipti' },
        { en: 'buy → bought', tr: 'satın almak → aldı' },
      ] },
      { type: 'heading', text: 'Olumsuz & soru' },
      { type: 'structure', text: 'didn\'t + yalın fiil · Did + özne + yalın fiil?' },
      { type: 'examples', items: [
        { en: "I didn't go.", tr: 'Gitmedim.' },
        { en: 'Did you see it?', tr: 'Onu gördün mü?' },
      ] },
      { type: 'note', text: 'did/didn\'t ile fiil YALIN hale döner: I didn\'t went ❌ → I didn\'t go ✅.' },
    ],
  },
  {
    id: 'a2-simple-vs-cont', level: 'A2', order: 18,
    title: 'Present Simple vs Present Continuous',
    summary: 'Alışkanlık mı, şu an mı?',
    blocks: [
      { type: 'structure', text: 'Simple: genel/alışkanlık · Continuous: şu an olan' },
      { type: 'examples', items: [
        { en: 'I usually drink tea, but now I am drinking coffee.', tr: 'Genelde çay içerim ama şu an kahve içiyorum.' },
        { en: 'He works in a bank. (her gün)', tr: 'O bir bankada çalışır.' },
        { en: 'He is working from home today. (bugün)', tr: 'Bugün evden çalışıyor.' },
      ] },
      { type: 'mistakes', items: [
        { wrong: 'I am knowing the answer.', right: 'I know the answer.', note: 'know durum fiili.' },
        { wrong: 'Listen! He sings now.', right: 'Listen! He is singing now.', note: 'şu an → continuous.' },
        { wrong: 'Every day I am going to work.', right: 'Every day I go to work.', note: 'alışkanlık → simple.' },
      ] },
    ],
  },
  {
    id: 'a2-quantifiers', level: 'A2', order: 19,
    title: 'some / any / much / many',
    summary: 'Sayılabilen ve sayılamayan isimlerde miktar.',
    blocks: [
      { type: 'structure', text: 'some (olumlu) · any (olumsuz/soru) · many + sayılabilen · much + sayılamayan' },
      { type: 'examples', items: [
        { en: 'I have some money.', tr: 'Biraz param var.' },
        { en: "There isn't any sugar.", tr: 'Hiç şeker yok.' },
        { en: 'How many books?', tr: 'Kaç kitap?' },
        { en: 'How much water?', tr: 'Ne kadar su?' },
      ] },
      { type: 'mistakes', items: [
        { wrong: 'How much books?', right: 'How many books?', note: 'books sayılabilir → many.' },
        { wrong: 'How many water?', right: 'How much water?', note: 'water sayılamaz → much.' },
        { wrong: 'informations / advices', right: 'information / advice', note: 'bunlar çoğul olmaz.' },
      ] },
    ],
  },
  {
    id: 'a2-comparatives', level: 'A2', order: 20,
    title: 'Comparatives (karşılaştırma)',
    summary: 'İki şeyi karşılaştırmak: daha ...',
    blocks: [
      { type: 'p', text: 'İki şeyi karşılaştırırken kullanılır. Sıfatın UZUNLUĞU yöntemi belirler: kısa sıfata -er, uzun sıfata more. Sonra çoğunlukla “than” (-den) gelir.' },
      { type: 'structure', text: 'kısa sıfat + -er + than · more + uzun sıfat + than' },
      { type: 'examples', items: [
        { en: 'He is taller than me.', tr: 'O benden daha uzun.' },
        { en: 'This is more expensive than that.', tr: 'Bu şundan daha pahalı.' },
      ] },
      { type: 'heading', text: 'Kısa sıfatta yazım' },
      { type: 'examples', items: [
        { en: 'tek heceli → +er: cheap → cheaper, fast → faster', tr: 'ucuz, hızlı' },
        { en: '-e ile biter → +r: nice → nicer, large → larger', tr: 'güzel, büyük' },
        { en: 'kısa sesli + tek sessiz → çiftlenir: big → bigger, hot → hotter', tr: 'büyük, sıcak' },
        { en: 'ünsüz + y → -ier: happy → happier, easy → easier', tr: 'mutlu, kolay' },
      ] },
      { type: 'note', text: 'İki+ heceli çoğu sıfat “more” alır: more careful, more modern, more beautiful (−carefuler ❌).' },
      { type: 'heading', text: 'Düzensiz (ezberle)' },
      { type: 'examples', items: [
        { en: 'good → better', tr: 'iyi → daha iyi' },
        { en: 'bad → worse', tr: 'kötü → daha kötü' },
        { en: 'far → further / farther', tr: 'uzak → daha uzak' },
      ] },
      { type: 'mistakes', items: [
        { wrong: 'more tall than', right: 'taller than', note: 'kısa sıfat → -er, more değil.' },
        { wrong: 'more good', right: 'better', note: 'good düzensiz.' },
        { wrong: 'bigger that me', right: 'bigger than me', note: 'karşılaştırmada "than".' },
      ] },
    ],
  },
  {
    id: 'a2-superlatives', level: 'A2', order: 21,
    title: 'Superlatives (en üstünlük)',
    summary: 'Bir grupta "en ...".',
    blocks: [
      { type: 'p', text: 'Bir grupta en uçtakini söylerken kullanılır. Comparative ile aynı mantık: kısa sıfata -est, uzun sıfata most. Önünde neredeyse her zaman “the” vardır.' },
      { type: 'structure', text: 'the + kısa sıfat + -est · the most + uzun sıfat' },
      { type: 'examples', items: [
        { en: 'the tallest building', tr: 'en yüksek bina' },
        { en: 'the most beautiful city', tr: 'en güzel şehir' },
        { en: 'the best day of my life', tr: 'hayatımın en güzel günü' },
      ] },
      { type: 'heading', text: 'Yazım (comparative ile aynı)' },
      { type: 'examples', items: [
        { en: 'cheap → the cheapest, fast → the fastest', tr: 'en ucuz, en hızlı' },
        { en: 'nice → the nicest (−e düşer)', tr: 'en güzel' },
        { en: 'big → the biggest (sessiz çiftlenir)', tr: 'en büyük' },
        { en: 'happy → the happiest (y → iest)', tr: 'en mutlu' },
      ] },
      { type: 'note', text: 'Düzensiz: good → the best, bad → the worst, far → the furthest. Uzun sıfat: the most careful, the most expensive.' },
    ],
  },
  {
    id: 'a2-going-to', level: 'A2', order: 22,
    title: 'be going to (gelecek planları)',
    summary: 'Planlanmış gelecek: -acağım.',
    blocks: [
      { type: 'structure', text: 'am / is / are + going to + yalın fiil' },
      { type: 'examples', items: [
        { en: 'I am going to study tonight.', tr: 'Bu gece çalışacağım.' },
        { en: 'They are going to travel.', tr: 'Onlar seyahat edecekler.' },
        { en: 'It is going to rain.', tr: 'Yağmur yağacak. (belirti var)' },
      ] },
    ],
  },
  {
    id: 'a2-will', level: 'A2', order: 23,
    title: 'will (gelecek & kararlar)',
    summary: 'Tahmin, söz ve anlık kararlar.',
    blocks: [
      { type: 'structure', text: 'will / won\'t + yalın fiil (özneye göre değişmez)' },
      { type: 'examples', items: [
        { en: 'I will call you later.', tr: 'Seni sonra ararım.' },
        { en: 'It will be sunny tomorrow.', tr: 'Yarın güneşli olacak.' },
        { en: "I won't forget.", tr: 'Unutmayacağım.' },
      ] },
      { type: 'note', text: 'Plan önceden yapılmışsa "going to", karar konuşma anında alınıyorsa "will" daha doğaldır.' },
    ],
  },
  {
    id: 'a2-past-continuous', level: 'A2', order: 24,
    title: 'Past Continuous (-iyordu)',
    summary: 'Geçmişte bir an devam eden eylem.',
    blocks: [
      { type: 'structure', text: 'was / were + fiil-ing' },
      { type: 'examples', items: [
        { en: 'I was sleeping at 11 pm.', tr: 'Gece 11\'de uyuyordum.' },
        { en: 'While she was cooking, the phone rang.', tr: 'O yemek yaparken telefon çaldı.' },
      ] },
      { type: 'note', text: 'Sık kalıp: uzun eylem (was/were + -ing) + onu kesen kısa eylem (past simple).' },
    ],
  },
  {
    id: 'a2-present-perfect', level: 'A2', order: 25,
    title: 'Present Perfect – giriş',
    summary: 'Geçmişte olmuş, şimdiye bağlı deneyimler.',
    blocks: [
      { type: 'structure', text: 'have / has + fiilin 3. hali (V3)' },
      { type: 'examples', items: [
        { en: 'I have finished my work.', tr: 'İşimi bitirdim. (şimdi hazır)' },
        { en: 'She has been to London.', tr: 'O Londra\'ya gitti (deneyim).' },
        { en: "We haven't eaten yet.", tr: 'Henüz yemedik.' },
      ] },
      { type: 'note', text: 'already, yet, ever, never, just ile sık kullanılır. Belirli bir geçmiş zaman (yesterday) verilirse Past Simple kullanılır.' },
      { type: 'mistakes', items: [
        { wrong: 'I have finish.', right: 'I have finished.', note: 'have + V3 (3. hal).' },
        { wrong: 'She has went.', right: 'She has gone.', note: 'go → gone (V3), went değil.' },
        { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', note: 'belirli zaman → Past Simple.' },
      ] },
    ],
  },

  // ---------------- B1 ----------------
  {
    id: 'b1-pp-vs-past', level: 'B1', order: 26,
    title: 'Present Perfect vs Past Simple',
    summary: 'Hangi geçmiş zaman, ne zaman?',
    blocks: [
      { type: 'structure', text: 'Past Simple: bitmiş, belirli zaman · Present Perfect: şimdiye bağlı, belirsiz zaman' },
      { type: 'examples', items: [
        { en: 'I visited Paris in 2019.', tr: 'Paris\'i 2019\'da ziyaret ettim. (belirli)' },
        { en: 'I have visited Paris. (bir ara)', tr: 'Paris\'i ziyaret ettim. (deneyim)' },
        { en: 'She has lost her keys. (hâlâ yok)', tr: 'Anahtarlarını kaybetti.' },
      ] },
      { type: 'note', text: 'yesterday, last week, in 2019, ago → Past Simple. just, already, yet, ever, since, for → Present Perfect.' },
    ],
  },
  {
    id: 'b1-pp-continuous', level: 'B1', order: 27,
    title: 'Present Perfect Continuous',
    summary: 'Geçmişte başlayıp hâlâ süren eylemler.',
    blocks: [
      { type: 'structure', text: 'have / has + been + fiil-ing' },
      { type: 'examples', items: [
        { en: 'I have been studying for two hours.', tr: 'İki saattir çalışıyorum.' },
        { en: 'It has been raining all day.', tr: 'Bütün gün yağmur yağıyor.' },
        { en: 'How long have you been waiting?', tr: 'Ne zamandır bekliyorsun?' },
      ] },
      { type: 'note', text: 'Süreye vurgu yapar (how long, for, since). Sonucun kendisine vurgu için Present Perfect (have done) kullanılır.' },
    ],
  },
  {
    id: 'b1-past-perfect', level: 'B1', order: 28,
    title: 'Past Perfect',
    summary: 'Geçmişten daha önce olan (miş).',
    blocks: [
      { type: 'structure', text: 'had + fiilin 3. hali (V3)' },
      { type: 'examples', items: [
        { en: 'The train had left when I arrived.', tr: 'Ben vardığımda tren gitmişti.' },
        { en: 'She had never seen snow before.', tr: 'Daha önce hiç kar görmemişti.' },
      ] },
      { type: 'note', text: 'İki geçmiş olaydan ÖNCE olanı anlatır: önce olan = Past Perfect (had done), sonra olan = Past Simple.' },
    ],
  },
  {
    id: 'b1-first-conditional', level: 'B1', order: 29,
    title: 'First Conditional (gerçek koşul)',
    summary: 'Gerçekleşmesi olası durumlar.',
    blocks: [
      { type: 'structure', text: 'If + present simple, will + yalın fiil' },
      { type: 'examples', items: [
        { en: 'If it rains, I will stay home.', tr: 'Yağmur yağarsa evde kalırım.' },
        { en: 'If you study, you will pass.', tr: 'Çalışırsan geçersin.' },
      ] },
      { type: 'mistakes', items: [
        { wrong: 'If it will rain, I will stay.', right: 'If it rains, I will stay.', note: "if kısmında will yok." },
        { wrong: 'If you will study, you pass.', right: 'If you study, you will pass.', note: 'will ana cümlede.' },
      ] },
    ],
  },
  {
    id: 'b1-second-conditional', level: 'B1', order: 30,
    title: 'Second Conditional (hayali koşul)',
    summary: 'Gerçek olmayan / hayali durumlar.',
    blocks: [
      { type: 'structure', text: 'If + past simple, would + yalın fiil' },
      { type: 'examples', items: [
        { en: 'If I had money, I would travel.', tr: 'Param olsa seyahat ederdim.' },
        { en: 'If I were you, I would apologize.', tr: 'Senin yerinde olsam özür dilerdim.' },
      ] },
      { type: 'mistakes', items: [
        { wrong: 'If I would have money…', right: 'If I had money…', note: 'if kısmında would yok.' },
        { wrong: 'If I was you…', right: 'If I were you…', note: 'hayali → were.' },
      ] },
    ],
  },
  {
    id: 'b1-modals-obligation', level: 'B1', order: 31,
    title: 'should / must / have to',
    summary: 'Tavsiye, zorunluluk ve gereklilik.',
    blocks: [
      { type: 'structure', text: 'should = tavsiye · must = güçlü zorunluluk/kural · have to = dıştan gelen gereklilik' },
      { type: 'examples', items: [
        { en: 'You should rest.', tr: 'Dinlenmelisin. (tavsiye)' },
        { en: 'You must stop at a red light.', tr: 'Kırmızıda durmalısın. (kural)' },
        { en: 'I have to work tomorrow.', tr: 'Yarın çalışmak zorundayım.' },
      ] },
      { type: 'note', text: '"mustn\'t" = yasak (yapma!), "don\'t have to" = gerek yok (serbest). Karıştırma!' },
      { type: 'mistakes', items: [
        { wrong: 'You should to rest.', right: 'You should rest.', note: 'should + yalın fiil (to yok).' },
        { wrong: "You mustn't come. (gerek yok demek isterken)", right: "You don't have to come.", note: "mustn't = yasak, don't have to = gerek yok." },
        { wrong: 'He must to go.', right: 'He must go.', note: 'must + yalın fiil.' },
      ] },
    ],
  },
  {
    id: 'b1-used-to', level: 'B1', order: 32,
    title: 'used to (eskiden)',
    summary: 'Geçmişteki alışkanlıklar, artık yok.',
    blocks: [
      { type: 'structure', text: 'used to + yalın fiil · olumsuz/soru: didn\'t use to / did … use to' },
      { type: 'examples', items: [
        { en: 'I used to play the guitar.', tr: 'Eskiden gitar çalardım.' },
        { en: 'She used to live in Izmir.', tr: 'Eskiden İzmir\'de yaşardı.' },
        { en: "I didn't use to like coffee.", tr: 'Eskiden kahve sevmezdim.' },
      ] },
    ],
  },
  {
    id: 'b1-passive-intro', level: 'B1', order: 33,
    title: 'Passive Voice (edilgen) – giriş',
    summary: 'Eylemi yapan değil, etkilenen önemliyse.',
    blocks: [
      { type: 'structure', text: 'be (am/is/are/was/were) + fiilin 3. hali (V3)' },
      { type: 'examples', items: [
        { en: 'English is spoken here.', tr: 'Burada İngilizce konuşulur.' },
        { en: 'The house was built in 1990.', tr: 'Ev 1990\'da inşa edildi.' },
        { en: 'The letter has been sent.', tr: 'Mektup gönderildi.' },
      ] },
      { type: 'note', text: 'Yapanı belirtmek istersen "by" kullan: The cake was made by Tom.' },
    ],
  },
  {
    id: 'b1-relative', level: 'B1', order: 34,
    title: 'Relative clauses (who / which / that)',
    summary: 'İsmi açıklayan yan cümleler.',
    blocks: [
      { type: 'structure', text: 'who = insan · which = nesne · that = ikisi de · where = yer · whose = iyelik' },
      { type: 'examples', items: [
        { en: 'The man who called is my boss.', tr: 'Arayan adam benim patronum.' },
        { en: 'The book which I read was great.', tr: 'Okuduğum kitap harikaydı.' },
        { en: 'This is the house where I grew up.', tr: 'Burası büyüdüğüm ev.' },
      ] },
      { type: 'mistakes', items: [
        { wrong: 'The man which called…', right: 'The man who called…', note: 'insan → who.' },
        { wrong: 'The book who I read…', right: 'The book which/that I read…', note: 'nesne → which/that.' },
      ] },
    ],
  },
  {
    id: 'b1-gerund-infinitive', level: 'B1', order: 35,
    title: 'Gerunds & Infinitives (-ing / to)',
    summary: 'Bir fiilden sonra -ing mi, to mu?',
    blocks: [
      { type: 'structure', text: 'enjoy/like/finish + -ing · want/decide/hope + to + fiil' },
      { type: 'examples', items: [
        { en: 'I enjoy reading.', tr: 'Okumaktan hoşlanırım.' },
        { en: 'I want to learn English.', tr: 'İngilizce öğrenmek istiyorum.' },
        { en: 'She decided to leave.', tr: 'Gitmeye karar verdi.' },
      ] },
      { type: 'note', text: 'Edatlardan sonra her zaman -ing gelir: good at swimming, interested in learning.' },
      { type: 'mistakes', items: [
        { wrong: 'I enjoy to read.', right: 'I enjoy reading.', note: 'enjoy + -ing.' },
        { wrong: 'I want learning English.', right: 'I want to learn English.', note: 'want + to + fiil.' },
        { wrong: 'good at swim', right: 'good at swimming', note: 'edat + -ing.' },
      ] },
    ],
  },

  // ---------------- B2 ----------------
  {
    id: 'b2-third-conditional', level: 'B2', order: 36,
    title: 'Third Conditional + karışık koşullar',
    summary: 'Geçmişte olmayan, pişmanlık/varsayım.',
    blocks: [
      { type: 'structure', text: 'If + had + V3, would have + V3' },
      { type: 'examples', items: [
        { en: 'If I had studied, I would have passed.', tr: 'Çalışsaydım geçerdim. (ama çalışmadım)' },
        { en: "If you had told me, I would have helped.", tr: 'Söyleseydin yardım ederdim.' },
      ] },
      { type: 'note', text: 'Karışık koşul: geçmiş sebep → bugünkü sonuç. If I had saved money, I would be rich now.' },
    ],
  },
  {
    id: 'b2-passive-all', level: 'B2', order: 37,
    title: 'Passive – tüm zamanlar',
    summary: 'Edilgen yapıyı her zamanda kurmak.',
    blocks: [
      { type: 'structure', text: 'Uygun "be" biçimi + V3 (zaman "be" ile ayarlanır)' },
      { type: 'examples', items: [
        { en: 'The report is being written. (şimdi)', tr: 'Rapor yazılıyor.' },
        { en: 'The bridge will be opened. (gelecek)', tr: 'Köprü açılacak.' },
        { en: 'It should be done today.', tr: 'Bugün yapılmalı.' },
      ] },
      { type: 'note', text: 'Modal + edilgen: modal + be + V3 (can be seen, must be finished).' },
    ],
  },
  {
    id: 'b2-reported-speech', level: 'B2', order: 38,
    title: 'Reported Speech (dolaylı anlatım)',
    summary: 'Birinin söylediğini aktarmak.',
    blocks: [
      { type: 'structure', text: 'Zaman bir adım geriye kayar: present → past, will → would, can → could' },
      { type: 'examples', items: [
        { en: '"I am tired" → He said he was tired.', tr: 'Yorgun olduğunu söyledi.' },
        { en: '"I will call" → She said she would call.', tr: 'Arayacağını söyledi.' },
        { en: 'He asked where I lived.', tr: 'Nerede yaşadığımı sordu.' },
      ] },
      { type: 'note', text: 'Sorularda soru kelimesi (where/what) ya da if/whether kullanılır ve cümle düz sıraya döner.' },
    ],
  },
  {
    id: 'b2-deduction', level: 'B2', order: 39,
    title: 'Modals of deduction (must / might / can\'t be)',
    summary: 'Kanıta dayalı tahmin yürütmek.',
    blocks: [
      { type: 'structure', text: 'must be = kesin öyle · might/could be = olabilir · can\'t be = imkânsız' },
      { type: 'examples', items: [
        { en: 'She must be tired.', tr: 'Kesin yorgundur.' },
        { en: 'He might be at home.', tr: 'Evde olabilir.' },
        { en: "That can't be true.", tr: 'Bu doğru olamaz.' },
      ] },
      { type: 'note', text: 'Geçmiş için: must have been, might have gone, can\'t have seen (modal + have + V3).' },
    ],
  },
  {
    id: 'b2-wish', level: 'B2', order: 40,
    title: 'wish / if only',
    summary: 'Keşke: pişmanlık ve dilekler.',
    blocks: [
      { type: 'structure', text: 'Şimdi için: wish + past · Geçmiş için: wish + had + V3' },
      { type: 'examples', items: [
        { en: 'I wish I were taller.', tr: 'Keşke daha uzun olsam.' },
        { en: 'I wish I had studied more.', tr: 'Keşke daha çok çalışsaydım.' },
        { en: 'I wish you would listen.', tr: 'Keşke dinlesen. (sitem)' },
      ] },
      { type: 'mistakes', items: [
        { wrong: 'I wish I am taller.', right: 'I wish I were taller.', note: 'wish + past (were).' },
        { wrong: 'I wish I studied more. (geçmiş pişmanlık)', right: 'I wish I had studied more.', note: 'geçmiş için wish + had + V3.' },
      ] },
    ],
  },
  {
    id: 'b2-future-perfect', level: 'B2', order: 41,
    title: 'Future Continuous & Future Perfect',
    summary: 'Gelecekte süren / tamamlanmış eylemler.',
    blocks: [
      { type: 'structure', text: 'will be + -ing (sürecek) · will have + V3 (tamamlanmış olacak)' },
      { type: 'examples', items: [
        { en: 'This time tomorrow I will be flying.', tr: 'Yarın bu saatte uçuyor olacağım.' },
        { en: 'By 2030 I will have finished school.', tr: '2030\'a kadar okulu bitirmiş olacağım.' },
      ] },
    ],
  },
  {
    id: 'b2-linking', level: 'B2', order: 42,
    title: 'Linking: although / however / despite',
    summary: 'Zıtlık bağlaçlarıyla akıcı cümleler.',
    blocks: [
      { type: 'structure', text: 'although + cümle · despite / in spite of + isim/-ing · however (nokta/;\'den sonra)' },
      { type: 'examples', items: [
        { en: 'Although it was cold, we went out.', tr: 'Soğuk olmasına rağmen çıktık.' },
        { en: 'Despite the rain, we walked.', tr: 'Yağmura rağmen yürüdük.' },
        { en: 'It was hard. However, I finished.', tr: 'Zordu. Yine de bitirdim.' },
      ] },
      { type: 'mistakes', items: [
        { wrong: 'Despite it was cold…', right: 'Although it was cold…', note: 'despite + cümle olmaz; although + cümle.' },
        { wrong: 'Although the rain…', right: 'Despite the rain…', note: 'isim → despite/in spite of.' },
        { wrong: 'Although it was hard, however I finished.', right: 'Although it was hard, I finished.', note: 'although ve however aynı cümlede birlikte kullanılmaz.' },
      ] },
    ],
  },
];

// Her konu için tek soruluk mini test
const QUIZZES: Record<string, GrammarQuiz> = {
  'a1-intro': { q: 'Hangisi "o (kadın)" demektir?', options: ['he', 'she', 'it'], answer: 1 },
  'a1-tobe': { q: 'They ___ at home.', options: ['is', 'am', 'are'], answer: 2, explain: 'They ile "are" kullanılır.' },
  'a1-articles': { q: '___ apple (bir elma)', options: ['a', 'an', 'the'], answer: 1, explain: 'Sesli harfle başladığı için "an".' },
  'a1-plurals': { q: '"city" çoğulu?', options: ['citys', 'cities', 'cityes'], answer: 1, explain: 'Ünsüz + y → -ies.' },
  'a1-demonstratives': { q: 'Uzaktaki çoğul nesneler için?', options: ['this', 'these', 'those'], answer: 2 },
  'a1-havegot': { q: 'She ___ got blue eyes.', options: ['have', 'has', 'is'], answer: 1, explain: 'He/She/It ile "has".' },
  'a1-present-simple': { q: 'He ___ coffee.', options: ['like', 'likes', 'liking'], answer: 1, explain: '3. tekil kişide fiile -s eklenir.' },
  'a1-present-simple-neg': { q: 'She ___ like tea.', options: ["don't", "doesn't", 'not'], answer: 1, explain: 'He/She/It ile "doesn\'t".' },
  'a1-adverbs-frequency': { q: '"asla" hangisi?', options: ['always', 'often', 'never'], answer: 2 },
  'a1-there-is': { q: '___ two cats in the garden.', options: ['There is', 'There are', 'It is'], answer: 1, explain: 'Çoğul → There are.' },
  'a1-can': { q: 'She can ___.', options: ['swims', 'swim', 'swimming'], answer: 1, explain: 'can\'dan sonra fiil yalın kalır.' },
  'a1-possessive': { q: '"Tom\'un arabası"?', options: ["Tom car", "Tom's car", 'car Tom'], answer: 1 },
  'a1-prepositions': { q: 'I get up ___ 7 o\'clock.', options: ['in', 'on', 'at'], answer: 2, explain: 'Saatlerle "at".' },
  'a1-present-continuous': { q: 'I ___ reading now.', options: ['am', 'is', 'are'], answer: 0, explain: 'I ile "am".' },

  'a2-was-were': { q: 'They ___ at school.', options: ['was', 'were', 'are'], answer: 1 },
  'a2-past-regular': { q: '"watch" geçmiş hali?', options: ['watched', 'watchs', 'watening'], answer: 0 },
  'a2-past-irregular': { q: '"go" geçmiş hali?', options: ['goed', 'went', 'gone'], answer: 1 },
  'a2-simple-vs-cont': { q: 'Look! It ___ right now.', options: ['rains', 'is raining', 'rained'], answer: 1, explain: 'Şu an olan → Present Continuous.' },
  'a2-quantifiers': { q: 'How ___ water?', options: ['many', 'much', 'any'], answer: 1, explain: 'water sayılamaz → much.' },
  'a2-comparatives': { q: 'This car is ___ than that.', options: ['fast', 'faster', 'fastest'], answer: 1 },
  'a2-superlatives': { q: 'the ___ building (en yüksek)', options: ['taller', 'tallest', 'most tall'], answer: 1 },
  'a2-going-to': { q: 'I ___ going to study.', options: ['am', 'is', 'will'], answer: 0 },
  'a2-will': { q: 'Tahmin: It ___ rain tomorrow.', options: ['will', 'is', 'going'], answer: 0 },
  'a2-past-continuous': { q: 'I ___ sleeping at 11 pm.', options: ['am', 'was', 'were'], answer: 1 },
  'a2-present-perfect': { q: 'I have ___ my work.', options: ['finish', 'finished', 'finishing'], answer: 1, explain: 'have + V3.' },

  'b1-pp-vs-past': { q: 'I ___ Paris in 2019.', options: ['visited', 'have visited', 'visit'], answer: 0, explain: 'Belirli zaman (2019) → Past Simple.' },
  'b1-pp-continuous': { q: 'I have ___ studying for 2 hours.', options: ['been', 'being', 'be'], answer: 0 },
  'b1-past-perfect': { q: 'The train ___ left when I arrived.', options: ['has', 'had', 'have'], answer: 1 },
  'b1-first-conditional': { q: 'If it ___, I will stay home.', options: ['rains', 'will rain', 'rained'], answer: 0, explain: 'If kısmında will olmaz.' },
  'b1-second-conditional': { q: 'If I ___ money, I would travel.', options: ['have', 'had', 'will have'], answer: 1 },
  'b1-modals-obligation': { q: '"gerek yok" anlamı?', options: ["mustn't", "don't have to", 'must'], answer: 1, explain: "mustn't = yasak; don't have to = gerek yok." },
  'b1-used-to': { q: 'I ___ play the guitar. (eskiden)', options: ['use to', 'used to', 'am used to'], answer: 1 },
  'b1-passive-intro': { q: 'The house ___ built in 1990.', options: ['was', 'is', 'has'], answer: 0, explain: 'Geçmiş edilgen → was + V3.' },
  'b1-relative': { q: 'The man ___ called is my boss.', options: ['which', 'who', 'where'], answer: 1, explain: 'İnsan → who.' },
  'b1-gerund-infinitive': { q: 'I enjoy ___.', options: ['read', 'to read', 'reading'], answer: 2, explain: 'enjoy + -ing.' },

  'b2-third-conditional': { q: 'If I had studied, I ___ passed.', options: ['would', 'would have', 'will have'], answer: 1 },
  'b2-passive-all': { q: 'The report is ___ written now.', options: ['being', 'been', 'be'], answer: 0 },
  'b2-reported-speech': { q: '"I am tired" → He said he ___ tired.', options: ['is', 'was', 'were'], answer: 1, explain: 'Zaman bir adım geriye kayar.' },
  'b2-deduction': { q: 'That ___ be true! (imkânsız)', options: ["can't", 'must', 'might'], answer: 0 },
  'b2-wish': { q: 'I wish I ___ taller.', options: ['am', 'were', 'was'], answer: 1, explain: 'wish + were (hayali).' },
  'b2-future-perfect': { q: 'By 2030 I ___ finished school.', options: ['will', 'will be', 'will have'], answer: 2 },
  'b2-linking': { q: '___ the rain, we walked.', options: ['Although', 'Despite', 'However'], answer: 1, explain: 'Despite + isim (the rain).' },
};
for (const l of GRAMMAR) l.quiz = QUIZZES[l.id];

export const GRAMMAR_LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2'];
export const grammarByLevel = (l: Level) => GRAMMAR.filter((g) => g.level === l).sort((a, b) => a.order - b.order);
export const grammarById = (id: string) => GRAMMAR.find((g) => g.id === id);
