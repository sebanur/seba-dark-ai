// SEBA DARK Complete Personal Astrology Consultant – Domain & NLU Engine
// Covers Personality, Talents, Education, Social/Networks, Life Purpose/Spirituality,
// Relocation, Stability, Relationship Patterns, Current Focus & Complete Natal Chart.
// Exclusively Astrology: ZERO numerology or non-astrological systems.

import { ZODIAC_SIGNS, HOUSES_META } from './astrologyEngine.js';

function findP(chart, id) {
  return chart?.planets?.find((p) => p.id === id) || null;
}

function formatP(p, unk) {
  if (!p) return '';
  const h = !unk && p.house ? `, ${p.house}. Ev` : '';
  const rx = p.isRetrograde && p.id !== 'northNode' ? ' (Rx)' : '';
  return `${p.name} ${p.sign} (${p.formattedDegree}${h}${rx})`;
}

function getAspectsFor(chart, planetName, cat = null) {
  return (chart?.aspects || []).filter(
    (a) => (a.p1 === planetName || a.p2 === planetName) && (!cat || a.category === cat)
  );
}

function formatRuler(astroCtx, houseNum) {
  const r = astroCtx?.houseRulers?.[houseNum];
  if (!r) return `${houseNum}. Ev`;
  if (astroCtx.birthTimeUnknown) {
    return `${houseNum}. Ev (doğum saati bilinmediği için ev çizgisi kesin değildir)`;
  }
  const inside = r.planetsInHouse?.length
    ? ` — Evdeki gezegenler: ${r.planetsInHouse.map((p) => `${p.name} (${p.sign})`).join(', ')}`
    : ' — Evde gezegen yok (yönetici üzerinden çalışır)';
  const ruler = r.rulerPlanet
    ? `Yöneticisi ${r.rulerName}: ${r.rulerPlanet.sign} ${r.rulerPlanet.formattedDegree} (${r.rulerPlanet.house}. Ev)`
    : `Yöneticisi ${r.rulerName}`;
  return `${houseNum}. Ev (${r.cuspSign} ${r.cuspDegree}°): ${ruler}${inside}`;
}

function selectTimingCards(astroCtx, chart, { targetIds = [], houseNums = [], transitIds = ['jupiter', 'saturn', 'uranus', 'pluto', 'northNode', 'mars'], maxDays = 730, limit = 4 } = {}) {
  const unk = astroCtx.birthTimeUnknown;
  const targetSet = new Set(targetIds);
  const transitSet = new Set(transitIds);

  houseNums.forEach((h) => {
    const r = astroCtx.houseRulers?.[h];
    if (r?.rulerPlanet?.id) targetSet.add(r.rulerPlanet.id);
    if (r?.planetsInHouse) r.planetsInHouse.forEach((p) => targetSet.add(p.id));
  });

  const scored = (astroCtx.allFutureWindows || [])
    .filter((w) => w.peakDays >= 0 && w.peakDays <= maxDays)
    .filter((w) => transitSet.has(w.transitId) && (targetSet.has(w.targetId) || (!unk && houseNums.includes(w.transitActivatedHouse))))
    .map((w) => {
      let score = ['jupiter', 'saturn', 'uranus', 'pluto', 'northNode'].includes(w.transitId) ? 34 : 18;
      if (targetSet.has(w.targetId)) score += 22;
      if (!unk && houseNums.includes(w.transitActivatedHouse)) score += 18;
      if (w.harmony === 'harmonious' || w.harmony === 'focus') score += 10;
      score += Math.max(0, 10 - w.minOrb * 4);
      return { ...w, score };
    })
    .sort((a, b) => b.score - a.score);

  const seen = new Set();
  const picked = [];
  for (const w of scored) {
    const k = `${w.transitId}__${w.exactDateStr}`;
    if (seen.has(k)) continue;
    seen.add(k);
    picked.push(w);
    if (picked.length >= limit) break;
  }

  return picked
    .sort((a, b) => a.exactDate.getTime() - b.exactDate.getTime())
    .map((w) => ({
      period: w.periodLabel,
      horizon: w.horizon,
      horizonLabel:
        w.horizon === '1-3m' ? '1–3 Ay' : w.horizon === '3-6m' ? '3–6 Ay' : w.horizon === '6-12m' ? '6–12 Ay' : w.horizon === '12-24m' ? '12–24 Ay' : '3–5 Yıl',
      lifeArea: 'Astrolojik Zamanlama',
      symbolismType: `${w.transitName} ${w.aspectName}`,
      mainInfluence: `${w.transitSymbol} Transit ${w.transitName} (${w.transitSign}${w.transitIsRetro ? ' Rx' : ''}) ${w.aspectSymbol} Natal ${w.targetName}`,
      exactDate: `${w.exactDateStr} (Orb ${w.minOrb.toFixed(1)}°)`,
      activatedNatal: w.targetHouse ? `Natal ${w.targetName} (${w.targetHouse}. Ev)` : `Natal ${w.targetName} (${w.targetSign})`,
      interpretation: `Transit ${w.transitName}'in natal ${w.targetName} ile kurduğu ${w.aspectName} (${w.aspectNature}) açısı bu dönemde ilgili yaşam alanını belirgin biçimde harekete geçirir.`
    }));
}

