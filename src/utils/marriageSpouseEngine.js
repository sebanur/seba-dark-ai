// SEBA DARK Marriage, Future Spouse & Relationship Timing Engine
// Exclusively Astrology: Uses 7th/5th/4th/8th/10th houses, house rulers,
// Descendant, Venus, Mars, Moon, Sun, Jupiter, Saturn, aspects, 5-year transits,
// Secondary Progressions, and multi-year Solar Returns.

import { ZODIAC_SIGNS } from './astrologyEngine.js';

const SIGN_SPOUSE_DATA = {
  "Koç": {
    appearance: {
      general: "enerjik, dinamik ve kendinden emin bir duruş",
      face: "belirgin elmacık kemikleri, keskin hatlar ve canlı bir alın/kaş yapısı",
      faceShape: "köşeli veya atletik oval hatlar",
      eyes: "parlak, doğrudan bakan, kararlı ve kıvılcımlı bakışlar",
      hair: "gür veya hızlı şekil alan, koyu ya da sıcak kızıl/kahve alt tonlu saç eğilimi",
      build: "orta-uzun veya atletik, çevik ve sportif bir vücut dili",
      style: "sade ama iddialı, rahat hareket ettiren, keskin kesimli veya sportif-modern giyim",
      mannerisms: "hızlı yürüyüş, dik duruş ve konuşurken elleri enerjik biçimde kullanma"
    },
    personality: {
      core: "girişken, cesur, doğrudan ve kendi kararlarını kendi almayı seven bağımsız bir mizaç",
      emotional: "duygularını hızlı ve açık yaşar; yapmacıklıktan hoşlanmaz ama sabırsızlığa yatkın olabilir",
      communication: "lafı dolandırmayan, net, dürüst ve zaman zaman tartışmacı olabilen doğrudan bir dil",
      romance: "tutkulu, ilk adımı atmaktan çekinmeyen, ilişkide heyecanı ve canlılığı diri tutan bir yaklaşım",
      loyalty: "değer verdiğinde koruyucu ve sahiplenicidir; kısıtlanmadığı sürece sadık kalır",
      weaknesses: "sabırsızlık, dürtüsel tepkiler veya kendi bildiğinde diretme",
      conflict: "sorunları ertelemek yerine o anda konuşup çözmek ister",
      goals: "öncü projeler kurmak, kendi alanında lider veya bağımsız olmak"
    }
  },
  "Boğa": {
    appearance: {
      general: "sakin, güven veren, doğal bir çekiciliğe ve zarafete sahip bir duruş",
      face: "dolgun ve yumuşak geçişli hatlar, belirgin çene/boyun çizgisi ve sıcak bir gülümseme",
      faceShape: "yuvarlakça veya dengeli kare-oval yüz formu",
      eyes: "sakin, derin, güven verici ve sıcak bakan gözler",
      hair: "gür, dalgalı veya sağlıklı dokulu, doğal tonlarda saç yapısı",
      build: "sağlam, oturaklı, orantılı ve yere sağlam basan bir fiziki yapı",
      style: "kaliteli kumaşlar, toprak ve doğal tonlar, zamansız klasik-şık parçalar ve zarif aksesuarlar",
      mannerisms: "ağırbaşlı hareketler, sakin ses tonu ve acele etmeyen rahat bir beden dili"
    },
    personality: {
      core: "istikrarlı, sabırlı, güvenilir ve somut gerçekliğe önem veren ayakları yere basan bir karakter",
      emotional: "duygularını sessiz ama derin yaşar; güven inşa edildiğinde son derece şefkatli olur",
      communication: "düşünerek konuşan, sakin, ikna edici ve tutarlı bir iletişim tarzı",
      romance: "dokunsal şefkat, sadakat, huzurlu akşamlar ve uzun vadeli emek sunan romantizm",
      loyalty: "yüksek sadakat ve evliliğe ciddi, kalıcı bir kurum olarak yaklaşım",
      weaknesses: "inatçılık, değişime geç uyum sağlama veya kırıldığında içine kapanma",
      conflict: "kolay öfkelenmez ama taştığında fikrini değiştirmek zor olabilir",
      goals: "maddi-manevi konfor, güvenli bir yuva ve kalıcı değerler inşa etmek"
    }
  },
  "İkizler": {
    appearance: {
      general: "genç görünümlü, zeki ifadeli, hareketli ve merak uyandıran bir aura",
      face: "ince ve ifade gücü yüksek yüz hatları, mimikleri hızlı değişen canlı bir yüz",
      faceShape: "üçgenimsi veya ince oval hatlar",
      eyes: "meraklı, zekâ pırıltısı taşıyan, hızlı hareket eden dikkatli gözler",
      hair: "hafif, hareketli ve farklı stillere açık saç yapısı",
      build: "ince, uzun görünümlü, hafif ve hızlı hareket eden bir beden yapısı",
      style: "modern, akıllı-günlük (smart-casual), çağdaş ve detaylarda yaratıcı dokunuşlar taşıyan stil",
      mannerisms: "canlı mimikler, konuşurken aktif el-kol hareketleri ve esprili beden dili"
    },
    personality: {
      core: "meraklı, çok yönlü, zihinsel olarak hızlı ve sosyal iletişimi güçlü bir kişilik",
      emotional: "duygularını konuşarak ve anlamlandırarak yaşar; entelektüel paylaşıma ihtiyaç duyar",
      communication: "akıcı, esprili, bilgi dolu, soru soran ve sohbeti hiç sıkmayan bir dil",
      romance: "zihinsel çekim, mizah, arkadaşlık temelli yakınlık ve ortak keşifler",
      loyalty: "iletişimin canlı kaldığı ve özgürlüğünün kısıtlanmadığı ilişkide bağlılığını sürdürür",
      weaknesses: "kararsızlık, zihinsel dağınıklık veya yoğun duygulardan mizahla kaçma",
      conflict: "mantıklı tartışmalar üzerinden anlaşmayı sever, küsmek yerine konuşur",
      goals: "sürekli öğrenmek, iletişim/bilgi ağları kurmak ve çok yönlü projeler yürütmek"
    }
  },
  "Yengeç": {
    appearance: {
      general: "sıcak, koruyucu, yumuşak auralı ve yaklaşılması kolay samimi bir görünüm",
      face: "yumuşak hatlı, şefkatli ifadeli ve duyguları çabuk yansıtan bir yüz",
      faceShape: "yuvarlak veya yumuşak oval yüz hatları",
      eyes: "derin, nemli, empatik ve koruyucu bakan gözler",
      hair: "yumuşak dokulu, doğal dalgalı veya yüzü çerçeveleyen saç eğilimi",
      build: "orta yapılı, yumuşak hatlı ve sıcak bir fiziksel varlık",
      style: "rahat, zarif, pastel/gümüş veya sıcak klasik dokuları seven sade şıklık",
      mannerisms: "nazik yaklaşım, koruyucu jestler ve karşısındakini dinlerken dikkatle odaklanan duruş"
    },
    personality: {
      core: "duyarlı, koruyucu, sezgisel ve aile bağlarına derinden önem veren bir yapı",
      emotional: "zengin, empatik ve derin bir iç dünya; kırılganlığını ancak tam güvendiğinde açar",
      communication: "sezgisel, şefkatli ve satır aralarını okuyan duygusal bir iletişim",
      romance: "yuva hissi, şefkat, sadakat ve karşılıklı koruma içeren sıcak bir sevgi",
      loyalty: "ailesini ve eşini hayatının merkezine koyan güçlü bir bağlılık",
      weaknesses: "alınganlık, geçmişe takılma veya savunmaya geçip kabuğuna çekilme",
      conflict: "doğrudan sert tartışmalardan hoşlanmaz; duygusal güven sağlanınca yumuşar",
      goals: "huzurlu ve güvenli bir aile ortamı kurmak, sevdiklerine destek olmak"
    }
  },
  "Aslan": {
    appearance: {
      general: "karizmatik, dikkat çekici, sıcak ve girdiği ortamda kendini belli eden asil bir duruş",
      face: "belirgin ve gururlu yüz hatları, sıcak ve etkileyici gülümseme",
      faceShape: "geniş alınlı, dengeli ve güçlü hatlar",
      eyes: "kendinden emin, sıcak, altın/kehribar veya parlak ışıklı bakışlar",
      hair: "dikkat çekici, gür, hacimli veya özenle şekillendirilmiş saçlar",
      build: "dik duruşlu, omuzları belirgin, enerjik ve güçlü bir silüet",
      style: "özenli, kaliteli, dikkat çekici renkler veya altın/sıcak tonlu şık detaylar",
      mannerisms: "cömert el hareketleri, kendinden emin yürüyüş ve sıcak bir sahne enerjisi"
    },
    personality: {
      core: "cömert, gururlu, yaratıcı, koruyucu ve yaşam enerjisi yüksek bir lider ruh",
      emotional: "duygularını büyük bir samimiyet ve kalp açıklığıyla yaşar; takdir görmeye değer verir",
      communication: "ikna edici, sıcak, hikâye anlatmayı seven ve kendinden emin bir üslup",
      romance: "romantik jestler, cömertlik, sadakat ve partnerini özel hissettiren tutku",
      loyalty: "gururuna saygı duyulduğunda son derece sadık, koruyucu ve cömert bir eş",
      weaknesses: "gurur incinmesi, onay beklentisi veya yönetme eğilimi",
      conflict: "açık sözlüdür; saygı çerçevesi korunduğunda çabuk yumuşar",
      goals: "kendi alanında iz bırakmak, yaratıcı üretimde öne çıkmak ve gurur duyacağı bir aile kurmak"
    }
  },
  "Başak": {
    appearance: {
      general: "temiz, düzenli, rafine, genç görünümlü ve detaylarda özenli bir zarafet",
      face: "ince işlenmiş, simetrik ve zeki ifadeli yüz hatları",
      faceShape: "ince oval veya narin kesimli yüz yapısı",
      eyes: "gözlemci, berrak, dikkatli ve ince detayları yakalayan bakışlar",
      hair: "bakımlı, düzgün taranmış, doğal ve sade kesimli saçlar",
      build: "ince-orta yapılı, fit, düzenli yaşam alışkanlıklarını yansıtan bir form",
      style: "minimalist, temiz çizgili, ütülü, uyumlu nötr veya doğal tonlarda kusursuz giyim",
      mannerisms: "ölçülü, kibar, dikkatli ve düzenli hareketler"
    },
    personality: {
      core: "analitik, yardımsever, çalışkan, güvenilir ve çözüm odaklı bir zihin yapısı",
      emotional: "duygularını somut destek, özen ve günlük hayatta kolaylaştırıcılıkla gösterir",
      communication: "net, mantıklı, ayrıntılara hakim ve yapıcı eleştiri sunan bir dil",
      romance: "büyük gösterilerden ziyade küçük ama anlamlı özenli davranışlarla sevgi gösterir",
      loyalty: "sorumluluk sahibi, tutarlı ve güvenilir bir hayat arkadaşı profili",
      weaknesses: "aşırı eleştirellik, mükemmeliyetçilik veya endişeli düşünme",
      conflict: "sorunun kök nedenini analiz edip pratik çözüm üretmeye odaklanır",
      goals: "işinde ustalaşmak, verimli sistemler kurmak ve düzenli bir yaşam sürmek"
    }
  },
  "Terazi": {
    appearance: {
      general: "estetik, uyumlu, zarif ve ilk bakışta hoş bir denge hissi veren çekici duruş",
      face: "simetrik, yumuşak hatlı, çekici gülümsemeli (gamze veya dengeli çene hattı olasılığı)",
      faceShape: "dengeli oval veya kalp biçimli yumuşak hatlar",
      eyes: "nazik, davetkâr, estetik duyarlılığı yansıtan uyumlu bakışlar",
      hair: "özenli, akışkan ve yüz hatlarıyla uyumlu stil sahibi saçlar",
      build: "orantılı, zarif ve dengeli bir vücut proporsiyonu",
      style: "estetik, uyumlu renk kombinasyonları, şık ve zarif moda anlayışı",
      mannerisms: "kibar jestler, diplomatik gülümseme ve ölçülü, zarif hareketler"
    },
    personality: {
      core: "diplomatik, adil, estetik zevki yüksek ve ilişki/ortaklık bilinci güçlü bir yapı",
      emotional: "huzur, nezaket ve karşılıklı anlayış ortamında duygusal olarak çiçek açar",
      communication: "kibar, uzlaşmacı, karşı tarafı dinleyen ve dengeli bir konuşma tarzı",
      romance: "romantik, paylaşımcı, estetik buluşmalara ve 'biz' bilincine değer veren yaklaşım",
      loyalty: "evlilik ve ortaklık kavramına doğal bir yatkınlığı ve uyum arzusu vardır",
      weaknesses: "kararsızlık, çatışmadan kaçınmak için gerçeği erteleme veya onay arayışı",
      conflict: "kavgadan ziyade medeni diyalog ve orta yol arar",
      goals: "uyumlu bir ortaklık, estetik yaşam kalitesi ve sosyal/mesleki denge"
    }
  },
  "Akrep": {
    appearance: {
      general: "manyetik, gizemli, yoğun auralı ve bakışlarıyla dikkat çeken güçlü bir varlık",
      face: "keskin ve karakterli hatlar, belirgin kaş veya çene çizgisi",
      faceShape: "köşeli veya yoğun ifadeli oval hatlar",
      eyes: "en dikkat çekici özelliği: derin, delici, yoğun ve hipnotik bakışlar",
      hair: "koyu tonlara veya güçlü, keskin bir stile yatkın gür saçlar",
      build: "dayanıklı, yoğun enerjili, gizli bir güç barındıran kompakt veya atletik yapı",
      style: "koyu/asaletli tonlar (siyah, bordo, lacivert), gizemli ve sade ama güçlü parçalar",
      mannerisms: "kontrollü, az ama öz konuşan, göz teması güçlü ve sakin hareketler"
    },
    personality: {
      core: "derin, sezgisel, kararlı, sadık ve yüzeyin altındaki gerçeği gören güçlü karakter",
      emotional: "duygularını uçlarda ama gizli yaşar; tam güven duyduğunda son derece bağlanır",
      communication: "az konuşsa da nokta atışı yapan, psikolojik derinliği yüksek bir dil",
      romance: "tutkulu, dönüştürücü, derin bağlılık ve ruhsal dürüstlük arayan sevgi",
      loyalty: "güven sağlandığında sarsılmaz sadakat ve krizlerde eşinin yanında dimdik duruş",
      weaknesses: "kıskançlık, kontrolcülük, şüphecilik veya kırgınlıkları kolay unutmama",
      conflict: "yüzeysel tartışmalardan hoşlanmaz; derin ve dürüst yüzleşmeyi tercih eder",
      goals: "güçlü bir dönüşüm yaratmak, uzmanlaşmak ve duygusal/maddi olarak sağlam durmak"
    }
  },
  "Yay": {
    appearance: {
      general: "açık, neşeli, canlı, uzun veya geniş ufuklu bir enerji yayan dinamik görünüm",
      face: "açık alın, samimi ve geniş gülümseme, ifadeli yüz hatları",
      faceShape: "uzun oval veya atletik, açık hatlı yüz",
      eyes: "neşeli, umutlu, uzağa ve geleceğe bakan parlak bakışlar",
      hair: "doğal, özgür bırakan, hareketli ve zahmetsiz saç stili",
      build: "uzun boy veya uzun bacak/kol proporsiyonuna yatkın, enerjik ve sportif yapı",
      style: "rahat, gezgin ruhlu, kaliteli ama sıkmayan spor-şık veya kültürel dokunuşlu giyim",
      mannerisms: "geniş, samimi jestler, yüksek enerji ve sıcak kahkahalı iletişim"
    },
    personality: {
      core: "iyimser, vizyoner, özgürlükçü, felsefi ve öğrenmeye/keşfetmeye açık bir ruh",
      emotional: "duygularında samimi ve açıktır; boğucu kıskançlıktan ziyade nefes alanı arar",
      communication: "açık sözlü, ilham verici, esprili ve büyük resmi anlatan bir tarz",
      romance: "birlikte seyahat etmek, öğrenmek, gülmek ve ortak idealleri paylaşmak",
      loyalty: "zihinsel ve fiziksel alanına saygı duyulan bir bağda içtenlikle sadık kalır",
      weaknesses: "patavatsızlık, detayları atlama veya sorumlulukları erteleme riski",
      conflict: "büyüterek değil, konuyu açıkça konuşup ileriye bakarak çözmek ister",
      goals: "ufkunu genişletmek, seyahat, yüksek bilgi ve anlamlı bir yaşam felsefesi"
    }
  },
  "Oğlak": {
    appearance: {
      general: "olgun, ağırbaşlı, saygınlık uyandıran, klasik ve ciddi çekiciliğe sahip duruş",
      face: "kemikli, belirgin elmacık ve çene hattı, zamanla daha da güzelleşen asil hatlar",
      faceShape: "keskin oval veya dikdörtgenimsi klasik yapı",
      eyes: "ciddi, odaklanmış, olgun ve güven veren anlamlı bakışlar",
      hair: "düzgün, koyu/doğal tonlu ve klasik kesimli saç eğilimi",
      build: "kemik yapısı belirgin, dik duruşlu, ince-uzun veya dayanıklı klasik form",
      style: "klasik, zamansız, kurumsal/minimalist, koyu veya nötr tonlarda kaliteli giyim",
      mannerisms: "ölçülü, kontrollü, ağırbaşlı ve güven veren beden dili"
    },
    personality: {
      core: "sorumluluk sahibi, disiplinli, gerçekçi, sabırlı ve uzun vadeli düşünen karakter",
      emotional: "duygularını hemen göstermez; sevgisini sorumluluk alarak ve koruyarak kanıtlar",
      communication: "net, mantıklı, az ve öz, güvenilir ve yapıcı bir iletişim",
      romance: "ciddiyet, saygı, zamanla derinleşen bağlılık ve evliliğe güçlü sorumluluk bilinci",
      loyalty: "sözünün eri, zor zamanlarda sırtını yaslayabileceğin yüksek sadakat",
      weaknesses: "aşırı ciddiyet, duyguları bastırma veya işkolikliğe kayma",
      conflict: "duygusal patlamalar yerine soğukkanlı çözüm ve kural/sınır netliği arar",
      goals: "kariyerde saygın bir konum, kalıcı maddi güvence ve sağlam bir aile yapısı"
    }
  },
  "Kova": {
    appearance: {
      general: "özgün, dikkat çekici, modern, sıradışı bir ışığa ve bağımsız bir havaya sahip duruş",
      face: "alışılmışın dışında çekici hatlar, yüksek ve açık alın, belirgin yüz çizgisi",
      faceShape: "açılı veya özgün orantılı modern yüz hatları",
      eyes: "parlak, mesafeli ama zeki, elektrikli ve dikkat çekici gözler",
      hair: "farklı kesimlere açık, özgün veya kendine has dokulu saçlar",
      build: "uzun görünümlü, ince kemikli veya alışılmış kalıpların dışında özgün duruş",
      style: "modern, teknolojik/minimal veya kendi tarzını yansıtan özgün parçalar",
      mannerisms: "rahat, arkadaşça ama bireysel alanını koruyan bağımsız beden dili"
    },
    personality: {
      core: "özgür düşünceli, yenilikçi, insancıl, zeki ve kalıplara sığmayan özgün bir yapı",
      emotional: "duygularında nesnel kalabilir; önce zihinsel dostluk kurmadan derinleşmez",
      communication: "ilginç fikirler üreten, açık fikirli, şaşırtıcı ve eşitlikçi bir üslup",
      romance: "dostluk temelli aşk, zihinsel uyum ve karşılıklı özgürlüğe saygı",
      loyalty: "kendi özgür iradesiyle seçtiği partnerine ilkeli ve alışılmışın dışında sadık kalır",
      weaknesses: "duygusal mesafe koyma, inatçı sabit fikirlilik veya aşırı bireysellik",
      conflict: "duygusal dramadan uzak, nesnel ve mantıklı bir diyalogla çözmek ister",
      goals: "yenilikçi projeler, topluma veya geleceğe katkı sağlayan özgün çalışmalar"
    }
  },
  "Balık": {
    appearance: {
      general: "yumuşak, romantik, gizemli, sanatsal ve huzur veren akışkan bir görünüm",
      face: "yumuşak geçişli, rüyalı ve şefkatli bir yüz ifadesi",
      faceShape: "yumuşak oval hatlar",
      eyes: "en belirgin özelliği: derin, hayalperest, şefkatli ve etkileyici büyük gözler",
      hair: "yumuşak, dalgalı, akışkan ve romantik saç yapısı",
      build: "narin veya yumuşak hatlı, zarif hareket eden bir beden dili",
      style: "akışkan kumaşlar, romantik, sanatsal, deniz/gece tonları veya bohem-şık detaylar",
      mannerisms: "nazik, uyumlu, yumuşak ses tonlu ve karşısındakini incitmekten kaçınan duruş"
    },
    personality: {
      core: "empatik, sezgisel, sanatsal, merhametli ve derin ruhsal hassasiyete sahip kişilik",
      emotional: "duyguları derinden hisseder; sevgiyi koşulsuz bir anlayışla yaşama eğilimlidir",
      communication: "nazik, imgelerle konuşan, incitmek istemeyen ve sezgisel bir üslup",
      romance: "masalsı romantizm, ruhsal yakınlık, şefkat ve derin duygusal paylaşım",
      loyalty: "kalpten bağlandığında son derece fedakâr, affedici ve şefkatli bir eş",
      weaknesses: "sınır koymakta zorlanma, gerçekçi sorunlardan kaçma veya aşırı idealize etme",
      conflict: "sert çatışmalardan kaçar; anlayış ve şefkatli bir ortamda konuşmayı tercih eder",
      goals: "yaratıcı/sanatsal ifade, insanlara şifa veya anlam sunan bir yaşam"
    }
  }
};

