// SEBA DARK Comprehensive 14-Section Natal Chart Report Engine
// Generates deeply personalized, multi-paragraph, non-deterministic interpretations
// grounded strictly in calculated planetary signs, degrees, houses, rulers, aspects & cycles.

import { ZODIAC_SIGNS } from './astrologyEngine.js';
import { calculateCurrentTransits } from './transitEngine.js';
import {
  SIGN_PROFILES,
  HOUSE_PROFILES,
  PLANET_PROFILES,
  getDegreePhaseNote
} from '../data/astrologyKnowledge.js';

function getSignProfile(signName) {
  return SIGN_PROFILES[signName] || SIGN_PROFILES["Koç"];
}

function findPlanet(chart, id) {
  return chart.planets?.find((p) => p.id === id) || null;
}

function getPlanetsInHouse(chart, houseNum) {
  if (chart.meta?.birthTimeUnknown) return [];
  return (chart.planets || []).filter((p) => p.house === houseNum);
}

function getAspectsForPlanet(chart, planetName, category = null) {
  return (chart.aspects || []).filter(
    (a) => (a.p1 === planetName || a.p2 === planetName) && (!category || a.category === category)
  );
}

function formatPlanetRef(p, birthTimeUnknown) {
  if (!p) return '';
  const houseTxt = !birthTimeUnknown && p.house ? `, ${p.house}. Ev` : '';
  const retroTxt = p.isRetrograde && p.id !== 'northNode' ? ' (Rx)' : '';
  return `${p.sign} burcunda (${p.formattedDegree}${houseTxt}${retroTxt})`;
}

function getHouseRulerInfo(chart, houseNum) {
  const house = chart.houses?.find((h) => h.num === houseNum);
  if (!house) return null;
  const signMeta = ZODIAC_SIGNS.find((s) => s.name === house.rulerSign) || ZODIAC_SIGNS[0];
  const rulerPlanet = chart.planets?.find(
    (p) => p.name === signMeta.ruler || signMeta.ruler.includes(p.name)
  );
  const rulerAspects = rulerPlanet ? getAspectsForPlanet(chart, rulerPlanet.name, 'major') : [];
  return {
    house,
    cuspSign: house.rulerSign,
    cuspSymbol: house.symbol,
    rulerName: signMeta.ruler,
    rulerPlanet,
    rulerAspects
  };
}

function formatAspectListBrief(aspectsList, planetName) {
  if (!aspectsList || aspectsList.length === 0) return 'belirgin bir majör açı kurmuyor';
  return aspectsList
    .slice(0, 3)
    .map((a) => {
      const other = a.p1 === planetName ? a.p2 : a.p1;
      return `${other} ile ${a.type.split(' ')[0]} (${a.symbol}, orb ${a.orb}°)`;
    })
    .join(', ');
}

// Determine aspect tension/harmony dynamics between two planets
function analyzeAspectDetails(asp) {
  const isConjunction = asp.type.includes('Kavuşum');
  const isSextile = asp.type.includes('Sekstil');
  const isTrine = asp.type.includes('Üçgen');
  const isSquare = asp.type.includes('Kare');
  const isOpposition = asp.type.includes('Karşıt');
  const isQuincunx = asp.type.includes('Quincunx');

  const orbStrength =
    asp.orbNumeric <= 1.5
      ? 'Çok dar orb ile çalışan bu açı haritanın en belirgin çekirdek temalarından biridir.'
      : asp.orbNumeric <= 4.0
      ? 'Orta-dar orb ile çalışan bu yerleşim kişiliğinde ve yaşam seçimlerinde düzenli olarak hissedilir.'
      : 'Geniş orb ile çalışan bu açı günlük yaşamda arka planda destekleyici veya ince ayarlayıcı bir akım oluşturur.';

  const domainTags = [];
  const pairIds = [asp.p1Id, asp.p2Id];
  if (pairIds.some((id) => ['sun', 'moon', 'mercury', 'uranus'].includes(id))) domainTags.push('Kişilik & Zihin');
  if (pairIds.some((id) => ['venus', 'moon', 'mars'].includes(id))) domainTags.push('İlişkiler & Duygular');
  if (pairIds.some((id) => ['saturn', 'jupiter', 'mars', 'sun', 'mercury'].includes(id))) domainTags.push('Kariyer & Yönelim');
  if (pairIds.some((id) => ['pluto', 'neptune', 'chiron', 'northNode', 'lilith'].includes(id))) domainTags.push('İçsel Dönüşüm');

  let meaning = '';
  let positive = '';
  let challenge = '';

  if (isConjunction) {
    meaning = `${asp.p1} ve ${asp.p2} enerjileri aynı burç noktasında birleşerek tek bir güçlü odak noktası oluşturur. Bu iki işlev birbirinden bağımsız çalışmak yerine aynı anda aktive olur. ${orbStrength}`;
    positive = `${asp.p1} dürtüsü ile ${asp.p2} potansiyelini bir araya getirerek yüksek odaklanma, bütünlük ve özgün bir ifade gücü üretir.`;
    challenge = `İki gezegenin aşırı iç içe geçmesi nedeniyle birini diğerinden ayırıp nesnel mesafe koymakta zaman zaman zorlanabilirsin.`;
  } else if (isTrine) {
    meaning = `${asp.p1} ile ${asp.p2} arasındaki 120° Üçgen açısı, genellikle aynı element içinde doğal bir akış ve zahmetsiz bir uyum yaratır. ${orbStrength}`;
    positive = `Doğuştan gelen akıcı bir yetenek, kriz anlarında kendiliğinden devreye giren bir destek ve iki yaşam alanı arasında kolay işbirliği sunar.`;
    challenge = `Çok rahat aktığı için bu yeteneği bilinçli çabayla geliştirmek yerine rehavete kapılma veya hafife alma riski doğabilir.`;
  } else if (isSextile) {
    meaning = `${asp.p1} ve ${asp.p2} arasındaki 60° Sekstil açısı, uyumlu elementler arasında bilinçli adımlarla aktive olan bir fırsat köprüsüdür. ${orbStrength}`;
    positive = `Öğrenmeye, işbirliğine ve yaratıcı çözümler üretmeye açık bir zemin hazırlar; inisiyatif aldığında hızlı karşılık verir.`;
    challenge = `Üçgen gibi kendiliğinden akmaz; senin bilinçli niyetini ve adım atmanı beklediği için kullanılmadığında potansiyel halde kalabilir.`;
  } else if (isSquare) {
    meaning = `${asp.p1} ile ${asp.p2} arasındaki 90° Kare açısı, farklı yönlere çekilen iki enerji arasında güçlü bir büyüme gerilimi yaratır. ${orbStrength}`;
    positive = `Seni durağanlıktan çıkarır, çözüm üretmeye iter ve üzerinde çalıştığında haritandaki en büyük ustalık ve başarı motoruna dönüşür.`;
    challenge = `İçsel sürtünme, sabırsızlık veya iki farklı ihtiyaç arasında sıkışmışlık hissi yaratarak aceleci tepkilere yol açabilir.`;
  } else if (isOpposition) {
    meaning = `${asp.p1} ve ${asp.p2} arasındaki 180° Karşıt açısı, birbirinin karşısında duran iki kutup arasında denge ve farkındalık kurma davetidir. ${orbStrength}`;
    positive = `Hem kendi içindeki karşıt uçları hem de ilişkiler aracılığıyla karşındaki insanların perspektifini görmeni sağlayan yüksek bir nesnellik kazandırır.`;
    challenge = `Bir kutba fazla yaslanıp diğerini dış dünyaya veya partnerlere yansıtma, git-geller ve kararsızlık yaşama eğilimi doğabilir.`;
  } else if (isQuincunx) {
    meaning = `${asp.p1} ile ${asp.p2} arasındaki 150° Quincunx açısı, ortak element veya nitelik paylaşmayan iki farklı ihtiyacın sürekli uyumlanmasını gerektirir. ${orbStrength}`;
    positive = `Sıra dışı yaratıcı çözümler geliştirmeni, esneklik kazanmanı ve birbirinden alakasız görünen becerileri birleştirmeni sağlar.`;
    challenge = `İki alan arasında ince ayar tutturana kadar huzursuzluk veya "bir şeyi seçerken diğerinden ödün verme" hissi yaratabilir.`;
  } else {
    meaning = `${asp.p1} ve ${asp.p2} arasındaki ${asp.type.split(' ')[0]} açısı, ince ayar ve mikro farkındalık gerektiren hassas bir enerji bağıdır. ${orbStrength}`;
    positive = `Küçük düzeltmelerle iki farklı yeteneğin birbirini beslemesini sağlar.`;
    challenge = `Fark edilmediğinde hafif bir içsel huzursuzluk veya kararsızlık olarak hissedilebilir.`;
  }

  return {
    ...asp,
    meaning,
    positive,
    challenge,
    affectedAreas: domainTags.length > 0 ? domainTags : ['Genel Harita Dinamiği']
  };
}