export function buildDomainConsultation({ topic, subIntent, wantsTiming, query, chart, astroCtx, birthTimeWarning }) {
  const unk = astroCtx.birthTimeUnknown;
  const sun = chart.bigThree.sun;
  const moon = chart.bigThree.moon;
  const asc = chart.bigThree.ascendant;
  const dsc = chart.angles?.descendant;
  const mc = chart.angles?.midheaven;
  const ic = chart.angles?.imumCoeli;
  const mercury = findP(chart, 'mercury');
  const venus = findP(chart, 'venus');
  const mars = findP(chart, 'mars');
  const jupiter = findP(chart, 'jupiter');
  const saturn = findP(chart, 'saturn');
  const uranus = findP(chart, 'uranus');
  const neptune = findP(chart, 'neptune');
  const pluto = findP(chart, 'pluto');
  const northNode = findP(chart, 'northNode');
  const southNode = chart.southNode;
  const chiron = findP(chart, 'chiron');
  const prog = astroCtx.progressions;
  const sr = astroCtx.activeSolarReturn;

  const elements = chart.elements || {};
  const modalities = chart.modalities || {};
  const domEl = Object.entries(elements).sort((a, b) => b[1] - a[1])[0] || ['Ateş', 0];
  const lowEl = Object.entries(elements).sort((a, b) => a[1] - b[1])[0] || ['Toprak', 0];
  const domMod = Object.entries(modalities).sort((a, b) => b[1] - a[1])[0] || ['Öncü', 0];
  const majorAspects = (chart.aspects || []).filter((a) => a.category === 'major');
  const hardAspects = majorAspects.filter((a) => a.type.includes('Kare') || a.type.includes('Karşıt'));
  const softAspects = majorAspects.filter((a) => a.type.includes('Üçgen') || a.type.includes('Sekstil'));

  // --------------------------------------------------------------------------
  // A. PERSONALITY, SELF-DISCOVERY & UNUSED TALENTS
  // --------------------------------------------------------------------------
  if (topic === 'personality' || topic === 'talents') {
    const r1 = astroCtx.houseRulers?.[1];
    const sunAspects = getAspectsFor(chart, sun.name, 'major');
    const moonAspects = getAspectsFor(chart, moon.name, 'major');
    const isTalentFocus = topic === 'talents';

    const timingCards = wantsTiming
      ? selectTimingCards(astroCtx, chart, { targetIds: ['sun', 'moon', 'asc', 'mercury', 'jupiter'], houseNums: [1, 5], maxDays: 365, limit: 4 })
      : [];

    return {
      topic,
      responseFormat: 'consultant_7part',
      structured: {
        directAnswer: isTalentFocus
          ? `Haritandaki doğal yetenekler ve henüz tam kullanılmamış olabilecek potansiyeller özellikle ${domEl[0]} elementindeki (${domEl[1]} yerleşim) yoğunluğun, ${
              softAspects.length > 0 ? `${softAspects[0].p1} ${softAspects[0].symbol} ${softAspects[0].p2} gibi akıcı açıların` : 'kavuşum odaklarının'
            } ve ${formatP(jupiter, unk)} ile ${formatP(mercury, unk)} yerleşimlerinin birleşiminden doğar.`
          : `Senin temel kişilik mimarin Güneş'in ${sun.sign} (${sun.element}) kimliği ile Ay'ın ${moon.sign} (${moon.element}) duygusal doğası${
              unk ? '' : ` ve Yükselen ${asc.sign} dış aurası`
            } arasındaki özgün dengeden oluşur. Dışarıdan ${
              unk ? `${sun.sign} ve ${venus?.sign} çizgisinde` : `Yükselen ${asc.sign} duruşuyla`
            } algılanırken, iç dünyanda ${moon.sign} hassasiyeti ve Merkür ${mercury?.sign} zihniyle hareket edersin.`,
        relevantPlacements: [
          formatP(sun, unk),
          formatP(moon, unk),
          unk ? 'Yükselen (ASC): Doğum saati bilinmediği için kesin değildir' : `Yükselen (ASC): ${asc.sign} (${asc.formattedDegree}) — ${formatRuler(astroCtx, 1)}`,
          `${formatP(mercury, unk)} • ${formatP(venus, unk)} • ${formatP(mars, unk)}`,
          `Element Dengesi: ${Object.entries(elements).map(([k, v]) => `${k} ${v}`).join(' • ')} | Baskın Nitelik: ${domMod[0]} (${domMod[1]})`,
          `${formatP(saturn, unk)} • ${formatP(jupiter, unk)} • ${formatP(chiron, unk)} • Kuzey Ay Düğümü ${northNode?.sign}`
        ],
        detailedInterpretation: [
          `Güneş'in ${sun.sign} burcunda${sun.house && !unk ? ` (${sun.house}. evde)` : ''} olması temel yaşam enerjini ve benlik arayışını ${sun.element} elementinin nitelikleriyle şekillendirir. Buna karşılık Ay'ın ${moon.sign} burcundaki konumu, duygusal olarak güvende hissetmek ve içsel dinginliğini korumak için ${moon.element} doğasına ihtiyaç duyduğunu gösterir. ${
            sun.element !== moon.element
              ? `Güneş (${sun.element}) ile Ay'ın (${moon.element}) farklı elementlerde yer alması, zaman zaman "mantığımın ve hedeflerimin çektiği yön ile kalbimin aradığı huzur" arasında içsel bir diyalog yaşamana neden olabilir.`
              : `Güneş ve Ay'ın aynı ${sun.element} elementinde olması kimliğin ile duyguların arasında doğal bir tutarlılık sağlar.`
          }`,
          `Düşünce ve iletişim kanalın Merkür ${mercury?.sign} ile çalışırken, değer algın Venüs ${venus?.sign} ve harekete geçme tarzın Mars ${mars?.sign} üzerinden ifade bulur. ${
            isTalentFocus
              ? `Özellikle ${softAspects.slice(0, 2).map((a) => `${a.p1}–${a.p2} ${a.type.split(' ')[0]} (orb ${a.orb}°)`).join(' ve ') || 'haritandaki kavuşumlar'}, senin için çok doğal aktığı için bazen değerini küçümsediğin ancak bilinçli kullandığında seni hızla öne çıkaran yetenek köprüleridir.`
              : `İlerletilmiş Ay'ının şu an ${prog?.progressedMoon?.sign} burcunda ilerlemesi de güncel dönemde duygusal odak noktanı bu temalara yönlendirir.`
          }`
        ],
        interactions: [
          sunAspects.length > 0
            ? `Güneş etkileşimleri: ${sunAspects.slice(0, 3).map((a) => `${a.p1 === sun.name ? a.p2 : a.p1} ile ${a.type.split(' ')[0]} (orb ${a.orb}°)`).join(', ')}.`
            : 'Güneş majör açıdan bağımsız olarak saf burç ve ev enerjisiyle çalışır.',
          moonAspects.length > 0
            ? `Ay etkileşimleri: ${moonAspects.slice(0, 3).map((a) => `${a.p1 === moon.name ? a.p2 : a.p1} ile ${a.type.split(' ')[0]} (orb ${a.orb}°)`).join(', ')}.`
            : 'Ay duygusal tepkilerini içsel sezgileriyle doğrudan düzenler.',
          !unk && r1?.rulerPlanet
            ? `1. Ev yöneticin ${r1.rulerName}, ${r1.rulerPlanet.sign} burcunda ve ${r1.rulerPlanet.house}. evinde yer alarak kişisel enerjini doğrudan bu yaşam alanına yönlendirir.`
            : null
        ].filter(Boolean),
        timingWindows: timingCards,
        strengthsAndChallenges: {
          strengths: `${domEl[0]} elementindeki güçlü yoğunluk, ${domMod[0]} niteliğin kararlılığı ve ${
            softAspects.length > 0 ? `${softAspects.length} uyumlu açının sunduğu doğal beceri akışı` : 'odaklı gezegen yerleşimleri'
          }.`,
          challenges: `En az temsil edilen ${lowEl[0]} elementini (${lowEl[1]} yerleşim) dengelemek, ${
            hardAspects.length > 0 ? `${hardAspects[0].p1}–${hardAspects[0].p2} (${hardAspects[0].type.split(' ')[0]}) gerilimini yapıcı farkındalığa çevirmek` : 'aşırı konfor alanına çekilmemek'
          } ve Kiron (${chiron?.sign}) hassasiyetini öz-şefkatle kucaklamak.`
        },
        practicalReflection: `Kendi potansiyelini tam açığa çıkarmak için başkalarının kalıplarına uymak yerine ${sun.sign} yaratıcılığını ve ${moon.sign} duygusal bilgeliğini birlikte onurlandır; eksik olan ${lowEl[0]} elementini küçük günlük rutinlerle destekle.`,
        limitations: [birthTimeWarning, 'Astroloji klinik bir kişilik testi değil, sembolik bir öz-farkındalık aracıdır.']
      }
    };
  }

  // --------------------------------------------------------------------------
  // F. EDUCATION, KNOWLEDGE & HIGHER LEARNING
  // --------------------------------------------------------------------------
  if (topic === 'education') {
    const mercAspects = getAspectsFor(chart, mercury?.name, 'major');
    const jupAspects = getAspectsFor(chart, jupiter?.name, 'major');
    const timingCards = wantsTiming
      ? selectTimingCards(astroCtx, chart, { targetIds: ['mercury', 'jupiter', 'sun'], houseNums: [3, 9], maxDays: 730, limit: 5 })
      : [];

    return {
      topic,
      responseFormat: 'consultant_7part',
      structured: {
        directAnswer: `Öğrenme biçimin, akademik eğilimlerin ve yüksek bilgi arayışın Merkür (${mercury?.sign}), Jüpiter (${jupiter?.sign})${
          unk ? '' : `, 3. Ev (${astroCtx.houseRulers[3]?.cuspSign}) ve 9. Ev (${astroCtx.houseRulers[9]?.cuspSign})`
        } üzerinden okunur. Bilgiyi işlerken ${mercury?.element} elementi hızını belirlerken, Jüpiter ${jupiter?.sign} sana geniş vizyon ve uzmanlaşma alanı sunar.`,
        relevantPlacements: [
          formatP(mercury, unk),
          formatP(jupiter, unk),
          formatRuler(astroCtx, 3),
          formatRuler(astroCtx, 9),
          `Güneş: ${sun.sign} • İlerletilmiş Merkür: ${astroCtx.progressions?.progressedPlanets?.find((p) => p.id === 'mercury')?.sign || '—'}`
        ],
        detailedInterpretation: [
          `3. Ev ve Merkür ${mercury?.sign} günlük öğrenme, yazma, analiz ve bilgi aktarma biçimini gösterir. ${
            ['İkizler', 'Başak', 'Kova', 'Akrep'].includes(mercury?.sign)
              ? 'Analitik, sorgulayıcı ve detayları hızla birbirine bağlayan bir zihin yapısına sahipsin; araştırma, teknik konular ve çok katmanlı analizler seni besler.'
              : 'Kavramları bütüncül anlam, deneyim veya sezgisel bağlam üzerinden öğrenmeye yatkınsın; ilgini çeken bir konu anlam taşıdığında hızla derinleşebilirsin.'
          }`,
          `Yükseköğrenim, akademi, felsefe, hukuk ve yurtdışı eğitim/uzmanlaşma alanını temsil eden ${
            unk ? `Jüpiter ${jupiter?.sign}` : `9. Ev (${astroCtx.houseRulers[9]?.cuspSign}, yönetici ${astroCtx.houseRulers[9]?.rulerName}) ve Jüpiter ${jupiter?.sign}`
          }, öğrenmenin senin için yalnızca diploma değil dünyayı anlama ve ufkunu genişletme aracı olduğunu vurgular.`
        ],
        interactions: [
          mercAspects.length > 0 ? `Merkür açıları: ${mercAspects.slice(0, 3).map((a) => `${a.p1 === mercury.name ? a.p2 : a.p1} (${a.type.split(' ')[0]}, orb ${a.orb}°)`).join(', ')}.` : 'Merkür kendi burcunun saf zihinsel ritmiyle çalışır.',
          jupAspects.length > 0 ? `Jüpiter açıları: ${jupAspects.slice(0, 3).map((a) => `${a.p1 === jupiter.name ? a.p2 : a.p1} (${a.type.split(' ')[0]}, orb ${a.orb}°)`).join(', ')}.` : 'Jüpiter vizyonunu kendi burç/ev doğasında genişletir.'
        ],
        timingWindows: timingCards,
        strengthsAndChallenges: {
          strengths: `Merkür (${mercury?.sign}) ile Jüpiter (${jupiter?.sign}) arasındaki öğrenme/öğretme potansiyeli ve merak gücü.`,
          challenges: mercury?.isRetrograde ? 'Merkür retrosu nedeniyle bilgileri aceleyle değil kendi içsel hızında sindirip yapılandırmaya özen göstermek.' : 'Dağınık ilgi alanları arasında öncelik sırası belirlemek.'
        },
        practicalReflection: 'Kendi öğrenme ritmine uygun alanlarda derinleştiğinde hem araştırma hem de öğrendiğini başkalarına aktarma/öğretme kapasiten hızla parlar.',
        limitations: [birthTimeWarning]
      }
    };
  }

  // --------------------------------------------------------------------------
  // G. FRIENDSHIPS, SOCIAL LIFE & NETWORKS
  // --------------------------------------------------------------------------
  if (topic === 'social') {
    const timingCards = wantsTiming
      ? selectTimingCards(astroCtx, chart, { targetIds: ['venus', 'jupiter', 'mercury', 'uranus'], houseNums: [11, 3], maxDays: 365, limit: 4 })
      : [];

    return {
      topic,
      responseFormat: 'consultant_7part',
      structured: {
        directAnswer: `Arkadaşlıkların, sosyal çevren ve uzun vadeli topluluk ağların ${
          unk ? `Venüs (${venus?.sign}), Merkür (${mercury?.sign}) ve Jüpiter (${jupiter?.sign})` : `11. Ev (${astroCtx.houseRulers[11]?.cuspSign}, yönetici ${astroCtx.houseRulers[11]?.rulerName}) ve 3. Ev`
        } üzerinden şekillenir. Sosyal bağlarda yüzeysel kalabalıklardan ziyade ${venus?.element} ve ${moon.element} uyumunu hissedebileceğin nitelikli dostluklar seni besler.`,
        relevantPlacements: [
          formatRuler(astroCtx, 11),
          formatRuler(astroCtx, 3),
          `${formatP(venus, unk)} • ${formatP(mercury, unk)} • ${formatP(jupiter, unk)}`,
          formatP(uranus, unk)
        ],
        detailedInterpretation: [
          `11. Ev yalnızca arkadaşları değil, aynı ideali paylaştığın toplulukları, profesyonel ağları (networking) ve gelecek hayallerini temsil eder. ${
            !unk && astroCtx.houseRulers[11]?.rulerPlanet
              ? `11. Ev yöneticin ${astroCtx.houseRulers[11].rulerName}'in ${astroCtx.houseRulers[11].rulerPlanet.house}. evinde yer alması, hayatındaki destekleyici dostlukların ve sosyal fırsatların sık sık bu ev temalarıyla bağlantılı gelişebileceğini gösterir.`
              : ''
          }`,
          `Merkür (${mercury?.sign}) sosyal çevrende konuşma ve bağ kurma tarzını, Jüpiter (${jupiter?.sign}) ise sana kapı açan destekleyici çevrelerin doğasını belirler.`
        ],
        interactions: [
          `Venüs–Merkür–Jüpiter üçlüsünün haritandaki element dengesi, gruplar içinde nasıl bir rol (fikir üreten, birleştirici veya gözlemci) üstlendiğini ortaya koyar.`
        ],
        timingWindows: timingCards,
        strengthsAndChallenges: {
          strengths: 'Anlamlı ortak idealler etrafında güvenilir sosyal bağlar ve destekleyici ağlar kurma kapasitesi.',
          challenges: 'Enerjini tüketen tek taraflı ortamlara sınır koymak ve bireysel alanını korumak.'
        },
        practicalReflection: 'Gerçek fikirlerini ve vizyonunu paylaşabildiğin topluluklara katılmak hem kişisel hem de mesleki fırsatlarını doğal biçimde büyütür.',
        limitations: [birthTimeWarning]
      }
    };
  }

  // --------------------------------------------------------------------------
  // H. LIFE PURPOSE, SPIRITUALITY & TRANSFORMATION
  // --------------------------------------------------------------------------
  if (topic === 'purpose') {
    const timingCards = wantsTiming
      ? selectTimingCards(astroCtx, chart, { targetIds: ['northNode', 'saturn', 'jupiter', 'sun', 'moon'], houseNums: [9, 12, 8], maxDays: 1825, limit: 5 })
      : [];

    return {
      topic,
      responseFormat: 'consultant_7part',
      structured: {
        directAnswer: `Yaşam yönelimin ve içsel dönüşüm eksenin haritanda Güney Ay Düğümü (${southNode?.sign}) konfor alanından Kuzey Ay Düğümü (${northNode?.sign}) gelişim doğrultusuna doğru uzanır. Satürn (${saturn?.sign}) sana kalıcı sorumluluk ve ustalık dersleri verirken, Plüton (${pluto?.sign}) ve Kiron (${chiron?.sign}) derin dönüşüm ve şifa kapılarını işaret eder.`,
        relevantPlacements: [
          `Kuzey Ay Düğümü: ${northNode?.sign} (${northNode?.formattedDegree}${northNode?.house ? `, ${northNode.house}. Ev` : ''}) ↔ Güney Ay Düğümü: ${southNode?.sign}`,
          formatRuler(astroCtx, 9),
          formatRuler(astroCtx, 12),
          `${formatP(saturn, unk)} • ${formatP(jupiter, unk)} • ${formatP(pluto, unk)} • ${formatP(chiron, unk)}`
        ],
        detailedInterpretation: [
          `Güney Ay Düğümün ${southNode?.sign} burcunda doğuştan aşina olduğun eski alışkanlıkları temsil ederken, Kuzey Ay Düğümün ${northNode?.sign} hayat boyunca bilinçli adım atarak büyüdüğün yeni ufku simgeler. Bu bir "geçmiş yaşam anısı" değil; psikolojik ve sembolik bir denge pusulasıdır.`,
          `9. Evin ve Jüpiter (${jupiter?.sign}) hayata anlam veren inanç ve felsefeni beslerken, 12. Ev ve Neptün (${neptune?.sign}) içe çekilme, sezgi ve ruhsal yenilenme alanını gösterir. Satürn (${saturn?.sign}) ise yüksek idealleri somut yaşam sorumluluğuna dönüştürmeni sağlar.`
        ],
        interactions: [
          `Güneş (${sun.sign}) kimliğin ile Kuzey Ay Düğümü (${northNode?.sign}) arasındaki uyum veya açısal bağ, kendi zamanında parlarken hangi yönde özgürleştiğini netleştirir.`
        ],
        timingWindows: timingCards,
        strengthsAndChallenges: {
          strengths: 'Krizlerden güçlenerek dönüşme (Plüton), sezgisel derinlik ve uzun vadeli bilgelik inşa etme potansiyeli.',
          challenges: 'Zorlandığında Güney Ay Düğümü konforuna geri çekilme veya Kiron hassasiyeti nedeniyle adım atmaktan çekinme.'
        },
        practicalReflection: 'Anlam arayışını günlük somut adımlarla birleştirdiğinde ruhsal gelişimin soyut bir fikir olmaktan çıkıp hayatına gerçek huzur olarak yansır.',
        limitations: [birthTimeWarning, 'Ay Düğümleri ve 12. Ev yorumları semboliktir; doğrulanmış tarihsel veya geçmiş yaşam iddiası olarak sunulmaz.']
      }
    };
  }

  // --------------------------------------------------------------------------
  // RELOCATION / MOVING TO ANOTHER CITY OR COUNTRY
  // --------------------------------------------------------------------------
  if (topic === 'relocation') {
    const timingCards = selectTimingCards(astroCtx, chart, {
      targetIds: ['ic', 'moon', 'sun', astroCtx.houseRulers?.[4]?.rulerPlanet?.id, astroCtx.houseRulers?.[9]?.rulerPlanet?.id].filter(Boolean),
      houseNums: [4, 9, 3],
      transitIds: ['uranus', 'jupiter', 'saturn', 'mars', 'northNode'],
      maxDays: 1095,
      limit: 6
    });

    return {
      topic,
      responseFormat: 'consultant_7part',
      structured: {
        directAnswer: timingCards.length > 0
          ? `Başka bir şehre veya ülkeye taşınma ve yaşam alanı değişikliği temaları haritanda 4. Ev (IC), Ay ve 9. Ev üzerinden okunur. Önümüzdeki dönemde bu hatları tetikleyen ${timingCards.length} aktif transit penceresi (${timingCards[0].period} itibarıyla) hesaplandı.`
          : `Şu an 4. Ev (IC) ve 9. Ev yöneticilerine çok keskin bir taşınma transiti görünmese de kendi iradenle başlatacağın yer değişikliği adımları için pratik planlama yapılabilir.`,
        relevantPlacements: [
          formatRuler(astroCtx, 4),
          formatRuler(astroCtx, 9),
          `Dip Noktası (IC): ${unk ? 'Doğum saati bilinmediği için kesin değildir' : `${ic?.sign} (${ic?.formattedDegree})`}`,
          `${formatP(moon, unk)} • ${formatP(uranus, unk)} • ${formatP(jupiter, unk)}`
        ],
        detailedInterpretation: [
          `Astrolojide 4. Ev ve IC mevcut evini, köklerini ve yaşam alanını; 9. Ev ise uzak şehirleri, yurtdışını ve yeni kültürleri simgeler. Özellikle Uranüs veya Jüpiter'in 4. Ev / IC / Ay'a yaptığı açılar yer değişikliği veya ev düzeninde yenilenme arzusunu tetiklerken, Satürn temasları yeni bir yerde kalıcı düzen kurma sorumluluğunu vurgular.`
        ],
        interactions: [
          sr ? `Aktif Güneş Dönüşü (${sr.year}) haritasında 4. ve 9. ev vurguları yıllık taşınma/yer değişimi atmosferini destekleyen ek göstergelerdir.` : null
        ].filter(Boolean),
        timingWindows: timingCards,
        strengthsAndChallenges: {
          strengths: 'Yeni ortamlara uyum sağlama veya uzak hedefleri somut plana dönüştürme kapasitesi.',
          challenges: 'Duygusal güvenlik (Ay) ihtiyacını ihmal etmeden lojistik ve finansal hazırlığı tamamlamak.'
        },
        practicalReflection: 'Taşınma kararlarını yalnızca transit heyecanıyla değil, iş/eğitim ve bütçe koşullarıyla eşzamanlı planlamak en sağlıklı sonucu verir.',
        limitations: [birthTimeWarning, '4. Ev ve IC doğrudan doğum saatine duyarlıdır; kesin taşınma garantisi verilemez.']
      }
    };
  }

  // --------------------------------------------------------------------------
  // LIFE STABILITY ("When will my life become more stable?")
  // --------------------------------------------------------------------------
  if (topic === 'stability') {
    const timingCards = selectTimingCards(astroCtx, chart, {
      targetIds: ['saturn', 'sun', 'moon', 'ic', 'mc', astroCtx.houseRulers?.[4]?.rulerPlanet?.id, astroCtx.houseRulers?.[2]?.rulerPlanet?.id].filter(Boolean),
      houseNums: [4, 2, 10, 6],
      transitIds: ['saturn', 'jupiter'],
      maxDays: 1095,
      limit: 5
    });

    return {
      topic,
      responseFormat: 'consultant_7part',
      structured: {
        directAnswer: `Hayatında istikrar, düzen ve sağlam zemin hissi astrolojide Satürn, 4. Ev (içsel temel), 2. Ev (maddi düzen) ve 10. Ev (kariyer yapısı) üzerinden okunur. Önümüzdeki süreçte Satürn ve Jüpiter'in uyumlu ve yapılandırıcı temasları (${
          timingCards[0]?.period || 'aktif döngüler'
        }) kademeli bir denge kurmanı destekliyor.`,
        relevantPlacements: [
          formatP(saturn, unk),
          formatRuler(astroCtx, 4),
          formatRuler(astroCtx, 2),
          formatRuler(astroCtx, 10)
        ],
        detailedInterpretation: [
          `Satürn'ün ${saturn?.sign} burcundaki yerleşimi istikrarı hızlı mucizelerle değil, adım adım kurulan sınırlar ve tutarlı alışkanlıklarla inşa ettiğini gösterir. Belirsizlik dönemleri genellikle Uranüs/Neptün gibi değişken geçişlerin ardından yeni bir düzen kurulmadan önce yaşanır.`
        ],
        interactions: [
          `Ay (${moon.sign}) duygusal güvenlik ihtiyacın ile Satürn (${saturn?.sign}) gerçekçiliği işbirliği yaptığında içsel ve dışsal istikrar aynı anda güçlenir.`
        ],
        timingWindows: timingCards,
        strengthsAndChallenges: {
          strengths: 'Sabırlı yapı kurma, sorumluluk alma ve uzun vadeli dayanıklılık.',
          challenges: 'Her şeyi tek seferde kontrol etmeye çalışıp yıpranmaktan kaçınmak.'
        },
        practicalReflection: 'İstikrarı beklenen bir tarih olarak değil, küçük ama sürdürülebilir günlük kararlarla bugün inşa edilen bir yapı olarak ele al.',
        limitations: [birthTimeWarning]
      }
    };
  }

  // --------------------------------------------------------------------------
  // REPEATED RELATIONSHIP PATTERNS ("Why do I keep experiencing the same patterns?")
  // --------------------------------------------------------------------------
  if (topic === 'relationship_patterns') {
    const relHard = majorAspects.filter(
      (a) => (a.type.includes('Kare') || a.type.includes('Karşıt')) &&
             ['venus', 'moon', 'mars', 'saturn', 'pluto', 'neptune'].some((id) => a.p1Id === id || a.p2Id === id)
    );
    return {
      topic,
      responseFormat: 'consultant_7part',
      structured: {
        directAnswer: `İlişkilerde benzer döngülerin tekrar etmesi doğum haritanda genellikle Venüs (${venus?.sign}), Ay (${moon.sign})${
          unk ? '' : `, 7. Ev (${dsc?.sign}) ve yöneticisi ${astroCtx.houseRulers[7]?.rulerName}`
        } arasındaki zorlayıcı açılar ve Güney Ay Düğümü (${southNode?.sign}) alışkanlıklarıyla bağlantılıdır.`,
        relevantPlacements: [
          formatP(venus, unk),
          formatP(moon, unk),
          formatRuler(astroCtx, 7),
          `Güney Ay Düğümü: ${southNode?.sign} ↔ Kuzey Ay Düğümü: ${northNode?.sign}`,
          ...relHard.slice(0, 3).map((a) => `${a.p1} ${a.symbol} ${a.p2} (${a.type.split(' ')[0]}, orb ${a.orb}°)`)
        ],
        detailedInterpretation: [
          `Psikolojik astrolojide tekrar eden ilişki kalıpları "kader cezası" değil, bilinçdışının tanıdık olana yönelme eğilimidir. ${
            relHard.length > 0
              ? `Haritandaki ${relHard[0].p1}–${relHard[0].p2} (${relHard[0].type.split(' ')[0]}) açısı, ilişkide hem yakınlık ararken hem de savunma mekanizmalarının tetiklenebildiğini gösterir.`
              : `Ay (${moon.sign}) ve Venüs (${venus?.sign}) arasındaki ihtiyaç farkı, karşı taraftan beklediğin güven ile çekim duyduğun dinamikler arasında gerilim yaratabilir.`
          }`,
          `Bu kalıbı kırmanın anahtarı, tanıdık ama yorucu eski tepkiler yerine Kuzey Ay Düğümü (${northNode?.sign}) yönündeki yeni iletişim ve sınır becerilerini ilişkilerine dahil etmektir.`
        ],
        interactions: [
          `Venüs (${venus?.sign}) sevgi dilin ile Mars (${mars?.sign}) tepki tarzının Ay (${moon.sign}) güvenlik ihtiyacınla uyumlanması ilişki kaliteni doğrudan dönüştürür.`
        ],
        timingWindows: selectTimingCards(astroCtx, chart, { targetIds: ['venus', 'moon', 'dsc'], houseNums: [7, 5], maxDays: 365, limit: 3 }),
        strengthsAndChallenges: {
          strengths: 'Kalıpları fark ettiğinde yüksek duygusal zekâ ve dönüştürücü ilişki olgunluğu geliştirme gücü.',
          challenges: 'Aynı sonucu üreten tanıdık çekimlere veya sessiz fedakârlığa kapılmak.'
        },
        practicalReflection: 'Bir sonraki ilişkide veya mevcut bağında "karşı tarafı değiştirmeye çalışmak" yerine kendi sınır ve beklentilerini başlangıçta açıkça ortaya koy.',
        limitations: [birthTimeWarning]
      }
    };
  }

  // --------------------------------------------------------------------------
  // CURRENT FOCUS ("What should I focus on during this period?")
  // --------------------------------------------------------------------------
  if (topic === 'current_focus') {
    const activeSlow = (astroCtx.currentPlanets || []).filter((p) => ['saturn', 'jupiter', 'uranus', 'neptune', 'pluto'].includes(p.id));
    const nearWindows = selectTimingCards(astroCtx, chart, { maxDays: 120, limit: 4 });

    return {
      topic,
      responseFormat: 'consultant_7part',
      structured: {
        directAnswer: `Şu anki dönemde öncelik vermen gereken alanlar; İlerletilmiş Ay'ının ${prog?.progressedMoon?.sign}${
          prog?.progressedMoon?.natalHouse ? ` (${prog.progressedMoon.natalHouse}. Ev)` : ''
        } konumu, ${sr?.year} Güneş Dönüşü atmosferin${
          !unk && sr?.sunHouseInSR ? ` (${sr.sunHouseInSR}. Ev vurgusu)` : ''
        } ve Jüpiter ile Satürn'ün haritandaki güncel geçişleridir.`,
        relevantPlacements: [
          `İlerletilmiş Ay: ${prog?.progressedMoon?.sign || '—'}${prog?.progressedMoon?.natalHouse ? ` (Natal ${prog.progressedMoon.natalHouse}. Ev)` : ''}`,
          `Güneş Dönüşü (${sr?.year}): SR Güneş ${sr?.sunHouseInSR ? `${sr.sunHouseInSR}. Evde` : 'Merkezde'} • SR Jüpiter ${sr?.jupiter?.sign}`,
          ...activeSlow.slice(0, 3).map((p) => `Güncel ${p.name}: ${p.sign} ${p.formattedDegree}${p.activatedHouse ? ` (Natal ${p.activatedHouse}. Evde)` : ''}`)
        ],
        detailedInterpretation: [
          `Önümüzdeki birkaç ayda en yüksek verimi almak için dış dünyanın gürültüsüne değil, Jüpiter'in desteklediği büyüme alanına ve Satürn'ün senden disiplin istediği sorumluluklara odaklanman gerekir.`,
          `İlerletilmiş Ay'ın ${prog?.progressedMoon?.sign} burcundaki seyri duygusal enerjinin şu sıralar en çok hangi alanda tatmin aradığını gösterir.`
        ],
        interactions: nearWindows.map((w) => `${w.period}: ${w.mainInfluence}`),
        timingWindows: nearWindows,
        strengthsAndChallenges: {
          strengths: 'Güncel gökyüzüyle uyumlu alanlara odaklanarak enerjiyi verimli kullanma.',
          challenges: 'Aynı anda her cephede sonuç beklemek yerine öncelik sırası kurmak.'
        },
        practicalReflection: 'Bugün kontrol edebileceğin tek büyük ve net önceliği seçip önümüzdeki 90 gün boyunca ona sadık kal.',
        limitations: [birthTimeWarning]
      }
    };
  }

  // --------------------------------------------------------------------------
  // COMPLETE NATAL CHART INTERPRETATION ("Interpret my complete natal chart")
  // --------------------------------------------------------------------------
  const nearHighlights = selectTimingCards(astroCtx, chart, { maxDays: 365, limit: 4 });
  return {
    topic: 'complete_chart',
    responseFormat: 'consultant_7part',
    structured: {
      directAnswer: `Doğum haritan (${chart.meta.birthDate}, ${chart.meta.city}) bir bütün olarak Güneş ${sun.sign}, Ay ${moon.sign}${
        unk ? '' : `, Yükselen ${asc.sign} ve MC ${mc?.sign}`
      } ekseninde şekillenir. Haritanda ${domEl[0]} elementi (${domEl[1]} yerleşim) ve ${domMod[0]} niteliği (${domMod[1]} yerleşim) ana tonu belirlerken, ${majorAspects.length} majör açı kişiliğin, kariyerin ve ilişkilerin arasında sürekli dinamik bir ağ örer.`,
      relevantPlacements: [
        `Büyük Üçlü: ${formatP(sun, unk)} | ${formatP(moon, unk)} | ${unk ? 'Yükselen: Saat Bilinmiyor' : `ASC ${asc.sign} (${asc.formattedDegree})`}`,
        `Kişisel Gezegenler: ${formatP(mercury, unk)} • ${formatP(venus, unk)} • ${formatP(mars, unk)}`,
        `Sosyal & Yapısal: ${formatP(jupiter, unk)} • ${formatP(saturn, unk)}`,
        `Nesil & Ruhsal: ${formatP(uranus, unk)} • ${formatP(neptune, unk)} • ${formatP(pluto, unk)} • Kuzey Düğüm ${northNode?.sign} • Kiron ${chiron?.sign}`,
        !unk ? `Köşe Noktaları: DSC ${dsc?.sign} • MC ${mc?.sign} • IC ${ic?.sign} • Harita Yöneticisi: ${chart.chartRuler?.planet} (${chart.chartRuler?.sign})` : null
      ].filter(Boolean),
      detailedInterpretation: [
        `Kişilik ekseninde Güneş ${sun.sign} özgüven ve yönelimini belirlerken, Ay ${moon.sign} içsel duygusal ihtiyaçlarını yönetir. Merkür ${mercury?.sign} zihinsel tarzını, Venüs ${venus?.sign} sevgi/değer dünyanı ve Mars ${mars?.sign} eylem enerjini oluşturur.`,
        `Kariyer ve toplumsal duruşta ${unk ? `Satürn (${saturn?.sign}) ve Jüpiter (${jupiter?.sign})` : `MC (${mc?.sign}), 10. Ev ve 6. Ev (${astroCtx.houseRulers[6]?.cuspSign})`} uzun vadeli sorumluluk ile büyüme fırsatlarını birleştirir. İlişkilerde ise ${
          unk ? `Venüs ${venus?.sign} ve Ay ${moon.sign}` : `7. Ev (${dsc?.sign}) ve yöneticisi ${astroCtx.houseRulers[7]?.rulerName}`
        } ortaklık beklentilerini şekillendirir.`
      ],
      interactions: [
        majorAspects[0] ? `En keskin açı: ${majorAspects[0].p1} ${majorAspects[0].symbol} ${majorAspects[0].p2} (${majorAspects[0].type.split(' ')[0]}, orb ${majorAspects[0].orb}°).` : null,
        `İlerletilmiş Ay şu an ${prog?.progressedMoon?.sign} burcunda; ${sr?.year} Güneş Dönüşü ise yıllık ana atmosferi belirliyor.`
      ].filter(Boolean),
      timingWindows: nearHighlights,
      strengthsAndChallenges: {
        strengths: `${domEl[0]} element gücü, ${softAspects.length} uyumlu açı ve ${chart.chartRuler?.planet || sun.name} yöneticiliğindeki odak kapasitesi.`,
        challenges: `En az temsil edilen ${lowEl[0]} elementini dengelemek ve ${hardAspects.length} dinamik açının ürettiği içsel gerilimleri yapıcı olgunluğa dönüştürmek.`
      },
      practicalReflection: 'Bu genel haritanın ardından "Kariyerim ne zaman gelişir?", "Ne zaman iş bulabilirim?", "Gelecekteki eşim nasıl biri olabilir?" veya "Eğitim/sosyal hayatım nasıl?" gibi spesifik sorularla derinleşebilirsin.',
      limitations: [birthTimeWarning, 'Astroloji sembolik bir öz-keşif rehberidir; kesin olay tahmini sunmaz.']
    }
  };
}
