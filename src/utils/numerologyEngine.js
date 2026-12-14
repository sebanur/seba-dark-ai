// SEBA DARK Pythagorean Numerology Calculation Engine
// Independent, deterministic calculations with Master Numbers (11, 22, 33)

// Pythagorean Letter Value Table (Supports Turkish & International characters)
const PYTHAGOREAN_VALUES = {
  A: 1, J: 1, S: 1, Ş: 1,
  B: 2, K: 2, T: 2,
  C: 3, Ç: 3, L: 3, U: 3, Ü: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, Ö: 6, X: 6,
  G: 7, Ğ: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, İ: 9, R: 9
};

const VOWELS = new Set(['A', 'E', 'I', 'İ', 'O', 'Ö', 'U', 'Ü']);

const KARMIC_DEBT_NUMBERS = {
  13: { code: "13/4", title: "Karmik Borç 13/4: Sabır & Odaklı İnşa", lesson: "Kestirme yollardan kaçınıp istikrarlı emek ve öz disiplinle kalıcı başarı kurma dersi." },
  14: { code: "14/5", title: "Karmik Borç 14/5: Özgürlük & Ölçülülük", lesson: "Değişim ve haz arzusunu dengeleyerek bağlanma korkusunu aşma ve özgürlüğü bilgelikle kullanma dersi." },
  16: { code: "16/7", title: "Karmik Borç 16/7: Ego Çözülmesi & Uyanış", lesson: "Sahte gururu bırakıp içsel hakikate, alçakgönüllülüğe ve ruhsal yeniden doğuşa açılma dersi." },
  19: { code: "19/1", title: "Karmik Borç 19/1: Bağımsızlık & İşbirliği", lesson: "Gücü bencilce değil başkalarına ilham veren adil bir liderlikle paylaşma dersi." }
};

// Reduce a number to a single digit (1-9) or preserve Master Numbers (11, 22, 33)
export function reduceNumber(num, preserveMaster = true) {
  if (num === 0) return 0;
  let current = num;
  while (current > 9) {
    if (preserveMaster && (current === 11 || current === 22 || current === 33)) {
      return current;
    }
    const digits = current.toString().split('').map(Number);
    current = digits.reduce((acc, d) => acc + d, 0);
  }
  return current;
}

function reduceWithKarmicTrace(num, preserveMaster = true) {
  if (num === 0) return { value: 0, karmicDebt: null };
  let current = num;
  let karmicDebt = KARMIC_DEBT_NUMBERS[current] || null;
  while (current > 9) {
    if (preserveMaster && (current === 11 || current === 22 || current === 33)) {
      return { value: current, karmicDebt };
    }
    const digits = current.toString().split('').map(Number);
    current = digits.reduce((acc, d) => acc + d, 0);
    if (!karmicDebt && KARMIC_DEBT_NUMBERS[current]) {
      karmicDebt = KARMIC_DEBT_NUMBERS[current];
    }
  }
  return { value: current, karmicDebt };
}

// Convert a string to clean uppercase letters
function cleanString(str) {
  if (!str) return '';
  return str.toLocaleUpperCase('tr-TR').replace(/[^A-ZÇĞİIÖŞÜ]/g, '');
}