function getPlanet(chart, id) {
  return chart?.planets?.find((p) => p.id === id) || null;
}

function getAspectsForTarget(chart, targetName) {
  return (chart?.aspects || []).filter((a) => a.p1 === targetName || a.p2 === targetName);
}

// ============================================================================
// 1. FUTURE SPOUSE PHYSICAL APPEARANCE, PERSONALITY, PROFESSION, AGE & FAMILY
// ============================================================================
export function buildSpouseProfile(chart, astroCtx) {
  const unk = astroCtx.birthTimeUnknown;
  const dsc = chart.angles?.descendant;
  const r7 = astroCtx.houseRulers?.[7];
  const r7Planet = r7?.rulerPlanet;
  const r5 = astroCtx.houseRulers?.[5];
  const r4 = astroCtx.houseRulers?.[4]; // 10th from 7th = Spouse's Career!
  const r10 = astroCtx.houseRulers?.[10]; // 4th from 7th = Spouse's Family Background!
  const planetsIn7 = r7?.planetsInHouse || [];
  const venus = getPlanet(chart, 'venus');
  const mars = getPlanet(chart, 'mars');
  const saturn = getPlanet(chart, 'saturn');
  const jupiter = getPlanet(chart, 'jupiter');
  const mercury = getPlanet(chart, 'mercury');
  const moon = getPlanet(chart, 'moon');
  const sun = getPlanet(chart, 'sun');

  // Primary sign shaping spouse traits: Descendant if known, else Venus/Mars blend
  const primarySign = !unk && dsc?.sign ? dsc.sign : venus?.sign || 'Terazi';
  const secondarySign = !unk && r7Planet?.sign ? r7Planet.sign : mars?.sign || sun?.sign;
  const primaryTraits = SIGN_SPOUSE_DATA[primarySign] || SIGN_SPOUSE_DATA['Terazi'];
  const secondaryTraits = SIGN_SPOUSE_DATA[secondarySign] || primaryTraits;

  const r7Aspects = r7Planet ? getAspectsForTarget(chart, r7Planet.name) : [];
  const venusAspects = venus ? getAspectsForTarget(chart, venus.name) : [];

  // Modifiers from Planets in 7th or Aspects to 7th Ruler / Venus
  const modifiers = [];
  const checkInfluence = (id) =>
    planetsIn7.some((p) => p.id === id) ||
    r7Aspects.some((a) => (a.p1Id === id || a.p2Id === id) && a.category === 'major') ||
    venusAspects.some((a) => (a.p1Id === id || a.p2Id === id) && a.category === 'major');

  if (checkInfluence('saturn')) {
    modifiers.push('Satürn etkisi: olgun bakışlar, belirgin kemik yapısı, klasik giyim ve yaşça daha olgun/ağırbaşlı bir duruş eğilimi.');
  }
  if (checkInfluence('jupiter')) {
    modifiers.push('Jüpiter etkisi: sıcak ve geniş gülümseme, uzun veya gösterişli bir fiziksel duruş, iyimser ve cömert aura.');
  }
  if (checkInfluence('pluto')) {
    modifiers.push('Plüton etkisi: derin ve manyetik bakışlar, koyu tonlara yatkın stil ve güçlü bir karizmatik çekim.');
  }
  if (checkInfluence('uranus')) {
    modifiers.push('Uranüs etkisi: alışılmışın dışında modern/özgün görünüm, dikkat çekici gözler ve sıra dışı stil dokunuşları.');
  }
  if (checkInfluence('neptune')) {
    modifiers.push('Neptün etkisi: yumuşak, romantik ve sanatsal bakışlar, akıcı veya yaratıcı bir dış görünüm.');
  }

  // Physical Appearance Analysis
  const appearance = {
    basisNote: unk
      ? `Doğum saatin bilinmediği için Alçalan (DSC) ve 7. Ev kesinleştirilememiştir; bu nedenle fiziksel görünüm sembolizmi Venüs (${venus?.sign}) ve Mars (${mars?.sign}) yerleşimleri üzerinden okunmuştur.`
      : `Alçalan (DSC) ${dsc.sign} (${dsc.formattedDegree}), 7. Ev yöneticisi ${r7.rulerName} (${r7Planet?.sign}${r7Planet?.house ? `, ${r7Planet.house}. Ev` : ''})${
          planetsIn7.length > 0 ? `, 7. Evdeki ${planetsIn7.map((p) => p.name).join(', ')}` : ''
        } ve Venüs (${venus?.sign}) / Mars (${mars?.sign}) bileşimi temel alınmıştır.`,
    items: [
      { label: 'Genel Görünüm & Aura', text: `${primaryTraits.appearance.general}; ${secondarySign !== primarySign ? `${secondaryTraits.appearance.general} ile harmanlanır.` : 'tutarlı bir bütünlük taşır.'}` },
      { label: 'Yüz Hatları & Yüz Şekli', text: `${primaryTraits.appearance.face} (${primaryTraits.appearance.faceShape}); ikinci katmanda ${secondaryTraits.appearance.faceShape} etkisi görülebilir.` },
      { label: 'Gözler & Bakışlar', text: `${primaryTraits.appearance.eyes}${checkInfluence('pluto') || checkInfluence('neptune') ? ' (Plüton/Neptün teması bakışlara ekstra derinlik ve yoğunluk katar).' : '.'}` },
      { label: 'Saç Özellikleri', text: primaryTraits.appearance.hair },
      { label: 'Boy & Vücut Yapısı Eğilimi', text: `${primaryTraits.appearance.build}${checkInfluence('jupiter') ? '; Jüpiter dokunuşu daha uzun veya belirgin bir fiziksel varlığı destekleyebilir.' : checkInfluence('saturn') ? '; Satürn teması ise ince kemikli ve dik duruşlu bir yapıyı güçlendirir.' : '.'}` },
      { label: 'Stil & Giyim Tercihleri', text: `${primaryTraits.appearance.style}; Venüs'ün ${venus?.sign} doğası ${SIGN_SPOUSE_DATA[venus?.sign]?.appearance.style || 'zarif detayları'} beğendiğini gösterir.` },
      { label: 'Duruş, Tavır & Beden Dili', text: primaryTraits.appearance.mannerisms }
    ],
    modifiers
  };

  // Personality Analysis
  const personality = {
    core: `${primaryTraits.personality.core}. İkinci katmanda ${secondarySign} etkisi (${secondaryTraits.personality.core}) eklenir.`,
    emotional: `${primaryTraits.personality.emotional}. Senin Ay'ın (${moon?.sign}) ile duygusal rezonansı ilişki atmosferini belirler.`,
    communication: `${primaryTraits.personality.communication}; haritandaki Merkür (${mercury?.sign}) ile diyalog kurduğunda ${
      mercury?.element === ZODIAC_SIGNS.find((s) => s.name === primarySign)?.element
        ? 'son derece akıcı ve birbirini kolay anlayan bir zihin uyumu'
        : 'farklı bakış açılarını birbirine öğreten tamamlayıcı bir iletişim'
    } oluşur.`,
    romanceAndLoyalty: `Romantizm: ${primaryTraits.personality.romance}. Sadakat ve evlilik tutumu: ${primaryTraits.personality.loyalty}.`,
    strengthsAndWeaknesses: `Güçlü yönler: ${primaryTraits.personality.core}; Zayıf/dikkat gerektiren yönler: ${primaryTraits.personality.weaknesses}. Çatışma tarzı: ${primaryTraits.personality.conflict}.`,
    lifeGoalsAndFamily: `Hedefler ve aile yönelimi: ${primaryTraits.personality.goals}.`
  };

  // Career, Age Dynamic & Family Background
  const spouseCareerSigns = [!unk ? r4?.cuspSign : null, r7Planet?.sign, saturn?.sign, jupiter?.sign].filter(Boolean);
  const careerFields = new Set();
  if (spouseCareerSigns.some((s) => ['Oğlak', 'Koç', 'Aslan'].includes(s))) careerFields.add('Kurumsal Yönetim & Liderlik Rolleri');
  if (spouseCareerSigns.some((s) => ['Boğa', 'Oğlak', 'Terazi', 'Akrep'].includes(s))) careerFields.add('İş Dünyası, Girişimcilik, Finans & Ekonomi');
  if (spouseCareerSigns.some((s) => ['Kova', 'İkizler', 'Başak'].includes(s))) careerFields.add('Teknoloji, Mühendislik & Veri/Sistem Alanları');
  if (spouseCareerSigns.some((s) => ['Başak', 'Yengeç', 'Balık', 'Akrep'].includes(s))) careerFields.add('Sağlık, Psikoloji & Danışmanlık');
  if (spouseCareerSigns.some((s) => ['Yay', 'İkizler', 'Kova'].includes(s))) careerFields.add('Eğitim, Akademi & Araştırma');
  if (spouseCareerSigns.some((s) => ['Terazi', 'Oğlak', 'Yay'].includes(s))) careerFields.add('Hukuk, Diplomasi & Kamu Hizmeti');
  if (spouseCareerSigns.some((s) => ['Aslan', 'Terazi', 'Balık', 'İkizler', 'Boğa'].includes(s))) careerFields.add('İletişim, Medya, Tasarım & Yaratıcı Sektörler');

  // Age gap symbolism
  let ageDynamic = 'Yaş farkı konusunda haritada aşırı tek yönlü bir uç yerine akıl ve yaşam olgunluğunda denklik öne çıkıyor; yine de birkaç yaş fark normal bir olasılık aralığındadır.';
  if (checkInfluence('saturn') || ['Oğlak', 'Kova'].includes(primarySign) || saturn?.house === 7) {
    ageDynamic = `Satürn'ün ${saturn?.house === 7 ? '7. ev yerleşimi' : '7. ev yöneticisi / Venüs teması'} veya ${primarySign} Alçalan etkisi nedeniyle gelecekteki eşin senden yaşça biraz daha büyük ya da yaşıt olsa bile davranışları, kariyer olgunluğu ve sorumluluk bilinci yüksek biri olma eğilimi taşır.`;
  } else if (['İkizler', 'Koç', 'Yay'].includes(primarySign) || checkInfluence('mercury') || r7Planet?.house === 5) {
    ageDynamic = `${primarySign} / Merkür / 5. ev vurgusu nedeniyle eşin yaşıtın, senden hafifçe genç ya da yaşından çok daha genç, enerjik ve meraklı bir ruha sahip olabilir.`;
  }

  // Family background (4th from 7th = 10th house & MC, plus Moon/Saturn)
  const familyBackground = unk
    ? `Doğum saati bilinmediği için eşin aile kökeni (7. evin 4. evi olan 10. Ev) kesin okunamasa da Ay (${moon?.sign}) ve Satürn (${saturn?.sign}) yerleşimleri kendi ayakları üzerinde duran, sorumluluk ve değer duygusu gelişmiş bir aile kültürünü işaret eder.`
    : `Türetilmiş ev tekniğine göre eşin aile köklerini gösteren 7. evden 4. ev (haritandaki 10. Ev / MC ${r10?.cuspSign}, yönetici ${r10?.rulerName}); eşinin saygınlığa, düzene veya toplumsal itibara önem veren, kendi emeğiyle konum inşa etmiş bir aile geçmişinden gelebileceğini sembolize eder.`;

  // How & Where Might We Meet?
  const meetingEnvironments = [];
  const r7House = !unk ? r7Planet?.house : null;
  const venusHouse = !unk ? venus?.house : null;
  const r5House = !unk ? r5?.rulerPlanet?.house : null;

  if ([6, 10].includes(r7House) || [6, 10].includes(venusHouse)) {
    meetingEnvironments.push({ env: 'İş Yeri, Profesyonel Çevre & Sektör Etkinlikleri', reason: `7. Ev yöneticin (${r7?.rulerName}) veya Venüs'ün ${r7House === 10 || venusHouse === 10 ? '10. Ev (kariyer)' : '6. Ev (günlük çalışma)'} alanında yer alıyor.` });
  }
  if ([9].includes(r7House) || [9].includes(venusHouse) || primarySign === 'Yay') {
    meetingEnvironments.push({ env: 'Eğitim, Akademi, Seyahat veya Başka Şehir/Kültür', reason: `9. Ev vurgusu veya Yay/Jüpiter teması uzak ufuklar, yükseköğrenim ve seyahatlerde tanışmayı destekler.` });
  }
  if ([11].includes(r7House) || [11].includes(venusHouse) || primarySign === 'Kova') {
    meetingEnvironments.push({ env: 'Ortak Arkadaşlar, Sosyal Topluluklar & Dijital Platformlar', reason: `11. Ev veya Kova/Uranüs teması arkadaş çevreleri, kulüpler ve çevrimiçi ağlar üzerinden karşılaşma olasılığını güçlendirir.` });
  }
  if ([3].includes(r7House) || [3].includes(venusHouse) || primarySign === 'İkizler') {
    meetingEnvironments.push({ env: 'Online İletişim, Eğitim/Kurslar & Yakın Çevre', reason: `3. Ev veya İkizler/Merkür bağlantısı mesajlaşma, sosyal medya, kurslar veya günlük iletişim kanallarını öne çıkarır.` });
  }
  if ([5].includes(r7House) || [5].includes(r5House) || [5].includes(venusHouse)) {
    meetingEnvironments.push({ env: 'Ortak İlgi Alanları, Sanat, Spor & Sosyal Buluşmalar', reason: `5. Ev aktivasyonu keyifli hobiler, sanatsal etkinlikler ve ortak tutkular etrafında doğal bir tanışmayı işaret eder.` });
  }
  if (meetingEnvironments.length === 0) {
    meetingEnvironments.push({
      env: 'Bireysel Girişimler, Yakın Çevre veya Güven Temelli Tanıtımlar',
      reason: `${!unk && r7House ? `7. Ev yöneticin ${r7House}. Evde` : `Venüs ${venus?.sign} ve Mars ${mars?.sign} ekseni`}, tanışmanın günlük yaşamın doğal akışı veya güvendiğin bir çevre aracılığıyla gerçekleşebileceğini gösterir.`
    });
  }

  return {
    appearance,
    personality,
    careerFields: Array.from(careerFields),
    spouseCareerNote: unk
      ? `7. Ev yöneticisi ve Satürn/Jüpiter/Merkür yerleşimlerin eşinin şu profesyonel alanlara yatkın olabileceğini gösterir:`
      : `7. Ev yöneticin (${r7?.rulerName}) ile eşinin kariyerini simgeleyen 7. evin 10. evi (haritandaki 4. Ev: ${r4?.cuspSign}, yönetici ${r4?.rulerName}) birlikte değerlendirildiğinde aşağıdaki profesyonel eğilimler öne çıkar:`,
    ageDynamic,
    familyBackground,
    meetingEnvironments
  };
}

