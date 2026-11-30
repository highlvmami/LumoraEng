import { Level } from './words';

export type GrammarBlock =
  | { type: 'p'; text: string }
  | { type: 'structure'; text: string }
  | { type: 'examples'; items: { en: string; tr: string }[] }
  | { type: 'note'; text: string }
  | { type: 'heading'; text: string };

export type GrammarLesson = {
  id: string;
  level: Level;
  order: number;
  title: string;
  summary: string;
  blocks: GrammarBlock[];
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
    ],
  },
  {
    id: 'a1-plurals', level: 'A1', order: 4,
    title: 'Çoğullar (plurals)',
    summary: 'Birden fazla nesneyi anlatmak.',
    blocks: [
      { type: 'structure', text: 'Çoğu isim + s · -s/-sh/-ch/-x + es · ünsüz+y → -ies' },
      { type: 'examples', items: [
        { en: 'book → books', tr: 'kitap → kitaplar' },
        { en: 'box → boxes', tr: 'kutu → kutular' },
        { en: 'city → cities', tr: 'şehir → şehirler' },
      ] },
      { type: 'heading', text: 'Düzensiz çoğullar' },
      { type: 'examples', items: [
        { en: 'man → men', tr: 'adam → adamlar' },
        { en: 'woman → women', tr: 'kadın → kadınlar' },
        { en: 'child → children', tr: 'çocuk → çocuklar' },
        { en: 'foot → feet', tr: 'ayak → ayaklar' },
      ] },
      { type: 'note', text: 'Bazı isimler değişmez: one fish → two fish, one sheep → two sheep.' },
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
      { type: 'p', text: 'Geniş zaman; her gün yaptığımız şeyler, alışkanlıklar ve değişmeyen gerçekler için kullanılır.' },
      { type: 'structure', text: 'I/You/We/They + fiil · He/She/It + fiil + s' },
      { type: 'examples', items: [
        { en: 'I work in an office.', tr: 'Ofiste çalışırım.' },
        { en: 'She likes coffee.', tr: 'O kahveyi sever.' },
        { en: 'The sun rises in the east.', tr: 'Güneş doğudan doğar.' },
      ] },
      { type: 'note', text: 'En sık yapılan hata: üçüncü tekil kişide (he/she/it) fiile -s eklemeyi unutmak. He play ❌ → He plays ✅.' },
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
      { type: 'note', text: 'can\'tan sonra fiil yalın kalır, -s almaz: She can sings ❌ → She can sing ✅.' },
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
      { type: 'structure', text: 'am / is / are + fiil-ing' },
      { type: 'examples', items: [
        { en: 'I am reading a book.', tr: 'Bir kitap okuyorum.' },
        { en: 'She is cooking now.', tr: 'O şu an yemek yapıyor.' },
        { en: 'They are playing outside.', tr: 'Onlar dışarıda oynuyor.' },
      ] },
      { type: 'note', text: 'now, at the moment, right now gibi zaman ifadeleriyle sık kullanılır. "to be" fiilini unutma: I reading ❌ → I am reading ✅.' },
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
      { type: 'structure', text: 'fiil + ed (özneye göre değişmez)' },
      { type: 'examples', items: [
        { en: 'I worked yesterday.', tr: 'Dün çalıştım.' },
        { en: 'She watched a film.', tr: 'O bir film izledi.' },
        { en: 'We played football.', tr: 'Futbol oynadık.' },
      ] },
      { type: 'note', text: 'Yazım: like → liked (sondaki e), stop → stopped (ünsüz çift), study → studied (y → ied).' },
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
      { type: 'note', text: 'like, know, want, love gibi "durum" fiilleri genelde -ing almaz: I am knowing ❌ → I know ✅.' },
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
      { type: 'note', text: 'water, money, time, information sayılamaz (çoğul olmaz): informations ❌ → information ✅.' },
    ],
  },
  {
    id: 'a2-comparatives', level: 'A2', order: 20,
    title: 'Comparatives (karşılaştırma)',
    summary: 'İki şeyi karşılaştırmak: daha ...',
    blocks: [
      { type: 'structure', text: 'Kısa sıfat + er + than · Uzun sıfat: more + sıfat + than' },
      { type: 'examples', items: [
        { en: 'Taller than me.', tr: 'Benden daha uzun.' },
        { en: 'This is more expensive than that.', tr: 'Bu şundan daha pahalı.' },
      ] },
      { type: 'heading', text: 'Düzensiz' },
      { type: 'examples', items: [
        { en: 'good → better', tr: 'iyi → daha iyi' },
        { en: 'bad → worse', tr: 'kötü → daha kötü' },
      ] },
    ],
  },
  {
    id: 'a2-superlatives', level: 'A2', order: 21,
    title: 'Superlatives (en üstünlük)',
    summary: 'Bir grupta "en ...".',
    blocks: [
      { type: 'structure', text: 'the + kısa sıfat + est · the most + uzun sıfat' },
      { type: 'examples', items: [
        { en: 'the tallest building', tr: 'en yüksek bina' },
        { en: 'the most beautiful city', tr: 'en güzel şehir' },
        { en: 'the best day', tr: 'en iyi gün' },
      ] },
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
    ],
  },
];

export const GRAMMAR_LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2'];
export const grammarByLevel = (l: Level) => GRAMMAR.filter((g) => g.level === l).sort((a, b) => a.order - b.order);
export const grammarById = (id: string) => GRAMMAR.find((g) => g.id === id);