// Number Archetypes and Interpretations Database
export const NUMBER_ARCHETYPES = {
  1: {
    title: "Öncü & Lider",
    archetype: "Birey, Başlangıç, İrade",
    element: "Ateş",
    planet: "Güneş",
    keywords: ["Özgünlük", "Liderlik", "Bağımsızlık", "Cesaret", "İnisiyatif"],
    summary: "1 sayısı yeni başlangıçların, bireyselliğin ve sınırsız yaratıcı iradenin simgesidir. Başkalarının izinden gitmek yerine kendi yolunu açan öncülerdir.",
    strengths: "Yüksek inisiyatif alma becerisi, kararlılık, vizyonerlik, özgün düşünme.",
    challenges: "Aşırı bireysellik, sabırsızlık, başkalarını dinlemekte zorlanma, yalnızlık hissi.",
    spiritualAdvice: "Kendi gücüne güven ama başkalarıyla işbirliğinin sinerjisini küçümseme."
  },
  2: {
    title: "Diplomat & Barış Yapıcı",
    archetype: "Denge, Sezgi, Uyum",
    element: "Su",
    planet: "Ay",
    keywords: ["Uyum", "Empati", "İşbirliği", "Duyarlılık", "Arabuluculuk"],
    summary: "2 sayısı ikiliklerin dengesini, derin sezgileri ve birleştirici sevgiyi temsil eder. Gücünü zorbalıktan değil, zarafet ve diplomasiden alır.",
    strengths: "Derin sezgisel zeka, yüksek empati, çatışmaları yatıştırma, sadakat.",
    challenges: "Aşırı alınganlık, hayır diyememe, bağımlı ilişki kalıpları, kararsızlık.",
    spiritualAdvice: "Kendi sınırlarını net çizerek başkalarına koşulsuz sevgi sun."
  },
  3: {
    title: "Sanatçı & İletişimci",
    archetype: "İfade, Yaşam Neşesi, Yaratıcılık",
    element: "Hava",
    planet: "Jüpiter",
    keywords: ["Yaratıcılık", "Neşe", "İfade", "Sosyal Çekim", "İlham"],
    summary: "3 sayısı yaşamın kutlamasıdır. Kelimelerle, sanatla ve pozitif enerjiyle etrafını aydınlatan, içsel ışığını dış dünyaya aktaran arketiptir.",
    strengths: "Etkileyici konuşma ve yazma yeteneği, mizah, sanatsal ilham, iyimserlik.",
    challenges: "Enerjiyi dağıtma, yüzeysellik riski, eleştirilere karşı aşırı hassasiyet.",
    spiritualAdvice: "Yaratıcı enerjini tek bir odak üzerinde yoğunlaştırarak kalıcı eserler üret."
  },
  4: {
    title: "İnşa Eden & Usta Mimar",
    archetype: "Düzen, Temel, Güvenilirlik",
    element: "Toprak",
    planet: "Satürn / Uranüs",
    keywords: ["Disiplin", "İstikrar", "Sistem", "Pratiklik", "Sorumluluk"],
    summary: "4 sayısı somut gerçekliğin, sarsılmaz temellerin ve sabırlı çalışmanın sayısıdır. Hayalleri yeryüzünde elle tutulur yapılara dönüştürür.",
    strengths: "Kusursuz planlama, dayanıklılık, güvenilirlik, metodik çalışma.",
    challenges: "Değişime direnç, aşırı katılık, esneklik eksikliği, işkoliklik.",
    spiritualAdvice: "Düzen kurarken hayatın akışına ve sürprizlerine de alan bırak."
  },
  5: {
    title: "Gezgin & Özgür Ruh",
    archetype: "Macera, Değişim, Deneyim",
    element: "Hava / Ateş",
    planet: "Merkür",
    keywords: ["Özgürlük", "Değişim", "Merak", "Çok Yönlülük", "Dinamizm"],
    summary: "5 sayısı 5 duyunun ve sınırsız deneyimin sayısıdır. Rutinleri yıkan, yeni kültürler ve fikirler peşinde koşan evrensel gezgindir.",
    strengths: "Hızlı adaptasyon, keskin zeka, merak, karizma, yenilikçilik.",
    challenges: "Huzursuzluk, çabuk sıkılma, bağlanma korkusu, taahhütlerden kaçış.",
    spiritualAdvice: "Gerçek özgürlük kaçmak değil; içsel merkezini bulup dünyayı keşfetmektir."
  },
  6: {
    title: "Şifacı & Koruyucu",
    archetype: "Sevgi, Sorumluluk, Aile",
    element: "Toprak / Su",
    planet: "Venüs",
    keywords: ["Şefkat", "Sorumluluk", "Ev & Aile", "Hizmet", "Güzellik"],
    summary: "6 sayısı koşulsuz sevginin, yuva bilincinin ve toplumsal şifanın sayısıdır. Sevdiklerini koruyan, güzellik ve uyum yaratan kalptir.",
    strengths: "Derin fedakarlık, danışmanlık yeteneği, estetik zevk, aile bağları.",
    challenges: "Mükemmeliyetçilik, başkalarının hayatına aşırı müdahale, kurban rolü.",
    spiritualAdvice: "Başkalarını iyileştirmeden önce kendi ruhunu ve ihtiyaçlarını besle."
  },
  7: {
    title: "Mistik & Hakikat Arayıcısı",
    archetype: "Bilgelik, İnziva, Analiz",
    element: "Su / Hava",
    planet: "Neptün / Uranüs",
    keywords: ["İçsel Bilgelik", "Gizem", "Felsefe", "Analitik Zihin", "Ruhsallık"],
    summary: "7 sayısı görünenin ardındaki görünmeyeni araştıran derin filozof ve mistiktir. Yalnızlıkta evrenin sırlarını çözer.",
    strengths: "Derin kavrayış, keskin sezgiler, araştırma dehası, ruhsal derinlik.",
    challenges: "Sosyal yabancılaşma, aşırı şüphecilik, duyguları bastırma, soğukluk.",
    spiritualAdvice: "Aklının sınırlarını aşmak için kalbinin sezgisel fısıltılarına güven."
  },
  8: {
    title: "Egemen & Güç Yöneticisi",
    archetype: "Bolluk, Otorite, Karma",
    element: "Toprak / Ateş",
    planet: "Satürn",
    keywords: ["Maddi Güç", "Karmik Denge", "Başarı", "Liderlik", "Vizyon"],
    summary: "8 sayısı sonsuzluğun ve maddi-manevi dengenin sayısıdır. Büyük projeleri yöneten, bereketi ve karmik adalet yasasını işleten güçtür.",
    strengths: "Finansal zeka, büyük organizasyon yeteneği, sarsılmaz irade, liderlik.",
    challenges: "Güç tutkusu, materyalizm riski, duygusal katılık, kontrol takıntısı.",
    spiritualAdvice: "Maddi güç ancak yüksek bir amaca ve başkalarının hizmetine adandığında kalıcıdır."
  },
  9: {
    title: "Evrensel Bilge & İnsancıl Ruh",
    archetype: "Tamamlanma, Fedakarlık, Aydınlanma",
    element: "Ateş / Su",
    planet: "Mars / Jüpiter",
    keywords: ["Kozmik Sevgi", "Tamamlanma", "İnsancıllık", "Geniş Görüş", "Bağışlama"],
    summary: "9 sayısı döngülerin tamamlanışını ve insanlığa adanmış sevgiyi simgeler. Tüm sayıların tecrübesini bünyesinde taşıyan yaşlı ruhtur.",
    strengths: "Evrensel empati, sanatsal ilham, önyargısız yaklaşım, cömertlik.",
    challenges: "Geçmişi bırakamama, hayal kırıklıkları, aşırı dramatik tepkiler.",
    spiritualAdvice: "Eski döngüleri sevgiyle uğurla; her bitiş yeni bir uyanışın kapısıdır."
  },
  11: {
    title: "Üstat Sayı 11: Sezgisel Aydınlatıcı",
    archetype: "Manevi Kanal, Yüksek Sezgi, İlham",
    element: "Hava / Ateş",
    planet: "Uranüs / Neptün",
    isMaster: true,
    keywords: ["Manevi Işık", "Vizyonerlik", "Psişik Sezgi", "Kozmik İndirme", "Rehberlik"],
    summary: "11, Üstat Sayıların ilkidir. Evrensel ışığın kanalı olarak dünyaya ilham ve ruhsal uyanış getirmek üzere doğmuş yüksek titreşimli bir ruhtur.",
    strengths: "Olağanüstü sezgisel radar, vizyoner liderlik, insanları uyandırma gücü.",
    challenges: "Aşırı sinirsel gerginlik, yüksek beklentilerin yarattığı kaygı, anlaşılamama hissi.",
    spiritualAdvice: "Yüksek enerjini topraklamayı öğren; ışığın karanlık dünyalara rehberlik etsin."
  },
  22: {
    title: "Üstat Sayı 22: Kozmik Mimar",
    archetype: "Kolektif İnşaatçı, Somutlaştırıcı, Deha",
    element: "Toprak / Hava",
    planet: "Plüton / Satürn",
    isMaster: true,
    keywords: ["Küresel Vizyon", "Kolektif Hizmet", "Büyük İnşa", "Sarsılmaz İrade"],
    summary: "22, numerolojinin en güçlü sayısıdır (Master Builder). En yüce manevi idealleri dahi yeryüzünde somut, işleyen sistemlere dönüştürme kudretine sahiptir.",
    strengths: "Geniş ölçekli vizyon, pratik deha, insanlık yararına kalıcı sistemler kurma.",
    challenges: "Büyük sorumlulukların ezici baskısı, başarısızlık korkusu, katılık.",
    spiritualAdvice: "Hayallerinin büyüklüğünden korkma; evren seni bu vizyonu inşa etmen için seçti."
  },
  33: {
    title: "Üstat Sayı 33: Şefkat Rehberi (Master Teacher)",
    archetype: "Koşulsuz Sevgi, Evrensel Şifa, Koruyucu",
    element: "Su / Toprak",
    planet: "Venüs / Neptün",
    isMaster: true,
    keywords: ["Kozmik Şefkat", "Fedakar Hizmet", "Ruhsal Öğretmenlik", "Şifa"],
    summary: "33 sayısı koşulsuz evrensel sevginin ve ruhsal öğretmenliğin zirvesidir. Kendi egosunu aşarak insanlığın acılarını dindirmeye adanmış bir misyondur.",
    strengths: "Eşsiz manevi şefkat, dönüştürücü sevgi gücü, şifa yayma.",
    challenges: "Başkalarının yükünü aşırı üstlenme, kendini tüketme, şehit psikolojisi.",
    spiritualAdvice: "Sonsuz sevgini dünyaya sunarken kendi beden tapınağına da hürmet et."
  }
};