// ============================================================================
// 2. SEPARATE MARRIAGE MILESTONES (5 MILESTONES ACROSS 0-5 YEARS)
// ============================================================================
export function buildMarriageMilestones(chart, astroCtx) {
  const unk = astroCtx.birthTimeUnknown;
  const r7 = astroCtx.houseRulers?.[7];
  const r5 = astroCtx.houseRulers?.[5];
  const r4 = astroCtx.houseRulers?.[4];
  const r7Id = r7?.rulerPlanet?.id;
  const r5Id = r5?.rulerPlanet?.id;
  const r4Id = r4?.rulerPlanet?.id;

  const pickBestForMilestone = (filterFn, scoreFn, count = 2) => {
    const candidates = astroCtx.allFutureWindows
      .filter(filterFn)
      .map((w) => ({ ...w, mScore: scoreFn(w) }))
      .sort((a, b) => b.mScore - a.mScore);

    const picked = [];
    const seenDates = new Set();
    for (const c of candidates) {
      if (seenDates.has(c.exactDateStr)) continue;
      seenDates.add(c.exactDateStr);
      picked.push(c);
      if (picked.length >= count) break;
    }
    return picked.sort((a, b) => a.exactDate.getTime() - b.exactDate.getTime());
  };

  // A. Meeting the Future Spouse
  const meetWins = pickBestForMilestone(
    (w) => ['venus', 'mars', 'jupiter', 'sun', 'uranus'].includes(w.transitId) &&
           (['venus', 'mars', 'sun', 'moon', 'dsc', r5Id, r7Id].includes(w.targetId) || (!unk && [5, 7].includes(w.transitActivatedHouse))),
    (w) => (w.transitId === 'jupiter' ? 35 : w.transitId === 'venus' ? 30 : 22) + (!unk && [5, 7].includes(w.transitActivatedHouse) ? 25 : 0) + (w.targetId === r5Id || w.targetId === 'venus' ? 18 : 0) - w.minOrb * 4,
    2
  );

  // B. Beginning a Serious Relationship
  const seriousWins = pickBestForMilestone(
    (w) => ['jupiter', 'saturn', 'venus', 'northNode'].includes(w.transitId) &&
           (['venus', 'dsc', 'moon', 'sun', r5Id, r7Id].includes(w.targetId) || (!unk && w.transitActivatedHouse === 7)),
    (w) => (w.transitId === 'saturn' || w.transitId === 'jupiter' ? 36 : 20) + (w.targetId === 'dsc' || w.targetId === r7Id ? 24 : 0) + (w.harmony === 'harmonious' || w.harmony === 'focus' ? 12 : 0) - w.minOrb * 4,
    2
  );

  // C. Engagement
  const engageWins = pickBestForMilestone(
    (w) => ['saturn', 'jupiter', 'northNode', 'venus'].includes(w.transitId) &&
           (['dsc', 'venus', 'sun', r7Id].includes(w.targetId) || (!unk && w.transitActivatedHouse === 7)),
    (w) => (w.transitId === 'saturn' ? 38 : w.transitId === 'jupiter' ? 34 : 20) + (w.targetId === 'dsc' || w.targetId === r7Id ? 26 : 0) - w.minOrb * 4,
    2
  );

  // D. Marriage
  const marriageWins = pickBestForMilestone(
    (w) => ['jupiter', 'saturn', 'northNode'].includes(w.transitId) &&
           (['dsc', 'venus', 'sun', 'moon', r7Id].includes(w.targetId) || (!unk && w.transitActivatedHouse === 7)),
    (w) => (w.transitId === 'jupiter' || w.transitId === 'saturn' ? 42 : 28) + (w.targetId === 'dsc' || w.targetId === r7Id ? 28 : 0) + (w.harmony !== 'dynamic' ? 10 : 0) - w.minOrb * 4,
    2
  );

  // E. Wedding & Establishing a Home (4th + 7th houses)
  const homeWins = pickBestForMilestone(
    (w) => ['jupiter', 'saturn', 'venus', 'mars'].includes(w.transitId) &&
           (['ic', 'moon', 'dsc', 'venus', r4Id, r7Id].includes(w.targetId) || (!unk && [4, 7].includes(w.transitActivatedHouse))),
    (w) => (w.transitId === 'jupiter' || w.transitId === 'saturn' ? 36 : 22) + (w.targetId === 'ic' || w.targetId === r4Id || (!unk && w.transitActivatedHouse === 4) ? 28 : 0) - w.minOrb * 4,
    2
  );

  const toCard = (milestoneName, lifeArea, w, defaultUncertainty) => {
    if (!w) return null;
    const srForYear = astroCtx.solarReturnsByYear?.[w.exactYear];
    const srNote = srForYear
      ? ` (${w.exactYear} Güneş Dönüşü'nde SR Venüs ${srForYear.venus?.sign}${srForYear.venus?.house ? ` ${srForYear.venus.house}. evde` : ''})`
      : '';
    const strength = w.mScore >= 65 ? 'Güçlü Gösterge' : w.mScore >= 45 ? 'Orta-Güçlü' : 'Destekleyici';
    return {
      milestone: milestoneName,
      period: w.periodLabel,
      exactYear: w.exactYear,
      exactDate: `${w.exactDateStr} (Orb ${w.minOrb.toFixed(1)}°)`,
      horizon: w.horizon,
      horizonLabel:
        w.horizon === '1-3m' ? '1–3 Ay' : w.horizon === '3-6m' ? '3–6 Ay' : w.horizon === '6-12m' ? '6–12 Ay' : w.horizon === '12-24m' ? '12–24 Ay' : '3–5 Yıl',
      lifeArea,
      symbolismType: milestoneName,
      strength,
      mainInfluence: `${w.transitSymbol} Transit ${w.transitName} (${w.transitSign}${w.transitIsRetro ? ' Rx' : ''}) ${w.aspectSymbol} Natal ${w.targetName}`,
      activatedNatal: w.targetHouse ? `Natal ${w.targetName} (${w.targetHouse}. Ev)` : `Natal ${w.targetName} (${w.targetSign})`,
      interpretation: `${w.transitName}'in ${w.targetName} ile kurduğu ${w.aspectName} açısı (${w.aspectNature}), bu dönemde ${milestoneName.toLowerCase()} temasını belirgin biçimde vurgular.${srNote}`,
      uncertainty: unk
        ? 'Doğum saati bilinmediği için ev sınırları ve Alçalan/IC dereceleri yaklaşık kabul edilir; kesin evlilik veya olay tarihi garanti edilemez.'
        : defaultUncertainty
    };
  };

  const milestones = [
    ...meetWins.map((w) => toCard('A. Gelecekteki Eşle Tanışma', 'Tanışma', w, 'Bu pencere karşılaşma ve romantik açıklık olasılığını artırır; kişinin kimliğini garanti etmez.')),
    ...seriousWins.map((w) => toCard('B. Ciddi İlişki Başlangıcı', 'Ciddi İlişki', w, 'Duygusal bağın derinleşip kalıcı bir yola girmesini destekler.')),
    ...engageWins.map((w) => toCard('C. Nişan & Söz / Bağlılık', 'Nişan', w, 'İlişkinin resmileşme ve taahhüt alma enerjisini simgeler.')),
    ...marriageWins.map((w) => toCard('D. Evlilik Dönemi', 'Evlilik', w, 'En güçlü evlilik sembolizmini taşır ancak evlilik her zaman iki kişinin özgür seçimiyle gerçekleşir.')),
    ...homeWins.map((w) => toCard('E. Düğün & Yuva Kurma', 'Yuva Kurma', w, 'Birlikte yaşamaya başlama, ev kurma ve aile düzeni oluşturma temalarını vurgular.'))
  ]
    .filter(Boolean)
    .sort((a, b) => a.exactYear - b.exactYear || a.period.localeCompare(b.period));

  // Strongest marriage years ranked
  const yearScores = {};
  milestones.forEach((m) => {
    const weight = m.strength === 'Güçlü Gösterge' ? 3 : m.strength === 'Orta-Güçlü' ? 2 : 1;
    yearScores[m.exactYear] = (yearScores[m.exactYear] || 0) + weight;
  });
  const rankedYears = Object.entries(yearScores)
    .sort((a, b) => b[1] - a[1])
    .map(([yr, score]) => ({ year: Number(yr), score }));

  return {
    milestones,
    marriageFocusCards: marriageWins.map((w) => toCard('D. Evlilik Dönemi', 'Evlilik', w, 'Güçlü astrolojik ortaklık göstergesi; kesin tarih garantisi değildir.')).filter(Boolean),
    rankedYears,
    strongestYear: rankedYears[0]?.year || new Date().getFullYear() + 1
  };
}