// Compute Real Astrological Timing & Life Cycles (no fabricated dates)
function buildAstrologicalLifeCycles(chart) {
  const bYear = chart.meta?.birthYear || 1996;
  const bMonth = chart.meta?.birthMonth || 12;
  const bDay = chart.meta?.birthDay || 14;
  const now = new Date();
  let age = now.getFullYear() - bYear;
  if (now.getMonth() + 1 < bMonth || (now.getMonth() + 1 === bMonth && now.getDate() < bDay)) {
    age--;
  }

  const saturn = findPlanet(chart, 'saturn');
  const jupiter = findPlanet(chart, 'jupiter');
  const northNode = findPlanet(chart, 'northNode');
  const uranus = findPlanet(chart, 'uranus');
  const neptune = findPlanet(chart, 'neptune');
  const pluto = findPlanet(chart, 'pluto');
  const chiron = findPlanet(chart, 'chiron');
  const unk = chart.meta?.birthTimeUnknown;

  const tagStatus = (startAge, endAge) => {
    if (age > endAge) return 'past';
    if (age >= startAge && age <= endAge) return 'current';
    return 'upcoming';
  };

  const cycles = [
    {
      id: 'jupiter-return-1',
      title: '1. Jüpiter Dönüşü (Ufuk Genişlemesi)',
      category: 'Jüpiter Döngüleri',
      ageRange: '11 – 12 Yaş',
      dateRange: `${bYear + 11} – ${bYear + 12}`,
      status: tagStatus(11, 12),
      affectedPlacement: `Natal Jüpiter: ${formatPlanetRef(jupiter, unk)}`,
      interpretation: `Jüpiter yaklaşık 11,86 yılda Zodyak turunu tamamlayarak doğduğun andaki ${jupiter?.sign} (${jupiter?.formattedDegree}) derecesine ilk kez geri döner. Bu döngü dünyayı kendi merakınla keşfetmeye başladığın, eğitim ve inanç tohumlarının atıldığı erken genişleme dönemini simgeler.`
    },
    {
      id: 'saturn-opp-1',
      title: 'İlk Satürn Karşıtlığı (Sınır Testi)',
      category: 'Satürn Döngüleri',
      ageRange: '14 – 15 Yaş',
      dateRange: `${bYear + 14} – ${bYear + 15}`,
      status: tagStatus(14, 15),
      affectedPlacement: `Natal Satürn: ${formatPlanetRef(saturn, unk)}`,
      interpretation: `Transit Satürn, natal ${saturn?.sign} Satürn'üne karşıt açı kurduğunda bireysel sorumluluk ile dış otoriteler arasındaki ilk gerilim belirginleşir. Kendi sınırlarını ve neye "hayır" demek istediğini fark etmeye başladığın bir eşiktir.`
    },
    {
      id: 'nodal-return-1',
      title: '1. Ay Düğümleri Dönüşü (Yönelim Eşiği)',
      category: 'Ay Düğümleri',
      ageRange: '18 – 19 Yaş',
      dateRange: `${bYear + 18} – ${bYear + 19}`,
      status: tagStatus(18, 19),
      affectedPlacement: `Kuzey Ay Düğümü: ${formatPlanetRef(northNode, unk)}`,
      interpretation: `Ay Düğümleri 18,6 yılda bir doğduğun andaki konumuna döner. Kuzey Ay Düğümü'nün ${northNode?.sign} yönündeki gelişim çağrısı, yetişkinliğe adım atarken hangi yeni becerilere ve deneyimlere açılman gerektiğini hatırlatır.`
    },
    {
      id: 'jupiter-return-2',
      title: '2. Jüpiter Dönüşü (Fırsat & Açılım)',
      category: 'Jüpiter Döngüleri',
      ageRange: '23 – 24 Yaş',
      dateRange: `${bYear + 23} – ${bYear + 24}`,
      status: tagStatus(23, 24),
      affectedPlacement: `Natal Jüpiter: ${formatPlanetRef(jupiter, unk)}`,
      interpretation: `İkinci Jüpiter dönüşü${jupiter?.house && !unk ? ` haritandaki ${jupiter.house}. ev konularında` : ''} kariyer, eğitim veya yaşam vizyonunda yeni kapılar aralar. İyimserlik ile gerçekçi çabayı birleştirmek bu dönemin verimini artırır.`
    },
    {
      id: 'nodal-reversal-2',
      title: 'Ters Ay Düğümleri Döngüsü (Rota Kontrolü)',
      category: 'Ay Düğümleri',
      ageRange: '27 – 28 Yaş',
      dateRange: `${bYear + 27} – ${bYear + 28}`,
      status: tagStatus(27, 28),
      affectedPlacement: `Kuzey/Güney Düğüm Ekseni: ${northNode?.sign} / ${chart.southNode?.sign}`,
      interpretation: `Transit Düğümler natal düğümlerinle ters konuma geldiğinde, alışılmış konfor alanından (${chart.southNode?.sign}) çıkıp daha otantik bir yaşam doğrultusuna (${northNode?.sign}) yönelme ihtiyacı güçlenir.`
    },
    {
      id: 'saturn-return-1',
      title: '1. Büyük Satürn Dönüşü (Olgunlaşma Eşiği)',
      category: 'Satürn Döngüleri',
      ageRange: '28 – 30 Yaş',
      dateRange: `${bYear + 28} – ${bYear + 30}`,
      status: tagStatus(28, 30),
      affectedPlacement: `Natal Satürn: ${formatPlanetRef(saturn, unk)}`,
      interpretation: `Satürn yaklaşık 29,5 yıllık yörüngesini tamamlayarak doğduğun andaki ${saturn?.sign} (${saturn?.formattedDegree}) noktasına döner. ${
        saturn?.house && !unk ? `${saturn.house}. ev temalarında ` : ''
      }artık sana hizmet etmeyen beklentileri ayıklayıp kalıcı sorumluluklar aldığın, uzun vadeli temeller inşa ettiğin en önemli olgunlaşma döngüsüdür.`
    },
    {
      id: 'jupiter-return-3',
      title: '3. Jüpiter Dönüşü (Uzmanlık & Genişleme)',
      category: 'Jüpiter Döngüleri',
      ageRange: '35 – 36 Yaş',
      dateRange: `${bYear + 35} – ${bYear + 36}`,
      status: tagStatus(35, 36),
      affectedPlacement: `Natal Jüpiter: ${formatPlanetRef(jupiter, unk)}`,
      interpretation: `Satürn dönüşünde kurulan sağlam temellerin üzerine bilgi, deneyim ve özgüvenle yeni bir büyüme dalgası eklenir. ${jupiter?.sign} doğasındaki değer üretme kapasiten daha görünür hale gelir.`
    },
    {
      id: 'saturn-square-2',
      title: 'Satürn Kapanış Karesi & İlk Sonuçlar',
      category: 'Satürn Döngüleri',
      ageRange: '36 – 37 Yaş',
      dateRange: `${bYear + 36} – ${bYear + 37}`,
      status: tagStatus(36, 37),
      affectedPlacement: `Natal Satürn: ${formatPlanetRef(saturn, unk)}`,
      interpretation: `30 yaş civarında attığın adımların pratik testten geçtiği ve hangi yapıların uzun vadede sürdürülebilir olduğunun netleştiği dönemdir.`
    },
    {
      id: 'nodal-return-2',
      title: '2. Ay Düğümleri Dönüşü (Ruhsal Yenilenme)',
      category: 'Ay Düğümleri',
      ageRange: '37 – 38 Yaş',
      dateRange: `${bYear + 37} – ${bYear + 38}`,
      status: tagStatus(37, 38),
      affectedPlacement: `Kuzey Ay Düğümü: ${formatPlanetRef(northNode, unk)}`,
      interpretation: `Hayatının ikinci büyük yönelim döngüsü, seni dışsal beklentilerden arınıp ${northNode?.sign} çizgisindeki öz amacına daha bilinçli bağlanmaya davet eder.`
    },
    {
      id: 'pluto-square',
      title: 'Plüton Karesi (Derin Psikolojik Dönüşüm)',
      category: 'Dış Gezegen Transitleri',
      ageRange: '38 – 42 Yaş',
      dateRange: `${bYear + 38} – ${bYear + 42}`,
      status: tagStatus(38, 42),
      affectedPlacement: `Natal Plüton: ${formatPlanetRef(pluto, unk)}`,
      interpretation: `Plüton'un eliptik yörüngesi nedeniyle yaşı kuşağa göre değişmekle birlikte genellikle 30'ların sonu ile 40'ların başında natal Plüton'a kare açı yapar. ${pluto?.sign} temasındaki kontrol kalıplarını dönüştürüp daha derin bir içsel güç ve otantiklik kazanma sürecini simgeler.`
    },
    {
      id: 'uranus-opposition',
      title: 'Uranüs Karşıtlığı & Neptün Karesi (Otantik Uyanış)',
      category: 'Dış Gezegen Transitleri',
      ageRange: '41 – 43 Yaş',
      dateRange: `${bYear + 41} – ${bYear + 43}`,
      status: tagStatus(41, 43),
      affectedPlacement: `Natal Uranüs (${uranus?.sign}) & Neptün (${neptune?.sign})`,
      interpretation: `Transit Uranüs yaklaşık 42 yaş civarında natal ${uranus?.sign} Uranüs'üne karşıt açı kurarken, Neptün de kendi natal konumuna kare açıya yaklaşır. Başkalarının beklentileriyle kurduğun rutinleri sorgulayıp hayatına daha özgür, yaratıcı ve anlamlı bir yön verme arzusunu tetikler.`
    },
    {
      id: 'jupiter-return-4',
      title: '4. Jüpiter Dönüşü (Bilgelik & Mentorluk)',
      category: 'Jüpiter Döngüleri',
      ageRange: '47 – 48 Yaş',
      dateRange: `${bYear + 47} – ${bYear + 48}`,
      status: tagStatus(47, 48),
      affectedPlacement: `Natal Jüpiter: ${formatPlanetRef(jupiter, unk)}`,
      interpretation: `Biriken yaşam tecrübesinin başkalarına rehberlik eden bir bilgeliğe ve geniş vizyona dönüştüğü olgunluk açılımıdır.`
    },
    {
      id: 'chiron-return',
      title: 'Kiron Dönüşü (Bütünleşme & İçsel Şifa)',
      category: 'Dış Gezegen Transitleri',
      ageRange: '49 – 51 Yaş',
      dateRange: `${bYear + 49} – ${bYear + 51}`,
      status: tagStatus(49, 51),
      affectedPlacement: `Natal Kiron: ${formatPlanetRef(chiron, unk)}`,
      interpretation: `Kiron yaklaşık 50 yılda doğduğun andaki ${chiron?.sign} konumuna döner. Yıllar boyunca hassasiyet taşıdığın konuların artık bir zayıflık değil, kendini ve başkalarını anlama bilgeliğine dönüştüğünü görmeni sağlar.`
    },
    {
      id: 'saturn-return-2',
      title: '2. Büyük Satürn Dönüşü (Miras & Ustalık)',
      category: 'Satürn Döngüleri',
      ageRange: '58 – 60 Yaş',
      dateRange: `${bYear + 58} – ${bYear + 60}`,
      status: tagStatus(58, 60),
      affectedPlacement: `Natal Satürn: ${formatPlanetRef(saturn, unk)}`,
      interpretation: `İkinci Satürn dönüşü gereksiz yükleri sadeleştirip hayatının gerçek önceliklerine, kalıcı değerlerine ve içsel huzuruna odaklandığın bilge hasat dönemidir.`
    }
  ];

  // Append Live Real-Time Transits calculated for Today
  const liveTransits = calculateCurrentTransits(chart);
  const keyLivePlanets = liveTransits.currentPlanets.filter((p) =>
    ['saturn', 'jupiter', 'uranus', 'neptune', 'pluto'].includes(p.id)
  );

  const liveTransitEntries = keyLivePlanets.map((tp) => ({
    id: `live-${tp.id}`,
    title: `Güncel ${tp.name} Transiti (${tp.sign} • ${tp.formattedDegree}${tp.isRetro ? ' Rx' : ''})`,
    category: 'Canlı Gökyüzü Transitleri',
    ageRange: `Güncel (${liveTransits.dateFormatted})`,
    dateRange: 'Şu An Aktif',
    status: 'current',
    affectedPlacement: unk
      ? `Gökyüzü ${tp.sign} burcunda ilerlerken haritana kolektif ${tp.element} atmosferi taşıyor.`
      : `Doğum haritandaki ${tp.activatedHouse}. Ev (${HOUSE_PROFILES[tp.activatedHouse]?.domain.split(',')[0]}) alanından geçiyor.`,
    interpretation: `${tp.name} şu an ${tp.sign} burcunda${
      tp.isRetro ? ' retro hareketle içsel gözden geçirme vurgusu yaparak' : ' direkt hareketle'
    } ${unk ? `haritandaki ${tp.theme.toLowerCase()} alanını` : `haritandaki ${tp.activatedHouse}. ev konularını`} aktive ediyor. ${
      tp.id === 'saturn'
        ? 'Bu geçiş senden sabır, yapı kurma ve gerçekçi sorumluluk almanı ister.'
        : tp.id === 'jupiter'
        ? 'Bu geçiş bulunduğu alanda öğrenme, büyüme ve yeni ufuklara açılma fırsatlarını büyütür.'
        : 'Bu uzun soluklu dış gezegen geçişi yaşamında derin ve aşamalı bir farkındalık dönüşümü örer.'
    }`
  }));

  return {
    currentAge: age,
    dateFormatted: liveTransits.dateFormatted,
    liveTransitAspects: liveTransits.transitAspects || [],
    cycles: [...liveTransitEntries, ...cycles]
  };
}