// Safe date parser for YYYY-MM-DD
function parseBirthDate(birthDateStr = "1996-12-14") {
  const parts = (birthDateStr || "1996-12-14").split('-');
  return {
    y: parseInt(parts[0], 10) || 1996,
    m: parseInt(parts[1], 10) || 12,
    d: parseInt(parts[2], 10) || 14
  };
}

// Calculate Life Path Number (Hayat Yolu Sayısı)
export function calculateLifePathNumber(birthDateStr) {
  const { y, m, d } = parseBirthDate(birthDateStr);

  // Pythagorean method reduces month, day, year separately first
  const rMonth = reduceNumber(m);
  const rDay = reduceNumber(d);
  const rYear = reduceNumber(y);

  const rawSum = rMonth + rDay + rYear;
  const trace = reduceWithKarmicTrace(rawSum);
  const lifePath = trace.value;

  return {
    value: lifePath,
    karmicDebt: trace.karmicDebt,
    formula: `Ay (${m} → ${rMonth}) + Gün (${d} → ${rDay}) + Yıl (${y} → ${rYear}) = ${rawSum} → ${lifePath}`,
    meta: NUMBER_ARCHETYPES[lifePath] || NUMBER_ARCHETYPES[1]
  };
}

// Calculate Birthday Number (Doğum Günü Sayısı)
export function calculateBirthdayNumber(birthDateStr) {
  const { d: day } = parseBirthDate(birthDateStr);
  const trace = reduceWithKarmicTrace(day);
  const bNumber = trace.value;
  return {
    day,
    value: bNumber,
    karmicDebt: trace.karmicDebt,
    formula: `Doğum Günü: ${day} → ${bNumber}`,
    meta: NUMBER_ARCHETYPES[bNumber] || NUMBER_ARCHETYPES[1]
  };
}