// ============================================================================
// 3. 5-HORIZON LOVE FORECAST (3m, 6m, 12m, 2y, 3-5y)
// ============================================================================
export function buildFiveHorizonLoveForecast(chart, astroCtx) {
  const unk = astroCtx.birthTimeUnknown;
  const r7Id = astroCtx.houseRulers?.[7]?.rulerPlanet?.id;
  const r5Id = astroCtx.houseRulers?.[5]?.rulerPlanet?.id;
  const loveTargets = new Set(['venus', 'dsc', 'moon', 'mars', 'sun', r5Id, r7Id].filter(Boolean));
  const loveTransits = new Set(['venus', 'mars', 'jupiter', 'saturn', 'northNode', 'uranus']);

  const horizons = [
    { key: '1-3m', label: 'Önümüzdeki 3 Ay', min: 0, max: 90 },
    { key: '3-6m', label: 'Önümüzdeki 3–6 Ay', min: 91, max: 180 },
    { key: '6-12m', label: 'Önümüzdeki 6–12 Ay', min: 181, max: 365 },
    { key: '12-24m', label: 'Önümüzdeki 1–2 Yıl', min: 366, max: 730 },
    { key: '3-5y', label: 'Önümüzdeki 3–5 Yıl', min: 731, max: 1825 }
  ];

  return horizons.map((h) => {
    const wins = astroCtx.allFutureWindows
      .filter((w) => w.peakDays >= h.min && w.peakDays <= h.max)
      .filter((w) => loveTransits.has(w.transitId) && (loveTargets.has(w.targetId) || (!unk && [5, 7].includes(w.transitActivatedHouse))))
      .sort((a, b) => a.minOrb - b.minOrb)
      .slice(0, 2);

    return {
      horizon: h.key,
      label: h.label,
      hasStrongSignal: wins.length > 0,
      windows: wins,
      summary:
        wins.length > 0
          ? wins
              .map((w) => `${w.periodLabel}: ${w.transitName} ${w.aspectSymbol} ${w.targetName} (Zirve ${w.exactDateStr})`)
              .join(' | ')
          : 'Bu pencerede aşk/ortaklık göstergelerine doğrudan keskin majör transit saptanmadı; içsel denge ve hazırlık dönemi.'
    };
  });
}