// ============================================================================
// MASTER 14-SECTION NATAL CHART REPORT GENERATOR
// ============================================================================
export function generateComprehensiveNatalReport(chart) {
  if (!chart) return null;

  const unk = chart.meta?.birthTimeUnknown;
  const sun = findPlanet(chart, 'sun');
  const moon = findPlanet(chart, 'moon');
  const asc = chart.bigThree?.ascendant;
  const dsc = chart.angles?.descendant;
  const mc = chart.angles?.midheaven;
  const ic = chart.angles?.imumCoeli;
  const mercury = findPlanet(chart, 'mercury');
  const venus = findPlanet(chart, 'venus');
  const mars = findPlanet(chart, 'mars');
  const jupiter = findPlanet(chart, 'jupiter');
  const saturn = findPlanet(chart, 'saturn');
  const uranus = findPlanet(chart, 'uranus');
  const neptune = findPlanet(chart, 'neptune');
  const pluto = findPlanet(chart, 'pluto');
  const northNode = findPlanet(chart, 'northNode');
  const southNode = chart.southNode;
  const chiron = findPlanet(chart, 'chiron');
  const lilith = findPlanet(chart, 'lilith');

  const sunP = getSignProfile(sun?.sign);
  const moonP = getSignProfile(moon?.sign);
  const ascP = getSignProfile(asc?.sign);
  const mercP = getSignProfile(mercury?.sign);
  const venP = getSignProfile(venus?.sign);
  const marsP = getSignProfile(mars?.sign);
  const jupP = getSignProfile(jupiter?.sign);
  const satP = getSignProfile(saturn?.sign);
  const nnP = getSignProfile(northNode?.sign);
  const snP = getSignProfile(southNode?.sign);

  const elements = chart.elements || {};
  const modalities = chart.modalities || {};
  const sortedElements = Object.entries(elements).sort((a, b) => b[1] - a[1]);
  const sortedModalities = Object.entries(modalities).sort((a, b) => b[1] - a[1]);
  const domEl = sortedElements[0];
  const lowEl = sortedElements[sortedElements.length - 1];
  const domMod = sortedModalities[0];

  const majorAspects = (chart.aspects || []).filter((a) => a.category === 'major');
  const minorAspects = (chart.aspects || []).filter((a) => a.category === 'minor');
  const tightestAspect = majorAspects[0] || chart.aspects?.[0];
  const hardAspects = majorAspects.filter((a) => a.type.includes('Kare') || a.type.includes('Karşıt'));
  const softAspects = majorAspects.filter((a) => a.type.includes('Üçgen') || a.type.includes('Sekstil'));
  const retroPlanets = (chart.planets || []).filter((p) => p.isRetrograde && p.id !== 'northNode');

  const house2Ruler = getHouseRulerInfo(chart, 2);
  const house4Ruler = getHouseRulerInfo(chart, 4);
  const house5Ruler = getHouseRulerInfo(chart, 5);
  const house6Ruler = getHouseRulerInfo(chart, 6);
  const house7Ruler = getHouseRulerInfo(chart, 7);
  const house8Ruler = getHouseRulerInfo(chart, 8);
  const house9Ruler = getHouseRulerInfo(chart, 9);
  const house10Ruler = getHouseRulerInfo(chart, 10);
  const house12Ruler = getHouseRulerInfo(chart, 12);

  // Detect any stellium (3+ planets in same sign or house)
  const signCounts = {};
  const houseCounts = {};
  (chart.planets || []).forEach((p) => {
    signCounts[p.sign] = (signCounts[p.sign] || 0) + 1;
    if (p.house) houseCounts[p.house] = (houseCounts[p.house] || 0) + 1;
  });
  const signStelliums = Object.entries(signCounts).filter(([, c]) => c >= 3);
  const houseStelliums = Object.entries(houseCounts).filter(([, c]) => c >= 3);

  // --------------------------------------------------------------------------
  // 1. YOUR ASTROLOGICAL OVERVIEW
  // --------------------------------------------------------------------------
  const section1Overview = {
    id: 'overview',
    number: '01',
    title: 'Astrolojik Genel Bakış',
    subtitle: 'Your Astrological Overview',
    summary: `Güneş ${sun?.sign}, Ay ${moon?.sign}${
      unk ? ' (doğum saati belirsiz)' : `, Yükselen ${asc?.sign}`
    } ekseni üzerinde ${domEl[0]} elementinin (${domEl[1]} gökcismi) ve ${domMod[0]} niteliğin (${domMod[1]} gökcismi) belirlediği temel kozmik mimari.`,
    paragraphs: [
      `Doğum haritan, ${chart.meta?.birthDate} tarihinde ${chart.meta?.city} koordinatlarında gökyüzünün sunduğu eşsiz astronomik tabloyu yansıtır. Haritanın merkez üçlüsünü Güneş'in ${formatPlanetRef(sun, unk)}, Ay'ın ${formatPlanetRef(moon, unk)} ve ${
        unk
          ? 'doğum saatinin kesin olmaması nedeniyle yaklaşık 12:00 referansıyla ele alınan Yükselen ekseni'
          : `Yükselen'in ${asc?.sign} (${asc?.formattedDegree}) konumu`
      } oluşturur.`,
      `Element dağılımında ${domEl[0]} elementinin (${domEl[1]} yerleşim) baskın oluşu hayata öncelikle ${
        domEl[0] === 'Ateş'
          ? 'ilham, irade ve yaratıcı atılım'
          : domEl[0] === 'Toprak'
          ? 'somutlaştırma, güvenilirlik ve pratik inşa'
          : domEl[0] === 'Hava'
          ? 'düşünce, iletişim ve nesnel bağlantı kurma'
          : 'sezgi, duygusal derinlik ve empatik kavrayış'
      } penceresinden yaklaştığını gösterir. Buna karşılık ${lowEl[0]} elementinin (${lowEl[1]} yerleşim) daha az temsil edilmesi, yaşamında ${
        lowEl[0] === 'Ateş'
          ? 'özgüvenle inisiyatif almayı ve içsel kıvılcımı beslemeyi'
          : lowEl[0] === 'Toprak'
          ? 'fikirleri somut günlük rutinlere ve maddi istikrara bağlamayı'
          : lowEl[0] === 'Hava'
          ? 'duygusal yoğunluk karşısında nesnel mesafe ve açık iletişim kurmayı'
          : 'duygusal kırılganlıklara alan açıp sezgiyi dinlemeyi'
      } bilinçli olarak geliştirmenin sana büyük denge kazandıracağına işaret eder.`,
      `Nitelikler açısından ${domMod[0]} vurgu (${domMod[1]} gökcismi) krizlerde ve değişim dönemlerinde ${
        domMod[0] === 'Öncü'
          ? 'yeni yön başlatma ve inisiyatif alma'
          : domMod[0] === 'Sabit'
          ? 'kararlılıkla sürdürme, derinleşme ve direnç gösterme'
          : 'uyum sağlama, farklı açıları görme ve esnek manevra yapma'
      } eğilimini güçlendirir.${
        !unk && chart.chartRuler
          ? ` Harita yöneticin ${chart.chartRuler.planet}, ${chart.chartRuler.sign} burcunda ve ${chart.chartRuler.house}. evinde yer alarak tüm bu dinamikleri ${HOUSE_PROFILES[chart.chartRuler.house]?.keywords.join(', ').toLowerCase()} alanına yönlendirir.`
          : ''
      }`
    ],
    highlights: [
      { label: 'Baskın Element', value: `${domEl[0]} (${domEl[1]})` },
      { label: 'Baskın Nitelik', value: `${domMod[0]} (${domMod[1]})` },
      { label: 'Majör / Minör Açı', value: `${majorAspects.length} / ${minorAspects.length}` },
      { label: 'Retro Gökcismi', value: `${retroPlanets.length} Adet` }
    ]
  };

  // --------------------------------------------------------------------------
  // 2. PERSONALITY AND INNER WORLD – KİŞİLİK
  // --------------------------------------------------------------------------
  const sunAspects = getAspectsForPlanet(chart, sun?.name, 'major');
  const moonAspects = getAspectsForPlanet(chart, moon?.name, 'major');
  const sunMoonContrast =
    sun?.element !== moon?.element
      ? `Güneş'in ${sun?.element} elementindeki (${sun?.sign}) dışa dönük yaşam iradesi ile Ay'ın ${moon?.element} elementindeki (${moon?.sign}) içsel duygusal ihtiyacı farklı frekanslarda çalışır. Bu durum zaman zaman "aklımın/kimliğimin istediği yön ile kalbimin aradığı güven birbirinden farklı" hissini yaratabilir; ancak ikisini birbirine rakip değil birbirini tamamlayan iki kanat gibi kullandığında olağanüstü bir çok boyutluluk kazanırsın.`
      : `Güneş'in ve Ay'ın aynı ${sun?.element} elementinde buluşması (${sun?.sign} ve ${moon?.sign}), dışsal hedeflerinle içsel duyguların arasında doğal bir tutarlılık kurmanı kolaylaştırır; ancak aynı elementin aşırılığına kapılmamak için diğer elementlerden denge alman değerlidir.`;

  const section2Personality = {
    id: 'personality',
    number: '02',
    title: 'Kişilik ve İç Dünya',
    subtitle: 'Personality and Inner World',
    summary: `Güneş ${sun?.sign} öz kimliği, Ay ${moon?.sign} duygusal doğası, Merkür ${mercury?.sign} zihni, Venüs ${venus?.sign} değer algısı ve Mars ${mars?.sign} iradesinin çok katmanlı etkileşimi.`,
    paragraphs: [
      `Kimliğinin çekirdeğinde yer alan Güneş'in ${formatPlanetRef(sun, unk)}, temel yaşam motivasyonunun ${sunP.essence} olduğunu gösterir. ${
        sun?.house && !unk
          ? `${sun.house}. evde parlayan bu Güneş, özgüvenini en çok ${HOUSE_PROFILES[sun.house]?.domain.toLowerCase()} alanında kendini ortaya koyduğunda besler.`
          : ''
      } Güneş'in ${formatAspectListBrief(sunAspects, sun?.name)} ile etkileşim içinde olması, kimliğini inşa ederken hem içsel dürtülerinle hem de dış dünyanın beklentileriyle sürekli bir diyalog halinde olduğunu gösterir. Gölge tarafında ise ${sunP.shadow} eğilimini fark ettiğinde, bunu bastırmak yerine bilinçli olgunluğa dönüştürme gücüne sahipsin.`,
      `Duygusal dünyana inildiğinde Ay'ın ${formatPlanetRef(moon, unk)} konumda bulunması, iç dünyanda ${moonP.emotional}. Güneş dışarıya nasıl parlamak istediğini gösterirken, Ay yorulduğunda veya savunmasız kaldığında nasıl sığınak aradığını anlatır. ${
        moon?.house && !unk ? `${moon.house}. ev yerleşimi duygusal tatmininin özellikle ${HOUSE_PROFILES[moon.house]?.keywords.join(' ve ').toLowerCase()} temalarıyla yakından bağlantılı olduğunu gösterir. ` : ''
      }Ay'ın kurduğu açılar (${formatAspectListBrief(moonAspects, moon?.name)}) duygusal hassasiyetlerinin ${
        moonAspects.some((a) => a.type.includes('Kare') || a.type.includes('Karşıt'))
          ? 'zaman zaman içsel gerilim ve derin sorgulama yaratsa da seni güçlü bir duygusal farkındalığa taşıdığını'
          : 'sezgisel akış ve empatik uyumla kolayca ifade bulabildiğini'
      } ortaya koyar.`,
      unk
        ? `Doğum saatin net olmadığı için Yükselen burç yaklaşık ele alınmıştır; ancak kişisel gezegenlerin burç yerleşimleri ve açıları dış dünyaya yansıttığın kişilik çizgilerini güçlü biçimde ortaya koyar. Sosyal ortamlarda ilk izlenimini belirleyen dinamik, Güneş ${sun?.sign} ve Venüs ${venus?.sign} çizgisinin harmanından doğar.`
        : `Dış dünyayla kurduğun ilk temas kapısı olan Yükselen ${asc?.sign} (${asc?.formattedDegree}), insanların seni ilk tanıdığında algıladığı aurayı belirler. ${ascP.essence.charAt(0).toUpperCase() + ascP.essence.slice(1)} izlenimi verirsin; ancak seni yakından tanıyanlar yüzeydeki bu ${asc?.sign} duruşunun altında Güneş ${sun?.sign} kimliği ve Ay ${moon?.sign} hassasiyeti taşıyan çok daha derin bir iç dünya olduğunu keşfeder.`,
      `Zihinsel işleyişini ve iletişim tarzını yöneten Merkür'ün ${formatPlanetRef(mercury, unk)} yerleşimi, düşüncelerini ${mercP.mental} şeklinde ortaya koyar. Sevgi dilini, estetik zevkini ve kişisel değerlerini biçimlendiren Venüs ${formatPlanetRef(venus, unk)} ise ${venP.love}. Harekete geçme, mücadele ve sınır koyma enerjini yöneten Mars ${formatPlanetRef(mars, unk)} ise ${marsP.drive}. Bu üç kişisel gezegenin (${mercury?.sign} zihin, ${venus?.sign} kalp/değer, ${mars?.sign} eylem) bir arada çalışması, karar alma anlarında hem düşünce hem duygu hem de irade arasında kurduğun özgün dengeyi oluşturur.`,
      sunMoonContrast,
      `Kişisel gelişim açısından senin en verimli kendini ifade alanı; doğal yeteneklerin olan ${sun?.element} enerjisi ile ${mercP.mental.split(' ')[0]} iletişim kapasiteni birleştirirken, ${sunP.shadow} veya ${moonP.shadow} gibi gölge refleksleri şefkatle gözlemleyebilmendir. Zorlayıcı içsel gerilimlerin zayıflık değil, seni yüzeysel konfordan çıkarıp derin bir öz-farkındalığa taşıyan dinamik yakıtlardır.`
    ]
  };

  // --------------------------------------------------------------------------
  // 3. CAREER AND PROFESSIONAL LIFE – KARİYER VE İŞ HAYATI
  // --------------------------------------------------------------------------
  const careerInterests = new Set();
  const careerSigns = [mc?.sign, saturn?.sign, mercury?.sign, jupiter?.sign].filter(Boolean);
  if (careerSigns.some((s) => ['Oğlak', 'Koç', 'Aslan', 'Akrep'].includes(s))) careerInterests.add('Yönetim & Stratejik Liderlik');
  if (careerSigns.some((s) => ['Boğa', 'Oğlak', 'Terazi', 'Başak'].includes(s))) careerInterests.add('İş Geliştirme, Finans & Organizasyon');
  if (careerSigns.some((s) => ['Kova', 'İkizler', 'Başak', 'Akrep'].includes(s))) careerInterests.add('Teknoloji, Sistem Mimarisi & Analiz');
  if (careerSigns.some((s) => ['Yay', 'İkizler', 'Yengeç', 'Balık'].includes(s))) careerInterests.add('Eğitim, Danışmanlık & Bilgi Paylaşımı');
  if (careerSigns.some((s) => ['İkizler', 'Terazi', 'Yay', 'Aslan'].includes(s))) careerInterests.add('İletişim, Medya & İçerik Stratejisi');
  if (careerSigns.some((s) => ['Akrep', 'Başak', 'Kova', 'Yay'].includes(s))) careerInterests.add('Araştırma, Veri & Derin Uzmanlık');
  if (careerSigns.some((s) => ['Balık', 'Aslan', 'Terazi', 'Boğa'].includes(s))) careerInterests.add('Yaratıcı Üretim, Tasarım & Sanat');

  const mcP = getSignProfile(mc?.sign || sun?.sign);
  const h6P = getSignProfile(house6Ruler?.cuspSign || mercury?.sign);
  const saturnAspects = getAspectsForPlanet(chart, saturn?.name, 'major');
  const marsAspects = getAspectsForPlanet(chart, mars?.name, 'major');

  const section3Career = {
    id: 'career',
    number: '03',
    title: 'Kariyer ve İş Hayatı',
    subtitle: 'Career and Professional Life',
    summary: `${
      unk ? `Güneş ${sun?.sign}, Satürn ${saturn?.sign} ve Merkür ${mercury?.sign}` : `Tepe Noktası (MC) ${mc?.sign}, 10. Ev, 6. Ev ve Satürn ${saturn?.sign}`
    } göstergeleri ışığında mesleki eğilimler, liderlik tarzı ve uzun vadeli gelişim.`,
    paragraphs: [
      unk
        ? `Doğum saatin bilinmediği için 10. Ev (Tepe Noktası / MC), 2. Ev ve 6. Ev dereceleri kesinleşmese de profesyonel duruşun; Güneş ${sun?.sign}, Merkür ${mercury?.sign}, Mars ${mars?.sign}, Jüpiter ${jupiter?.sign} ve Satürn ${saturn?.sign} yerleşimlerinin etkileşimi üzerinden net biçimde okunur.`
        : `Kariyer zirveni ve toplumsal itibarını simgeleyen Tepe Noktan (MC) ${mc?.sign} burcunda (${mc?.formattedDegree}) yer alır. Bu konum, dış dünyada ${mcP.vocation} gibi alanlarda doğal bir çekim ve saygınlık inşa etme eğilimini gösterir. 10. ev yöneticin ${house10Ruler?.rulerName}${
            house10Ruler?.rulerPlanet ? ` (${formatPlanetRef(house10Ruler.rulerPlanet, unk)})` : ''
          }, mesleki hedeflerinin enerjisini özellikle ${
            house10Ruler?.rulerPlanet?.house ? `${house10Ruler.rulerPlanet.house}. ev temaları` : 'kişisel uzmanlık alanın'
          } üzerinden beslediğini anlatır.${
            getPlanetsInHouse(chart, 10).length > 0
              ? ` 10. Evinde yer alan ${getPlanetsInHouse(chart, 10).map((p) => p.name).join(', ')} kariyer görünürlüğünü doğrudan güçlendirir.`
              : ` 10. Evin boş olsa da bu alan pasif değildir; MC ${mc?.sign} burcu ve yöneticisi ${house10Ruler?.rulerName} mesleki yönelimini güçlü biçimde şekillendirir.`
          }`,
      `Günlük çalışma düzenini ve iş ortamını anlatan ${
        unk ? `Merkür ${mercury?.sign} ve Mars ${mars?.sign} yerleşimin` : `6. Ev (${house6Ruler?.cuspSign}) ile yöneticisi ${house6Ruler?.rulerName}`
      }, iş hayatında ${h6P.mental} yaklaşımını ve pratik problem çözme refleksini ortaya koyar. Kişisel gelir ve kaynak üretimini simgeleyen ${
        unk ? `Venüs ${venus?.sign} ve Jüpiter ${jupiter?.sign}` : `2. Ev (${house2Ruler?.cuspSign}) ve yöneticisi ${house2Ruler?.rulerName}`
      } ise yeteneklerini somut değere dönüştürme biçimini gösterir. Uygun çalışma ortamın; yalnızca mekanik talimatları tekrarladığın yerler değil, ${
        domEl[0] === 'Ateş' || domEl[0] === 'Hava'
          ? 'inisiyatif alabildiğin, fikir üretebildiğin ve hareket alanı tanıyan dinamik yapılar'
          : 'net hedefleri olan, derinleşmeye izin veren ve istikrarlı sonuç üreten yapılar'
      }dır.`,
      `Liderlik ve çalışma biçimi açısından bakıldığında; Mars'ın ${formatPlanetRef(mars, unk)} konumu (${formatAspectListBrief(marsAspects, mars?.name)}) eylem ve rekabet motivasyonunu şekillendirir. ${
        ['Koç', 'Aslan', 'Oğlak', 'Akrep'].includes(sun?.sign) || ['Koç', 'Oğlak', 'Aslan'].includes(mars?.sign)
          ? 'Bağımsız karar alma, sorumluluk üstlenme ve kendi projenin kaptanı olma (sembolik girişimcilik) eğilimin belirgindir; ancak güçlü bir ekip içinde vizyon belirleyici rol üstlendiğinde de verimin yükselir.'
          : 'İşbirliği, uzmanlık paylaşımı ve karşılıklı güvene dayalı takım yapılarında verimin artar; yine de kendi özerk uzmanlık alanına sahip olduğunda girişimci potansiyelini özgürce ortaya koyabilirsin.'
      } Merkür'ün ${formatPlanetRef(mercury, unk)} konumu ise iş yerindeki iletişiminde ${mercP.mental} tarzını öne çıkarır.`,
      `Uzun vadeli profesyonel gelişimin anahtarı olan Satürn ${formatPlanetRef(saturn, unk)} (${formatAspectListBrief(saturnAspects, saturn?.name)}), kariyerde hızlı ve geçici başarılar yerine zamanla olgunlaşan, sarsılmaz bir ustalık talep eder. Jüpiter ${formatPlanetRef(jupiter, unk)} ise büyüme ve fırsat alanlarının ${jupP.vocation} yönünde genişlediğini hatırlatır. Bir doğum haritası tek bir mesleği zorunlu kılmaz; ancak bu yerleşimler özellikle ${Array.from(careerInterests).join(', ')} alanlarında güçlü doğal yatkınlıklar taşıdığına işaret eder.`
    ],
    interestAreas: Array.from(careerInterests)
  };

  // --------------------------------------------------------------------------
  // 4. LOVE AND RELATIONSHIPS – AŞK VE İLİŞKİLER
  // --------------------------------------------------------------------------
  const venusAspects = getAspectsForPlanet(chart, venus?.name, 'major');
  const dscP = getSignProfile(dsc?.sign || venus?.sign);
  const h5P = getSignProfile(house5Ruler?.cuspSign || venus?.sign);

  const section4Love = {
    id: 'love',
    number: '04',
    title: 'Aşk ve İlişkiler',
    subtitle: 'Love and Relationships',
    summary: `Venüs ${venus?.sign}, Mars ${mars?.sign}, Ay ${moon?.sign} ve ${
      unk ? 'ilişki ekseninin' : `7. Ev (${dsc?.sign}) / 5. Ev (${house5Ruler?.cuspSign}) / 8. Ev (${house8Ruler?.cuspSign})`
    } işaret ettiği sevgi dili, yakınlık ve bağlanma dinamikleri.`,
    paragraphs: [
      `Sevgi dilinin ve ilişkilerdeki değer arayışının kalbinde Venüs ${formatPlanetRef(venus, unk)} yer alır. Bu yerleşimle ${venP.love}. ${
        venusAspects.length > 0
          ? `Venüs'ün ${formatAspectListBrief(venusAspects, venus?.name)} ile kurduğu açılar, yakınlık kurarken hem çekim gücünü hem de hassas eşiklerini belirler.`
          : 'Venüsün majör açılardan ziyade bulunduğu burç ve evin saf niteliğiyle dingin ve özgün bir sevgi akışı sergiler.'
      } Çekim ve tutku enerjini yöneten Mars ${formatPlanetRef(mars, unk)} ise ilişkide arzu, cesaret ve çatışma tarzını ${marsP.drive} biçiminde ifade eder.`,
      `Duygusal dünyadaki temel ihtiyacın olan Ay ${formatPlanetRef(moon, unk)}, bir ilişkide yalnızca yüzeysel uyum değil, ruhsal olarak ${moonP.emotional} hissetmeyi beklediğini gösterir. İlişkide kendini güvende hissettiğinde son derece verici olabilirsin; ancak duygusal beklentilerin anlaşılmadığında ${moonP.shadow} eğilimi tetiklenebilir.`,
      unk
        ? `Doğum saatin bilinmediği için 5., 7. ve 8. ev başlangıçları kesinleşmese de Venüs–Ay–Mars üçlüsü romantik çekim, bağlılık yaklaşımı ve duygusal derinlik ihtiyacının ana hatlarını net biçimde çizer.`
        : `Romantizm ve flört alanın olan 5. Evin (${house5Ruler?.cuspSign}, yönetici ${house5Ruler?.rulerName}) sevgide ${h5P.love} arayışını beslerken; uzun vadeli ortaklık ve ikili bağlar kapın olan Alçalan (DSC) ${dsc?.sign} (${dsc?.formattedDegree}) ve 7. Evin, ilişkilerde kendi kişiliğini dengeleyen ${dscP.essence} niteliklere sahip partnerlere çekilebileceğini gösterir. Mahremiyet, güven ve duygusal derinleşme evin olan 8. Ev (${house8Ruler?.cuspSign}, yönetici ${house8Ruler?.rulerName}) ise gerçek yakınlığın ancak ${getSignProfile(house8Ruler?.cuspSign).roots} koşuluyla kök saldığını vurgular.`,
      `İlişki güçlü yönlerin arasında samimiyet, ${venP.essence.split(',')[0]} yaklaşımın ve değer verdiğin bağlara emek verme kapasiten öne çıkar. Gelişim alanı olarak ise; Mars–Ay veya Venüs açılarından kaynaklanabilecek iletişim gerilimlerinde susup içe biriktirmek ya da ani savunmaya geçmek yerine, kişisel sınırlarını ve duygusal beklentilerini açık ve sakin bir dille ifade etmek bağlarını sağlıklı kılar. Astroloji ilişki veya evlilik sonuçlarını kesinleştirmez; yalnızca nasıl sevdiğini ve hangi dinamiklerde büyüdüğünü anlamana ayna tutar.`
    ]
  };

  // --------------------------------------------------------------------------
  // 5. MONEY AND FINANCIAL THEMES – PARA VE FİNANS
  // --------------------------------------------------------------------------
  const jupiterAspects = getAspectsForPlanet(chart, jupiter?.name, 'major');
  const h2P = getSignProfile(house2Ruler?.cuspSign || venus?.sign);
  const h8P = getSignProfile(house8Ruler?.cuspSign || saturn?.sign);

  const section5Money = {
    id: 'money',
    number: '05',
    title: 'Para ve Finansal Temalar',
    subtitle: 'Money and Financial Themes',
    summary: `${
      unk ? 'Venüs, Jüpiter ve Satürn' : `2. Ev (${house2Ruler?.cuspSign}), 8. Ev (${house8Ruler?.cuspSign}), Venüs, Jüpiter ve Satürn`
    } yerleşimlerinin gösterdiği kaynak yönetimi, harcama/birikim eğilimi ve finansal sorumluluk bilinci.`,
    paragraphs: [
      unk
        ? `Doğum saati bilinmediği için 2. ve 8. ev sınırları yaklaşık kalsa da maddi değer algın ve kaynak yönetim eğilimlerin Venüs ${venus?.sign}, Jüpiter ${jupiter?.sign} ve Satürn ${saturn?.sign} ekseni üzerinden net bir sembolik tablo çizer.`
        : `Kişisel kazançlar ve öz-değer evin olan 2. Ev ${house2Ruler?.cuspSign} burcunda başlar; yöneticisi ${house2Ruler?.rulerName}${
            house2Ruler?.rulerPlanet ? ` (${formatPlanetRef(house2Ruler.rulerPlanet, unk)})` : ''
          } aracılığıyla kaynak üretme tarzın ${h2P.finance} eğilimi taşır. Ortak finans, paylaşılan kaynaklar ve borç/sermaye dengesini temsil eden 8. Evin ${house8Ruler?.cuspSign} burcunda olması (yöneticisi ${house8Ruler?.rulerName}) ise başkalarıyla paylaşılan maddi sorumluluklarda ${h8P.finance} yaklaşımını öne çıkarır.`,
      `Bolluk ve değer algısıyla ilişkili Venüs ${formatPlanetRef(venus, unk)} yaşam kalitesi, estetik veya keyif odaklı harcamalarda senin için "değerli olanı" tanımlar. Genişleme gezegeni Jüpiter ${formatPlanetRef(jupiter, unk)} (${formatAspectListBrief(jupiterAspects, jupiter?.name)}) ise fırsatlara yaklaşımında cömertlik ve vizyon sunar; ancak iyimserliğin aşırı harcamaya dönüşmemesi için sınırları gözetmek önemlidir.`,
      `Finansal disiplini ve uzun vadeli planlamayı yöneten Satürn ${formatPlanetRef(saturn, unk)} (${formatAspectListBrief(saturnAspects, saturn?.name)}), maddi güvenliğinin tesadüflerden ziyade sabırlı planlama, bütçe takibi ve zaman içinde inşa edilen uzmanlıkla sağlamlaştığını gösterir. Doğum haritası kesin gelir tahmini yapmaz veya yatırım tavsiyesi vermez; ancak kaynaklarını kendi özerk emeğinle yönetmek ile ortak finansal yapılarda şeffaf sınırlar kurmak arasındaki dengeyi fark etmene yardımcı olur.`
    ]
  };

  // --------------------------------------------------------------------------
  // 6. FAMILY, CHILDHOOD AND ROOTS – AİLE VE KÖKLER
  // --------------------------------------------------------------------------
  const icP = getSignProfile(ic?.sign || moon?.sign);
  const section6Family = {
    id: 'family',
    number: '06',
    title: 'Aile, Kökler ve İçsel Güvenlik',
    subtitle: 'Family, Childhood and Roots',
    summary: `${
      unk ? `Ay ${moon?.sign} ve Satürn ${saturn?.sign}` : `4. Ev (IC ${ic?.sign}), Ay ${moon?.sign}, Satürn ${saturn?.sign} ve 5. Ev`
    } üzerinden aile değerleri, özel alan ihtiyacı ve besleyici dinamikler.`,
    paragraphs: [
      unk
        ? `Doğum saati bilinmediği için 4. Ev (IC) burcu kesinleşmese de duygusal köklerin ve iç güvenlik ihtiyacın Ay ${moon?.sign} ve Satürn ${saturn?.sign} yerleşimlerinin etkileşimiyle güçlü biçimde şekillenir.`
        : `Haritanın en derin kök noktası olan 4. Ev ve IC noktası ${ic?.sign} burcunda (${ic?.formattedDegree}) yer alır; yöneticisi ${house4Ruler?.rulerName}${
            house4Ruler?.rulerPlanet ? ` (${formatPlanetRef(house4Ruler.rulerPlanet, unk)})` : ''
          } üzerindendir. Bu sembolik yerleşim, özel yaşam alanında ve aile değerlerinde ${icP.roots} ihtiyacını vurgular. Ev ortamın dış dünyanın gürültüsünden arınıp kendi merkezine döndüğün kutsal bir sığınak niteliğindedir.`,
      `Duygusal temelini ve aidiyet algını anlatan Ay ${formatPlanetRef(moon, unk)}, yakın bağlarda ${moonP.emotional} hissini aradığını gösterir. Satürn ${formatPlanetRef(saturn, unk)} ve kurduğu açılar (${formatAspectListBrief(saturnAspects, saturn?.name)}) ise ailevi sorumluluklar, sınırlar ve kendi ayakların üzerinde durma bilinciyle ilgili sembolik bir ciddiyet taşıyabilir; zamanla bu sorumluluk duygusu olgun ve güvenilir bir iç dayanıklılığa dönüşür.`,
      `Yaratıcılık, şefkat ve ebeveynlik/besleme temalarını taşıyan ${
        unk ? `Venüs ${venus?.sign} ve Ay ${moon?.sign} uyumu` : `5. Ev (${house5Ruler?.cuspSign}) ve Ay ${moon?.sign} yerleşimi`
      }, sevdiklerine veya kendi yaratıcı projelerine yaklaşırken hem koruyucu hem de bireyselliğe alan tanıyan bir tutum geliştirebileceğini gösterir. Astroloji yaşanmış somut çocukluk olaylarını bilmez; ancak duygusal güvenlik, aidiyet ve ev kurma değerlerinin nasıl çalıştığını anlamlı bir sembolik çerçevede aydınlatır.`
    ]
  };

  // --------------------------------------------------------------------------
  // 7. TALENTS AND STRENGTHS – YETENEKLER VE GÜÇLÜ YÖNLER
  // --------------------------------------------------------------------------
  const section7Talents = {
    id: 'talents',
    number: '07',
    title: 'Doğal Yetenekler ve Güçlü Yönler',
    subtitle: 'Talents and Strengths',
    summary: `${softAspects.length} uyumlu açı, ${domEl[0]} element gücü ve öne çıkan gezegen yerleşimlerinden doğan zihinsel, yaratıcı ve liderlik potansiyelleri.`,
    paragraphs: [
      `Haritandaki doğal güçlerin ilki ${domEl[0]} elementinin (${domEl[1]} gezegen) sağladığı ${
        domEl[0] === 'Ateş'
          ? 'vizyoner cesaret, ilham vericilik ve hızlı harekete geçme'
          : domEl[0] === 'Toprak'
          ? 'somutlaştırma, sabır, kalite algısı ve pratik inşa'
          : domEl[0] === 'Hava'
          ? 'analitik bağlantı kurma, iletişim çevikliği ve nesnel bakış'
          : 'yüksek duygusal zekâ, empati, sezgi ve sanatsal derinlik'
      } kapasitesidir. Merkür ${mercury?.sign} yerleşimin zihinsel keskinlik ve ifade becerisi kazandırırken, Güneş ${sun?.sign} ile birleştiğinde karmaşık konuları kendi özgün dilinle aktarabilme yeteneğin güçlenir.`,
      softAspects.length > 0
        ? `Haritanda yer alan ${softAspects
            .slice(0, 3)
            .map((a) => `${a.p1} ${a.symbol} ${a.p2} (${a.type.split(' ')[0]}, orb ${a.orb}°)`)
            .join(', ')} gibi uyumlu açılar, çaba harcadığında hızla verim aldığın doğal yetenek köprüleridir. Bu gezegenler arasındaki akış sayesinde hem zihinsel analiz hem de duygusal sezgi arasında kolayca geçiş yapabilirsin.`
        : `Haritanda uyumlu açılardan ziyade kavuşum ve dinamik açıların yoğunlaşması, yeteneklerinin "hazır konfor" yerine doğrudan deneyim ve odaklanmış emek yoluyla çok güçlü biçimde bilendiğini gösterir.`,
      `Liderlik ve uyum kapasiten; ${domMod[0]} niteliğin kararlılığı ile Ay ${moon?.sign} duygusal okuryazarlığının birleşiminden doğar. ${
        retroPlanets.length > 0
          ? `Ayrıca haritandaki ${retroPlanets.length} retro gezegen (${retroPlanets.map((r) => r.name).join(', ')}), yüzeyde görünmeyen derin bir içsel araştırma, bağımsız düşünme ve özgün yaratıcılık rezervi sunar.`
          : 'Tüm kişisel ve sosyal gezegenlerinin direkt hareketi ise fikirlerini ve kararlarını dış dünyaya doğrudan, akıcı ve zaman kaybetmeden aktarabilme çevikliği kazandırır.'
      }`
    ]
  };

  // --------------------------------------------------------------------------
  // 8. CHALLENGES AND PERSONAL GROWTH – ZORLUKLAR VE KİŞİSEL GELİŞİM
  // --------------------------------------------------------------------------
  const section8Challenges = {
    id: 'challenges',
    number: '08',
    title: 'Gelişim Alanları ve İçsel Sınavlar',
    subtitle: 'Challenges and Personal Growth',
    summary: `${hardAspects.length} dinamik açı, ${lowEl[0]} element dengesi, Satürn ${saturn?.sign} ve Kiron ${chiron?.sign} üzerinden tekrarlayan büyüme eşikleri.`,
    paragraphs: [
      hardAspects.length > 0
        ? `Doğum haritasındaki zorlayıcı açılar eksiklik değil, gelişim motorlarıdır. Haritandaki ${hardAspects
            .slice(0, 3)
            .map((a) => `${a.p1} ${a.symbol} ${a.p2} (${a.type.split(' ')[0]}, orb ${a.orb}°)`)
            .join(', ')} etkileşimleri hayatında tekrar eden bir içsel gerilim veya denge arayışı üretebilir. Bu gerilimle karşılaştığında iki uçtan birine savrulmak yerine, her iki gezegenin ihtiyacını aynı anda gözeten olgun bir orta yol kurmak seni dönüştürür.`
        : `Haritanda sert majör kare veya karşıt açıların az olması uyumu kolaylaştırsa da, konfor alanının içinde kalma riskine karşı ${minorAspects.length > 0 ? `${minorAspects[0].p1}–${minorAspects[0].p2} gibi minör açıların` : 'günlük sorumlulukların'} getirdiği ince ayar sinyallerini dikkate almak gelişimini diri tutar.`,
      `Satürn'ün ${formatPlanetRef(saturn, unk)} konumu, sabır, öz-disiplin ve korkularla yüzleşme konusunda uzun soluklu dersler sunar. Benzer şekilde Kiron'un ${formatPlanetRef(chiron, unk)} yerleşimi ve Kara Ay Lilith'in ${formatPlanetRef(lilith, unk)} konumu; hassasiyet hissettiğin veya kendini sansürlediğin alanlarda şefkatli bir farkındalık geliştirdikçe, tam da o noktaların en güçlü bilgeliğine dönüştüğünü hatırlatır.`,
      `Gelişim önerisi olarak: En az temsil edilen ${lowEl[0]} elementini (${lowEl[1]} yerleşim) günlük hayatına küçük pratik alışkanlıklarla dahil etmen ve Güneş ${sun?.sign} gölgesi olan "${sunP.shadow}" eğilimini fark ettiğin anlarda derin bir nefesle yavaşlaman büyük fark yaratır.`
    ]
  };

  // --------------------------------------------------------------------------
  // 9. LIFE PURPOSE AND PERSONAL DEVELOPMENT – YAŞAM AMACI
  // --------------------------------------------------------------------------
  const section9Purpose = {
    id: 'purpose',
    number: '09',
    title: 'Yaşam Amacı ve Ruhsal Evrim',
    subtitle: 'Life Purpose and Personal Development',
    summary: `Kuzey Ay Düğümü ${northNode?.sign} gelişim rotası, Güney Ay Düğümü ${southNode?.sign} konfor alanı, Satürn, Jüpiter, Kiron, 9. Ev ve 12. Ev temaları.`,
    paragraphs: [
      `Sembolik tekâmül ekseninde Güney Ay Düğümün ${formatPlanetRef(southNode, unk)}, doğuştan aşina olduğun ve zorlandığında kolayca geri çekildiğin konfor alanını temsil eder: ${snP.release}. Buna karşılık Kuzey Ay Düğümün ${formatPlanetRef(northNode, unk)} ise hayat boyunca bilinçli olarak geliştirmen gereken yeni yönü işaret eder: ${nnP.growth}. Bu iki uç arasında geçmiş becerilerini tamamen reddetmeden geleceğin yönüne adım atmak ruhsal olgunluğun özüdür.`,
      `Güneş'in ${sun?.sign} burcundaki yaratıcı özü bu düğüm ekseniyle birlikte okunduğunda, kendi ışığını başkalarının gölgesinde kalmadan ama egoya da kapılmadan paylaşma yolculuğu belirginleşir. Jüpiter ${formatPlanetRef(jupiter, unk)} sana anlam, inanç ve öğrenme yoluyla ufkunu genişletme kapısı açarken; Satürn ${formatPlanetRef(saturn, unk)} bu vizyonu somut ve etik bir sorumluluk çerçevesine oturtmanı ister. Kiron ${formatPlanetRef(chiron, unk)} ise kendi içsel hassasiyetlerini kabul ettikçe başkalarına ilham ve şifa verebilme kapasiteni anlatır.`,
      unk
        ? `Anlam arayışı ve içsel sığınak temalarında Jüpiter ${jupiter?.sign}, Neptün ${neptune?.sign} ve Güneş ${sun?.sign} etkileşimleri; hem felsefi merakı hem de derin içsel sessizlik ihtiyacını dengeli biçimde beslemeni önerir.`
        : `Yüksek anlam, felsefe ve dünya görüşü evin olan 9. Ev (${house9Ruler?.cuspSign}, yönetici ${house9Ruler?.rulerName}) ile bilinçaltı, inziva ve ruhsal yenilenme evin olan 12. Ev (${house12Ruler?.cuspSign}, yönetici ${house12Ruler?.rulerName}), dış dünyadaki bilgi ve keşif deneyimini içsel bir dinginlik ve sezgisel bilgelikle harmanladığında büyük bir iç huzura ulaştığını gösterir. Bunlar değişmez bir kader hükmü değil, farkındalıkla seçebileceğin sembolik gelişim yollarıdır.`
    ]
  };

  // --------------------------------------------------------------------------
  // 10. PLANETARY PLACEMENT INTERPRETATIONS – GEZEGEN YERLEŞİMLERİ
  // --------------------------------------------------------------------------
  const planetaryPlacements = (chart.planets || []).map((planet) => {
    const pProf = PLANET_PROFILES[planet.id] || PLANET_PROFILES.sun;
    const sProf = getSignProfile(planet.sign);
    const pAspects = getAspectsForPlanet(chart, planet.name);
    const majorP = pAspects.filter((a) => a.category === 'major');
    const minorP = pAspects.filter((a) => a.category === 'minor');
    const houseInfo = !unk && planet.house ? HOUSE_PROFILES[planet.house] : null;
    const decanNote = getDegreePhaseNote(planet.degree);

    const paragraphs = [
      `${planet.name}, haritanda ${planet.sign} burcunda (${planet.formattedDegree})${
        houseInfo ? ` ve ${planet.house}. Ev (${houseInfo.domain.split(',')[0]}) alanında` : ''
      }${planet.isRetrograde && planet.id !== 'northNode' ? ' retro (geri) hareketle' : ''} konumlanır. Bu gezegen senin ${pProf.title.toLowerCase()} mekanizmanı yönetir; ${planet.sign} burcunun ${planet.element} elementi ve ${planet.modality} niteliği ile birleşerek ${sProf.essence} tonuyla ifade bulur.`,
      `${decanNote} Sağlıklı çalıştığında ${pProf.healthy} kapasitesi ortaya koyar; gerilim altında ise ${pProf.challenge} eğilimine dikkat etmek gerekir.${
        houseInfo
          ? ` ${planet.house}. evde yer alması, bu gezegen enerjisini yaşamında doğrudan ${houseInfo.keywords.join(', ').toLowerCase()} konularına odaklar.`
          : ' Doğum saati netleştiğinde bu yerleşimin kesin ev alanı da netlik kazanacaktır.'
      }`,
      `${
        pProf.retroNote && planet.isRetrograde ? `${pProf.retroNote} ` : ''
      }${
        majorP.length > 0
          ? `Haritanın geri kalanıyla kurduğu majör açılar (${formatAspectListBrief(majorP, planet.name)}) bu yerleşimin tek başına değil, haritadaki diğer psikolojik dinamiklerle birlikte çalıştığını gösterir.`
          : minorP.length > 0
          ? `Majör bir açı almasa da ${formatAspectListBrief(minorP, planet.name)} üzerinden ince ayar gerektiren bir etkileşim taşır.`
          : 'Majör açılardan bağımsız ("feral/unaspected") konumu, bu gezegenin haritada oldukça saf ve kendine özgü bir sesle çalıştığını gösterir.'
      }`
    ];

    return {
      ...planet,
      mainMeaning: pProf.title,
      decanNote,
      relevantAspects: pAspects,
      paragraphs
    };
  });

  // --------------------------------------------------------------------------
  // 11. HOUSE-BY-HOUSE ANALYSIS – ON İKİ EV ANALİZİ
  // --------------------------------------------------------------------------
  const twelveHouses = (chart.houses || []).map((house) => {
    const hMeta = HOUSE_PROFILES[house.num];
    const signMeta = ZODIAC_SIGNS.find((s) => s.name === house.rulerSign) || ZODIAC_SIGNS[0];
    const rulerPlanet = chart.planets?.find(
      (p) => p.name === signMeta.ruler || signMeta.ruler.includes(p.name)
    );
    const planetsInside = getPlanetsInHouse(chart, house.num);
    const rulerAspects = rulerPlanet ? getAspectsForPlanet(chart, rulerPlanet.name, 'major') : [];
    const cuspSignProfile = getSignProfile(house.rulerSign);

    const paragraphs = [];
    if (unk) {
      paragraphs.push(
        `Doğum saatin bilinmediği için ${house.num}. Ev (${hMeta.domain}) 12:00 referansına göre yaklaşık olarak ${house.rulerSign} burcunda gösterilmektedir. Bu nedenle evin kesin yorumunu yapmak yerine, ${hMeta.keywords.join(', ').toLowerCase()} temalarını haritandaki ilgili yönetici gezegen (${signMeta.ruler}) ve doğal burç göstergeleri üzerinden okumak daha doğrudur.`
      );
    } else {
      paragraphs.push(
        `${house.num}. Evin (${hMeta.domain}) başlangıç çizgisi ${house.rulerSign} burcunun ${house.cuspDegree}° noktasındadır. ${hMeta.summary} Bu evin atmosferini belirleyen ${house.rulerSign} burcu, bu yaşam alanında ${cuspSignProfile.essence} yaklaşımını benimsemene işaret eder.`
      );

      if (planetsInside.length > 0) {
        paragraphs.push(
          `Bu evde yer alan gökcisimleri (${planetsInside
            .map((p) => `${p.name} ${p.sign} ${p.formattedDegree}`)
            .join(', ')}) yaşam enerjini ve dikkatini doğrudan bu evin konularına çeker. Evdeki gezegenlerin doğası bu alanda yoğun deneyimler, aktif gelişim ve belirgin farkındalık üretir.`
        );
      } else {
        paragraphs.push(
          `${hMeta.emptyNote} Ev içinde gezegen bulunmaması, bu yaşam alanının sorunlu veya önemsiz olduğu anlamına gelmez; aksine buradaki enerji daha sakin bir akışla doğrudan evin yöneticisi üzerinden yönetilir.`
        );
      }

      if (rulerPlanet) {
        paragraphs.push(
          `${house.num}. Evin yöneticisi olan ${rulerPlanet.name}, haritanda ${formatPlanetRef(rulerPlanet, unk)} konumundadır${
            rulerAspects.length > 0
              ? ` ve ${formatAspectListBrief(rulerAspects, rulerPlanet.name)} açılarını kurar`
              : ''
          }. Bu bağlantı, ${house.num}. ev konularının somut sonuçlarının ${
            rulerPlanet.house ? `${rulerPlanet.house}. Ev (${HOUSE_PROFILES[rulerPlanet.house]?.keywords[0]})` : rulerPlanet.sign
          } alanı üzerinden şekillendiğini gösterir.`
        );
      }
    }

    return {
      num: house.num,
      title: house.title,
      domain: hMeta.domain,
      keywords: hMeta.keywords,
      cuspSign: house.rulerSign,
      cuspSymbol: house.symbol,
      cuspDegree: house.cuspDegree,
      rulerName: signMeta.ruler,
      rulerPlacement: rulerPlanet ? formatPlanetRef(rulerPlanet, unk) : '—',
      planetsInside,
      rulerAspects,
      isEmpty: planetsInside.length === 0,
      paragraphs
    };
  });

  // --------------------------------------------------------------------------
  // 12. PLANETARY ASPECT ANALYSIS – GEZEGEN AÇILARI
  // --------------------------------------------------------------------------
  const detailedMajorAspects = majorAspects.map(analyzeAspectDetails);
  const detailedMinorAspects = minorAspects.map(analyzeAspectDetails);

  // --------------------------------------------------------------------------
  // 13. ASTROLOGICAL TIMING AND LIFE CYCLES – ZAMANLAMA VE DÖNGÜLER
  // --------------------------------------------------------------------------
  const lifeCyclesData = buildAstrologicalLifeCycles(chart);

  // --------------------------------------------------------------------------
  // 14. COMBINED CHART INTERPRETATION – BÜTÜNSEL HARİTA SENTEZİ
  // --------------------------------------------------------------------------
  const configPatterns = [];
  if (signStelliums.length > 0) {
    configPatterns.push(
      `Burç Stelyumu: ${signStelliums.map(([s, c]) => `${s} (${c} gökcismi)`).join(', ')} yoğunlaşması`
    );
  }
  if (!unk && houseStelliums.length > 0) {
    configPatterns.push(
      `Ev Stelyumu: ${houseStelliums.map(([h, c]) => `${h}. Ev (${c} gökcismi)`).join(', ')} odaklanması`
    );
  }
  if (retroPlanets.length >= 3) {
    configPatterns.push(`İçsel Odak Kümesi: ${retroPlanets.length} retro gezegen ile derin öz-sorgulama`);
  }
  if (hardAspects.length > softAspects.length) {
    configPatterns.push(`Dinamik Büyüme Ağırlığı (${hardAspects.length} kare/karşıt açı)`);
  } else {
    configPatterns.push(`Akıcı Sentez Ağırlığı (${softAspects.length} üçgen/sekstil açı)`);
  }

  const section14Synthesis = {
    id: 'synthesis',
    number: '14',
    title: 'Bütünsel Harita Sentezi',
    subtitle: 'Complete Chart Synthesis',
    summary: `Haritanın tüm katmanlarını — kişilik, kariyer, ilişkiler, finans, kökler ve ruhsal gelişim — tek bir tutarlı yaşam anlatısında birleştiren bütünsel değerlendirme.`,
    patterns: configPatterns,
    paragraphs: [
      `Haritana bir bütün olarak uzaktan baktığımızda en baskın imza; ${domEl[0]} elementinin (${domEl[1]} yerleşim) ve ${domMod[0]} niteliğin (${domMod[1]} yerleşim) yönlendirdiği, Güneş ${sun?.sign} ile Ay ${moon?.sign} arasında kurulan kimlik–duygu dengesidir. ${
        tightestAspect
          ? `Haritandaki en keskin orb'a sahip açı olan ${tightestAspect.p1} ${tightestAspect.symbol} ${tightestAspect.p2} (${tightestAspect.type.split(' ')[0]}, orb ${tightestAspect.orb}°), kişiliğin, kararların ve ilişkilerin üzerinde adeta merkezi bir tema olarak sürekli yankılanır.`
          : ''
      }`,
      `${
        signStelliums.length > 0 || (!unk && houseStelliums.length > 0)
          ? `Haritanda ${[
              ...signStelliums.map(([s, c]) => `${s} burcunda ${c} gökcismi`),
              ...(!unk ? houseStelliums.map(([h, c]) => `${h}. evde ${c} gökcismi`) : [])
            ].join(' ve ')} toplanması güçlü bir enerji yoğunlaşması (stelyum) yaratır. Yaşam enerjinin büyük bölümü bu odak noktasında biriktiği için burada hem hızlı ustalık kazanır hem de aşırı yoğunlaşmaya karşı denge kurmayı öğrenirsin.`
          : `Gezegenlerinin Zodyak çemberine dengeli biçimde dağılmış olması, tek bir alana saplanmadan hayatın farklı sahnelerinde deneyim ve esneklik kazanabilmeni sağlar.`
      }`,
      `Haritandaki zıtlıklar ile tamamlayıcı özellikler bir arada anlam kazanır: ${
        sun?.element !== moon?.element
          ? `Güneş ${sun?.sign} (${sun?.element}) ile Ay ${moon?.sign} (${moon?.element}) arasındaki farklılık ilk bakışta içsel bir çekişme gibi görünse de, dış dünyadaki eylemlerini içsel sezginle dengelemeni sağlar.`
          : `Güneş ve Ay'ın aynı ${sun?.element} frekansındaki uyumu güçlü bir odak sunarken, haritandaki ${hardAspects.length > 0 ? `${hardAspects[0].p1}–${hardAspects[0].p2} gerilimi` : 'Satürn disiplini'} seni aşırı tek yönlülükten koruyan gerçekçi bir denge unsurudur.`
      } Kariyerde ${unk ? `Satürn ${saturn?.sign}` : `MC ${mc?.sign} ve Satürn ${saturn?.sign}`} üzerinden kurduğun uzun vadeli sorumluluk bilinci; ilişkilerde Venüs ${venus?.sign} ve Ay ${moon?.sign} hassasiyetiyle beslendiğinde hem üreten hem de kalpten bağ kurabilen olgun bir yaşam dengesine dönüşür.`,
      `SEBA DARK Perspektifi: "Stay in the Darkness Long Enough, and You'll Begin to See." Doğum haritan ne sabit bir yazgı ne de sınırlayıcı bir etikettir; kendini daha dürüstçe tanıyıp gölge yönlerini güce çevirmen için hazırlanmış canlı bir farkındalık haritasıdır. Kendi zamanında parladığında, haritandaki her görünür zıtlık benzersiz hikâyenin en güçlü parçasına dönüşür.`
    ]
  };

  return {
    meta: chart.meta,
    sections: {
      overview: section1Overview,
      personality: section2Personality,
      career: section3Career,
      love: section4Love,
      money: section5Money,
      family: section6Family,
      talents: section7Talents,
      challenges: section8Challenges,
      purpose: section9Purpose,
      planets: {
        id: 'planets',
        number: '10',
        title: 'Gezegen Yerleşimleri Analizi',
        subtitle: 'Planetary Placement Interpretations',
        summary: `Haritandaki ${planetaryPlacements.length} gökcisminin burç, kesin derece, ev, retro durumu ve açı etkileşimleriyle ayrıntılı çözümlemesi.`,
        items: planetaryPlacements
      },
      houses: {
        id: 'houses',
        number: '11',
        title: 'On İki Astroloji Evi',
        subtitle: 'House-by-House Analysis',
        summary: `Boş evler dahil tüm 12 evin başlangıç burcu, yönetici gezegeni, yöneticinin ev/burç konumu ve açılarına göre eksiksiz yorumu.`,
        items: twelveHouses
      },
      aspects: {
        id: 'aspects',
        number: '12',
        title: 'Gezegen Açıları ve Geometri',
        subtitle: 'Planetary Aspect Analysis',
        summary: `${detailedMajorAspects.length} majör Ptolemaik açı ve ${detailedMinorAspects.length} minör açının kesin orb, olumlu ifade ve gelişim eşikleri.`,
        major: detailedMajorAspects,
        minor: detailedMinorAspects
      },
      cycles: {
        id: 'cycles',
        number: '13',
        title: 'Kozmik Zamanlama ve Yaşam Döngüleri',
        subtitle: 'Astrological Timing and Life Cycles',
        summary: `Satürn, Jüpiter, Ay Düğümleri, Uranüs, Neptün, Plüton ve Kiron döngüleri ile bugünün (${lifeCyclesData.dateFormatted}) canlı transit etkileri.`,
        ...lifeCyclesData
      },
      synthesis: section14Synthesis
    }
  };
}