// Calculate Name-based Numbers: Expression, Soul Urge, Personality
export function calculateNameNumbers(fullName) {
  const cleanName = cleanString(fullName);
  if (!cleanName) return null;

  let totalSum = 0;
  let vowelsSum = 0;
  let consonantsSum = 0;

  const letterBreakdown = [];

  for (const char of cleanName) {
    const val = PYTHAGOREAN_VALUES[char] || 0;
    const isVowel = VOWELS.has(char);

    totalSum += val;
    if (isVowel) {
      vowelsSum += val;
    } else {
      consonantsSum += val;
    }

    letterBreakdown.push({ char, val, isVowel });
  }

  const expTrace = reduceWithKarmicTrace(totalSum);
  const suTrace = reduceWithKarmicTrace(vowelsSum);
  const persTrace = reduceWithKarmicTrace(consonantsSum);

  return {
    fullName,
    cleanName,
    letterCount: cleanName.length,
    letterBreakdown,
    expression: {
      value: expTrace.value,
      karmicDebt: expTrace.karmicDebt,
      rawSum: totalSum,
      formula: `Tüm Harflerin Toplamı = ${totalSum} → ${expTrace.value}`,
      meta: NUMBER_ARCHETYPES[expTrace.value] || NUMBER_ARCHETYPES[1]
    },
    soulUrge: {
      value: suTrace.value,
      karmicDebt: suTrace.karmicDebt,
      rawSum: vowelsSum,
      formula: `Sesli Harflerin Toplamı = ${vowelsSum} → ${suTrace.value}`,
      meta: NUMBER_ARCHETYPES[suTrace.value] || NUMBER_ARCHETYPES[1]
    },
    personality: {
      value: persTrace.value,
      karmicDebt: persTrace.karmicDebt,
      rawSum: consonantsSum,
      formula: `Sessiz Harflerin Toplamı = ${consonantsSum} → ${persTrace.value}`,
      meta: NUMBER_ARCHETYPES[persTrace.value] || NUMBER_ARCHETYPES[1]
    }
  };
}