// ============================================================================
// 4. COMPATIBILITY & MARRIED LIFE DYNAMICS
// ============================================================================
export function buildCompatibilityAndMarriedLife(chart, astroCtx) {
  const unk = astroCtx.birthTimeUnknown;
  const dsc = chart.angles?.descendant;
  const moon = getPlanet(chart, 'moon');
  const venus = getPlanet(chart, 'venus');
  const mars = getPlanet(chart, 'mars');
  const mercury = getPlanet(chart, 'mercury');
  const saturn = getPlanet(chart, 'saturn');
  const r7 = astroCtx.houseRulers?.[7];

  const supportiveAspects = (chart.aspects || []).filter(
    (a) => a.category === 'major' && (a.harmony === 'harmonious' || a.type.includes('Üçgen') || a.type.includes('Sekstil')) &&
           ['venus', 'moon', 'mars', 'jupiter', 'sun'].some((id) => a.p1Id === id || a.p2Id === id)
  );
  const challengingAspects = (chart.aspects || []).filter(
    (a) => a.category === 'major' && (a.type.includes('Kare') || a.type.includes('Karşıt')) &&
           ['venus', 'moon', 'mars', 'saturn', 'pluto', 'uranus'].some((id) => a.p1Id === id || a.p2Id === id)
  );

  return {
    complement: unk
      ? `Venüs (${venus?.sign}) ve Ay (${moon?.sign}) yerleşimlerin, seni hem duygusal olarak anlayan hem de değer dünyana saygı duyan bir eşle güçlü bir tamamlayıcılık kurabileceğini gösterir.`
      : `Yükselen ${chart.bigThree.ascendant.sign} – Alçalan ${dsc.sign} ekseni, hayatına ${SIGN_SPOUSE_DATA[dsc.sign]?.personality.core || 'dengeleyici'} nitelikler taşıyan ve senin doğal duruşunu tamamlayan bir partner çektiğini gösterir.`,
    emotionalAndComm: `Duygusal uyumda Ay ${moon?.sign} burcunun güvenlik ve şefkat dili belirleyicidir; iletişimde ise Merkür ${mercury?.sign} yerleşimin evlilik içinde açık diyalog ve zihinsel anlaşma ihtiyacını öne çıkarır.`,
    attractionAndCommitment: `Çekim ve tutku Venüs (${venus?.sign}) – Mars (${mars?.sign}) kimyasından beslenirken, uzun vadeli bağlılık ve evlilik sorumluluğu Satürn (${saturn?.sign})${!unk && r7?.rulerPlanet ? ` ve 7. Ev yöneticin ${r7.rulerName}` : ''} üzerinden olgunlaşır.`,
    supportiveSummary: supportiveAspects.length > 0
      ? `Destekleyici açılar (${supportiveAspects.slice(0, 2).map((a) => `${a.p1} ${a.symbol} ${a.p2}`).join(', ')}) ilişkide doğal anlayış, sevgi akışı ve krizlerde toparlanma kolaylığı sunar.`
      : 'Haritandaki uyumlu element dengesi ilişkide ortak amaç etrafında birleşme gücü verir.',
    challengeSummary: challengingAspects.length > 0
      ? `Gelişim gerektiren açılar (${challengingAspects.slice(0, 2).map((a) => `${a.p1} ${a.symbol} ${a.p2}`).join(', ')}) evlilikte özgürlük–bağlılık veya beklenti–gerçeklik dengesini açık konuşma yoluyla olgunlaştırmanı ister.`
      : 'İlişki içinde kendi sınırlarını sessizce ertelemek yerine ihtiyaçlarını net ifade etmek uzun vadeli uyumu korur.'
  };
}