// Calculate Maturity Number (Olgunluk Sayısı = Life Path + Expression)
export function calculateMaturityNumber(lifePathNum, expressionNum) {
  if (!expressionNum) return null;
  const rawSum = lifePathNum + expressionNum;
  const maturity = reduceNumber(rawSum);
  return {
    value: maturity,
    formula: `Hayat Yolu (${lifePathNum}) + İfade Sayısı (${expressionNum}) = ${rawSum} → ${maturity}`,
    meta: NUMBER_ARCHETYPES[maturity] || NUMBER_ARCHETYPES[1]
  };
}

// Calculate Numerological Personal Cycles (Personal Year, Month, Day)
export function calculatePersonalCycles(birthDateStr, targetDate = new Date()) {
  const { m, d } = parseBirthDate(birthDateStr);
  const curYear = targetDate.getFullYear();
  const curMonth = targetDate.getMonth() + 1;
  const curDay = targetDate.getDate();

  const rMonth = reduceNumber(m);
  const rDay = reduceNumber(d);
  const rCurYear = reduceNumber(curYear);

  // Personal Year = reduced month + reduced day + reduced current year
  const rawYearSum = rMonth + rDay + rCurYear;
  const personalYear = reduceNumber(rawYearSum);

  // Personal Month = Personal Year + Current Calendar Month
  const rawMonthSum = personalYear + curMonth;
  const personalMonth = reduceNumber(rawMonthSum);

  // Personal Day = Personal Month + Current Calendar Day
  const rawDaySum = personalMonth + curDay;
  const personalDay = reduceNumber(rawDaySum);

  const cycleTitles = {
    1: "Yeni Başlangıçlar & İnisiyatif",
    2: "Uyum, Sabır & İşbirliği",
    3: "Yaratıcı İfade & Sosyal Akış",
    4: "Temel İnşa & Disiplin",
    5: "Değişim, Özgürlük & Keşif",
    6: "Sorumluluk, Şifa & Yuva",
    7: "İçsel Bilgelik & İnziva",
    8: "Güç, Bolluk & Karmik Hasat",
    9: "Tamamlanma & Arınma",
    11: "Üstat İlham & Ruhsal Uyanış",
    22: "Kozmik İnşa & Büyük Vizyon",
    33: "Evrensel Şefkat & Rehberlik"
  };

  const cycleThemes = {
    1: "Yeni başlangıçlar, bağımsızlık tohumları, yeni projelere cesaretle adım atma dönemi.",
    2: "İlişkiler, sabır, işbirlikleri, diplomasi ve içsel tohumların filizlenmesini bekleme dönemi.",
    3: "Kendini ifade etme, yaratıcılık, sosyal genişleme, seyahat ve yaşam neşesi dönemi.",
    4: "Sıkı çalışma, temel kurma, düzen, sağlık ve geleceğin altyapısını inşa etme dönemi.",
    5: "Özgürlük, beklenmedik değişimler, macera, seyahat ve eski kalıpları yıkma dönemi.",
    6: "Aile, yuva, ilişkilerde sorumluluk, şifa ve sevdiklerine hizmet etme dönemi.",
    7: "İçsel sorgulama, ruhsal derinleşme, yalnızlıkta arınma ve bilgelik dönemi.",
    8: "Maddi başarı, kariyer gücü, finansal bereket, otorite ve karmik hasat dönemi.",
    9: "Tamamlanma, bitişler, affetme, eski yükleri bırakma ve yeni 9 yıllık döngüye hazırlanma dönemi.",
    11: "Yüksek ilham, ruhsal uyanış ve vizyoner sezgilerin parladığı üstat döngü.",
    22: "Büyük ölçekli hayalleri gerçeğe dönüştürme ve kolektif sistemler kurma dönemi.",
    33: "Koşulsuz sevgi, şifa ve başkalarına rehberlik etme titreşimi."
  };

  return {
    targetDateFormatted: targetDate.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
    personalYear: {
      year: curYear,
      value: personalYear,
      title: cycleTitles[personalYear] || cycleTitles[1],
      theme: cycleThemes[personalYear] || cycleThemes[1],
      description: cycleThemes[personalYear] || cycleThemes[1],
      formula: `Ay (${rMonth}) + Gün (${rDay}) + Güncel Yıl (${curYear} → ${rCurYear}) = ${rawYearSum} → ${personalYear}`
    },
    personalMonth: {
      month: curMonth,
      value: personalMonth,
      title: cycleTitles[personalMonth] || cycleTitles[1],
      theme: cycleThemes[personalMonth] || cycleThemes[1],
      description: cycleThemes[personalMonth] || cycleThemes[1],
      formula: `Kişisel Yıl (${personalYear}) + Güncel Ay (${curMonth}) = ${rawMonthSum} → ${personalMonth}`
    },
    personalDay: {
      day: curDay,
      value: personalDay,
      title: cycleTitles[personalDay] || cycleTitles[1],
      theme: cycleThemes[personalDay] || cycleThemes[1],
      description: cycleThemes[personalDay] || cycleThemes[1],
      formula: `Kişisel Ay (${personalMonth}) + Güncel Gün (${curDay}) = ${rawDaySum} → ${personalDay}`
    }
  };
}

// Calculate Pinnacle Cycles (4 Zirve Dönemi)
export function calculatePinnacles(birthDateStr, lifePathValue, currentAge = null) {
  const { y, m, d } = parseBirthDate(birthDateStr);

  const rM = reduceNumber(m);
  const rD = reduceNumber(d);
  const rY = reduceNumber(y);

  // 1st Pinnacle = Month + Day
  const p1 = reduceNumber(rM + rD);
  // 2nd Pinnacle = Day + Year
  const p2 = reduceNumber(rD + rY);
  // 3rd Pinnacle = 1st Pinnacle + 2nd Pinnacle
  const p3 = reduceNumber(p1 + p2);
  // 4th Pinnacle = Month + Year
  const p4 = reduceNumber(rM + rY);

  const endAge1 = 36 - reduceNumber(lifePathValue, false);
  const endAge2 = endAge1 + 9;
  const endAge3 = endAge2 + 9;

  return [
    {
      num: 1,
      title: "1. Zirve (İlk Gençlik)",
      ageRange: `0 – ${endAge1} Yaş`,
      isActive: currentAge !== null ? currentAge <= endAge1 : false,
      value: p1,
      meta: NUMBER_ARCHETYPES[p1] || NUMBER_ARCHETYPES[1],
      theme: "Kişiliğin oluşumu ve temel yeteneklerin keşfedildiği ilk kozmik yükseliş."
    },
    {
      num: 2,
      title: "2. Zirve (Üretim & Kariyer)",
      ageRange: `${endAge1 + 1} – ${endAge2} Yaş`,
      isActive: currentAge !== null ? currentAge > endAge1 && currentAge <= endAge2 : false,
      value: p2,
      meta: NUMBER_ARCHETYPES[p2] || NUMBER_ARCHETYPES[1],
      theme: "Topluma katkı sağlama, bağımsız aile ve iş temellerinin atıldığı 9 yıllık genişleme."
    },
    {
      num: 3,
      title: "3. Zirve (Olgunluk & Ustalık)",
      ageRange: `${endAge2 + 1} – ${endAge3} Yaş`,
      isActive: currentAge !== null ? currentAge > endAge2 && currentAge <= endAge3 : false,
      value: p3,
      meta: NUMBER_ARCHETYPES[p3] || NUMBER_ARCHETYPES[1],
      theme: "Kazanılan hayat tecrübesinin bilgeliğe dönüştüğü ve içsel dengenin sağlandığı dönem."
    },
    {
      num: 4,
      title: "4. Zirve (Miras & Bilgelik)",
      ageRange: `${endAge3 + 1}+ Yaş`,
      isActive: currentAge !== null ? currentAge > endAge3 : false,
      value: p4,
      meta: NUMBER_ARCHETYPES[p4] || NUMBER_ARCHETYPES[1],
      theme: "Yaşamın taçlanması, manevi miras ve evrensel anlayışa ulaşılan altın çağ."
    }
  ];
}

// Calculate Challenge Numbers (4 Meydan Okuma Sayısı)
export function calculateChallenges(birthDateStr) {
  const { y, m, d } = parseBirthDate(birthDateStr);

  const rM = reduceNumber(m, false);
  const rD = reduceNumber(d, false);
  const rY = reduceNumber(y, false);

  const c1 = Math.abs(rM - rD);
  const c2 = Math.abs(rD - rY);
  const c3 = Math.abs(c1 - c2);
  const c4 = Math.abs(rM - rY);

  const challengeMeanings = {
    0: "Seçim Özgürlüğü Meydan Okuması: Önünde belirgin bir engel yok; kendi yolunu yaratma sorumluluğu sana aittir.",
    1: "Bireysellik Sınavı: Kendi ayakların üzerinde durmak ve başkalarının gölgesinden çıkıp liderliği üstlenmek.",
    2: "Hassasiyet & Uyum Sınavı: Aşırı alınganlıktan kurtulup sınırlarını korurken şefkatli kalabilmek.",
    3: "Kendini İfade Sınavı: Yeteneklerini bastırmadan özgün sesini dünyaya duyurabilmek.",
    4: "Disiplin & Düzen Sınavı: Tembellik veya dağınıklıktan kaçınıp sabırlı temeller inşa etmek.",
    5: "Özgürlük & Denge Sınavı: Değişim arzusunu sorumsuzluğa dönüştürmeden bilinçli yönlendirmek.",
    6: "Sorumluluk Sınavı: Mükemmeliyetçilik ve başkalarını kontrol etme arzusunu bırakıp sevgiyi akıtmak.",
    7: "İnanç & Güven Sınavı: Aşırı şüphecilikten arınıp evrensel akışa ve sezgilere güvenmek.",
    8: "Maddi Güç Sınavı: Hırsa kapılmadan maddi ve manevi bereket arasında etik denge kurmak."
  };

  return [
    {
      num: 1,
      title: "1. Meydan Okuma (Erken Dönem)",
      value: c1,
      meaning: challengeMeanings[c1] || challengeMeanings[0]
    },
    {
      num: 2,
      title: "2. Meydan Okuma (Orta Dönem)",
      value: c2,
      meaning: challengeMeanings[c2] || challengeMeanings[0]
    },
    {
      num: 3,
      title: "3. Ana Meydan Okuma (Yaşam Boyu Sınav)",
      value: c3,
      meaning: challengeMeanings[c3] || challengeMeanings[0],
      isMain: true
    },
    {
      num: 4,
      title: "4. Meydan Okuma (İleri Yaş Sınavı)",
      value: c4,
      meaning: challengeMeanings[c4] || challengeMeanings[0]
    }
  ];
}

// Master Numerology Calculation
export function calculateCompleteNumerology(birthDateStr = "1996-12-14", fullName = "") {
  const { y, m, d } = parseBirthDate(birthDateStr);
  const now = new Date();
  let currentAge = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) {
    currentAge--;
  }

  const lifePath = calculateLifePathNumber(birthDateStr);
  const birthday = calculateBirthdayNumber(birthDateStr);
  const nameNumbers = calculateNameNumbers(fullName);
  const maturity = nameNumbers ? calculateMaturityNumber(lifePath.value, nameNumbers.expression.value) : null;
  const cycles = calculatePersonalCycles(birthDateStr, now);
  const pinnacles = calculatePinnacles(birthDateStr, lifePath.value, currentAge);
  const challenges = calculateChallenges(birthDateStr);

  // Collect any active Karmic Debts
  const karmicDebts = [];
  if (lifePath.karmicDebt) karmicDebts.push({ source: "Hayat Yolu", ...lifePath.karmicDebt });
  if (birthday.karmicDebt) karmicDebts.push({ source: "Doğum Günü", ...birthday.karmicDebt });
  if (nameNumbers?.expression?.karmicDebt) karmicDebts.push({ source: "İfade Sayısı", ...nameNumbers.expression.karmicDebt });
  if (nameNumbers?.soulUrge?.karmicDebt) karmicDebts.push({ source: "Ruh Güdüsü", ...nameNumbers.soulUrge.karmicDebt });

  return {
    birthDate: birthDateStr,
    fullName: fullName || null,
    currentAge,
    hasNameCalculations: !!nameNumbers,
    lifePath,
    birthday,
    nameNumbers,
    maturity,
    cycles,
    pinnacles,
    challenges,
    karmicDebts
  };
}
