// SEBA DARK Advanced AI Astrologer Consultation Engine
// Pure Astrology: Exclusively uses the user's natal chart, house rulers,
// calculated planetary transits (1-60 months), Secondary Progressions, and Solar Returns.
// ZERO numerology or non-astrological systems.

import {
  buildSpouseProfile,
  buildMarriageMilestones,
  buildFiveHorizonLoveForecast,
  buildCompatibilityAndMarriedLife
} from './marriageSpouseEngine.js';
import { buildDomainConsultation } from './astrologerDomainEngine.js';

function normLower(str) {
  return (str || '').toLocaleLowerCase('tr-TR');
}

function getRulerTargetIds(astroCtx, houseNums) {
  const ids = new Set();
  houseNums.forEach((hNum) => {
    const r = astroCtx.houseRulers?.[hNum];
    if (r?.rulerPlanet?.id) ids.add(r.rulerPlanet.id);
    if (r?.planetsInHouse) {
      r.planetsInHouse.forEach((p) => ids.add(p.id));
    }
  });
  return ids;
}

function formatRulerSummary(astroCtx, houseNum) {
  const r = astroCtx.houseRulers?.[houseNum];
  if (!r) return `${houseNum}. Ev bilgisi`;
  if (astroCtx.birthTimeUnknown) {
    return `${houseNum}. Ev (doğum saati bilinmediği için burç çizgisi kesin değildir)`;
  }
  const insideTxt =
    r.planetsInHouse.length > 0
      ? ` — Evdeki gezegenler: ${r.planetsInHouse.map((p) => `${p.name} (${p.sign})`).join(', ')}`
      : ' — Evde gezegen yok (yönetici üzerinden çalışır)';
  const rulerTxt = r.rulerPlanet
    ? `Yöneticisi ${r.rulerName}: ${r.rulerPlanet.sign} ${r.rulerPlanet.formattedDegree} (${r.rulerPlanet.house}. Ev)`
    : `Yöneticisi ${r.rulerName}`;
  return `${houseNum}. Ev (${r.cuspSign} ${r.cuspDegree}°): ${rulerTxt}${insideTxt}`;
}

function detectQuestionTopic(query, context = {}) {
  const q = normLower(query);

  // Extract explicit year if user asks e.g. "2027", "2028", "2029"
  const yearMatch = q.match(/\b(202[6-9]|203[0-2])\b/);
  const targetYear = yearMatch ? parseInt(yearMatch[1], 10) : null;

  const wantsTiming =
    !!targetYear ||
    q.includes('ne zaman') ||
    q.includes('hangi yıl') ||
    q.includes('hangi ay') ||
    q.includes('dönem') ||
    q.includes('yakında') ||
    q.includes('gelecek');

  // Explicit combined 2-year career & relationship overview
  if (
    (q.includes('iki yıl') || q.includes('2 yıl')) &&
    (q.includes('kariyer') || q.includes('ilişki'))
  ) {
    return { topic: 'two_years_combined', subIntent: 'overview', targetYear, wantsTiming: true };
  }

  // Follow-up markers
  const isFollowUpWhy = q.includes('neden') || q.includes('gösteren ne') || q.includes('sebebi ne') || q.includes('neden bu dönemi');
  const isFollowUpEarlier = q.includes('bundan önce') || q.includes('daha erken') || q.includes('öncesinde');
  const isFollowUpWhichMonth = q.includes('hangi ay') || q.includes('en güçlü ay');
  const isFollowUpStartWork = q.includes('tam olarak ne zaman başla') || q.includes('işe başla') || q.includes('çalışmaya başla');
  const isFollowUpOffer = q.includes('teklif') || q.includes('mülakat') || q.includes('başvuru');
  const isCompare = q.includes('karşılaştır') || q.includes('iki güçlü') || q.includes('iki yılı');
  const isGenericFollowUp =
    q.includes('daha fazla') ||
    q.includes('detay') ||
    q.includes('açar mısın') ||
    q.includes('bu dönem hakkında') ||
    q.includes('böyle düşünüyorsun');

  // 1. Employment / Short-Term Job Finding (HIGH PRIORITY)
  if (
    q.includes('iş bul') ||
    q.includes('işe başla') ||
    q.includes('çalışmaya başla') ||
    q.includes('iş teklif') ||
    q.includes('istediğim iş') ||
    q.includes('iş değiştir') ||
    q.includes('iş değişik') ||
    q.includes('kalıcı iş') ||
    q.includes('mülakat') ||
    q.includes('başvuru')
  ) {
    return {
      topic: 'employment',
      targetYear,
      wantsTiming: true,
      subIntent: isFollowUpStartWork
        ? 'start_work'
        : isFollowUpOffer
        ? 'job_offer'
        : q.includes('değiş')
        ? 'job_change'
        : isFollowUpEarlier
        ? 'earlier'
        : isFollowUpWhichMonth
        ? 'strongest_month'
        : isFollowUpWhy
        ? 'why'
        : 'general'
    };
  }

  // 2. Children & Family Timing
  if (
    q.includes('çocuk') ||
    q.includes('bebek') ||
    q.includes('anne') ||
    q.includes('baba') ||
    q.includes('ebeveyn')
  ) {
    return { topic: 'children', subIntent: isFollowUpWhy ? 'why' : 'general', targetYear, wantsTiming: true };
  }

  // 3. Relocation / Moving
  if (q.includes('taşın') || q.includes('başka şehir') || q.includes('başka ülke') || q.includes('yurtdışına yerleş')) {
    return { topic: 'relocation', subIntent: 'general', targetYear, wantsTiming: true };
  }

  // 4. Relationship Patterns ("Why do I keep experiencing the same patterns?" / "Why do I struggle in relationships?")
  if (
    (q.includes('aynı kalıp') || q.includes('hep aynı') || q.includes('zorlanıyorum')) &&
    (q.includes('ilişki') || q.includes('aşk'))
  ) {
    return { topic: 'relationship_patterns', subIntent: 'general', targetYear, wantsTiming };
  }

  // 5. Future Spouse Appearance / Personality / Career / How We Meet / 7th House
  if (q.includes('görünüş') || q.includes('nasıl görünecek') || q.includes('tipi') || q.includes('fiziksel') || q.includes('gözleri') || q.includes('boyu') || q.includes('tarif et')) {
    return { topic: 'spouse_appearance', subIntent: 'appearance', targetYear, wantsTiming };
  }
  if (q.includes('kişiliğ') && (q.includes('eş') || q.includes('partner'))) {
    return { topic: 'spouse_personality', subIntent: 'personality', targetYear, wantsTiming };
  }
  if (q.includes('huyu') || q.includes('nasıl biri') || q.includes('karakteri nasıl')) {
    return { topic: 'spouse_personality', subIntent: 'personality', targetYear, wantsTiming };
  }
  if (
    q.includes('mesleğ') ||
    q.includes('ne iş yap') ||
    q.includes('yaşça') ||
    q.includes('büyük mü') ||
    q.includes('küçük mü') ||
    q.includes('aile geçmişi') ||
    q.includes('ailesi nasıl') ||
    (q.includes('eşim') && q.includes('kariyer'))
  ) {
    return { topic: 'spouse_career', subIntent: 'career', targetYear, wantsTiming };
  }
  if (q.includes('nasıl tanış') || q.includes('nerede tanış') || q.includes('nasıl ve nerede')) {
    return { topic: 'how_we_meet', subIntent: 'how_meet', targetYear, wantsTiming };
  }
  if (q.includes('7. ev') || q.includes('yedinci ev') || q.includes('evlilik temalar') || q.includes('evlilik hayatım')) {
    return { topic: 'seventh_house', subIntent: 'house7', targetYear, wantsTiming };
  }

  // 6. Marriage / Engagement / Wedding
  if (
    q.includes('nişan') ||
    q.includes('düğün') ||
    q.includes('evlen') ||
    q.includes('evlilik') ||
    isCompare
  ) {
    const subIntent = isCompare
      ? 'compare'
      : q.includes('nişan')
      ? 'engagement'
      : q.includes('düğün')
      ? 'wedding'
      : q.includes('en güçlü')
      ? 'strongest'
      : isFollowUpWhy
      ? 'why'
      : isFollowUpEarlier
      ? 'earlier'
      : 'general';
    return { topic: 'marriage', subIntent, targetYear, wantsTiming: true };
  }

  // 7. Meeting Future Spouse / Love & Relationships
  if (
    q.includes('tanış') ||
    q.includes('ciddi ilişki') ||
    q.includes('ilişki') ||
    q.includes('aşk') ||
    q.includes('sevgili') ||
    q.includes('eşim') ||
    q.includes('tamamla')
  ) {
    return {
      topic: 'meeting',
      targetYear,
      wantsTiming: true,
      subIntent: targetYear
        ? 'specific_year'
        : q.includes('ciddi')
        ? 'serious'
        : isFollowUpEarlier
        ? 'earlier'
        : q.includes('en güçlü') || q.includes('dönemler')
        ? 'forecast'
        : 'general'
    };
  }

  // 8. Finance & Independence
  if (
    q.includes('finansal bağımsız') ||
    q.includes('para') ||
    q.includes('gelir') ||
    q.includes('maddi') ||
    q.includes('finans') ||
    q.includes('ekonomik')
  ) {
    return { topic: 'finance', subIntent: isFollowUpWhy ? 'why' : 'general', targetYear, wantsTiming };
  }

  // 9. Career Development / Management / Leadership / Entrepreneurship
  if (
    q.includes('kariyer') ||
    q.includes('terfi') ||
    q.includes('başarı') ||
    q.includes('kendi iş') ||
    q.includes('meslek') ||
    q.includes('yöneticilik') ||
    q.includes('yönetici') ||
    q.includes('girişim')
  ) {
    return {
      topic: 'career',
      subIntent: q.includes('değiş') ? 'career_change' : isFollowUpWhy ? 'why' : 'general',
      targetYear,
      wantsTiming: true
    };
  }

  // 10. Education & Knowledge
  if (q.includes('eğitim') || q.includes('üniversite') || q.includes('akademi') || q.includes('öğren') || q.includes('yüksek lisans') || q.includes('araştırma') || q.includes('okul')) {
    return { topic: 'education', subIntent: 'general', targetYear, wantsTiming };
  }

  // 11. Friendships, Social Life & Networks
  if (q.includes('arkadaş') || q.includes('sosyal çevre') || q.includes('dost') || q.includes('topluluk') || q.includes('network')) {
    return { topic: 'social', subIntent: 'general', targetYear, wantsTiming };
  }

  // 12. Family & Roots (when not specifically asking about children)
  if (q.includes('aile') || q.includes('kökler') || q.includes('ev hayat') || q.includes('ebeveynlik')) {
    return { topic: 'children', subIntent: 'general', targetYear, wantsTiming };
  }

  // 13. Life Purpose, Spirituality & Transformation
  if (q.includes('yaşam amac') || q.includes('hayat amac') || q.includes('ruhsal') || q.includes('manevi') || q.includes('dönüşüm') || q.includes('düğüm') || q.includes('karmik')) {
    return { topic: 'purpose', subIntent: 'general', targetYear, wantsTiming };
  }

  // 14. Stability
  if (q.includes('istikrar') || q.includes('düzene gir') || q.includes('oturacak')) {
    return { topic: 'stability', subIntent: 'general', targetYear, wantsTiming: true };
  }

  // 15. Unused Talents & Strengths
  if (q.includes('yetenek') || q.includes('güçlü yön') || q.includes('potansiyel')) {
    return { topic: 'talents', subIntent: 'general', targetYear, wantsTiming };
  }

  // 16. Personality & Self-Discovery
  if (
    q.includes('ben kimim') ||
    q.includes('kişiliğ') ||
    q.includes('zayıf') ||
    q.includes('beni nasıl algılı') ||
    q.includes('beni farklı') ||
    q.includes('duygusal') ||
    q.includes('özgüven')
  ) {
    return { topic: 'personality', subIntent: 'general', targetYear, wantsTiming };
  }

  // 17. Current Focus
  if (q.includes('odaklanmalıyım') || q.includes('şu an') || q.includes('bu dönemde ne')) {
    return { topic: 'current_focus', subIntent: 'general', targetYear, wantsTiming: true };
  }

  // 18. Major Life Periods / Next 2 Years
  if (q.includes('büyük değişim') || q.includes('dönüm nokta') || q.includes('en güçlü yaşam') || q.includes('iki yıl')) {
    return { topic: 'major_changes', subIntent: 'general', targetYear, wantsTiming: true };
  }

  // 19. Complete Natal Chart Consultation
  if (q.includes('tüm doğum haritam') || q.includes('haritamı yorumla') || q.includes('haritam ne diyor') || q.includes('geleceğim hakkında')) {
    return { topic: 'complete_chart', subIntent: 'general', targetYear, wantsTiming: true };
  }

  // 20. Contextual Follow-up Fallback
  if (context.lastTopic && (isFollowUpWhy || isFollowUpEarlier || isFollowUpWhichMonth || isFollowUpStartWork || isFollowUpOffer || isCompare || targetYear || isGenericFollowUp)) {
    return {
      topic: context.lastTopic,
      targetYear,
      wantsTiming,
      subIntent: isCompare
        ? 'compare'
        : targetYear
        ? 'specific_year'
        : isFollowUpEarlier
        ? 'earlier'
        : isFollowUpWhichMonth
        ? 'strongest_month'
        : isFollowUpStartWork
        ? 'start_work'
        : isFollowUpOffer
        ? 'job_offer'
        : isFollowUpWhy
        ? 'why'
        : 'followup'
    };
  }

  // Open-ended intelligent default: Complete Chart Synthesis tailored to the user's question
  return { topic: 'complete_chart', subIntent: 'general', targetYear, wantsTiming };
}

// Generic scoring selector for Employment / Career / Finance / Children / Major Changes
function selectWindowsForDomain(astroCtx, chart, domain, { maxDays = 365, minDays = 0, limit = 8 } = {}) {
  const unk = astroCtx.birthTimeUnknown;
  const domainHouses = {
    employment: [6, 10, 2],
    career: [10, 6, 2],
    finance: [2, 8, 10],
    children: [5, 4, 1],
    major_changes: [1, 4, 7, 10, 8, 11]
  };

  const targetHouses = domainHouses[domain] || [1, 10, 7];
  const rulerTargetIds = unk ? new Set() : getRulerTargetIds(astroCtx, targetHouses);

  const domainNatalTargets = {
    employment: new Set(['mc', 'saturn', 'jupiter', 'mars', 'mercury', 'sun', ...rulerTargetIds]),
    career: new Set(['mc', 'saturn', 'jupiter', 'mars', 'mercury', 'sun', ...rulerTargetIds]),
    finance: new Set(['venus', 'jupiter', 'saturn', 'sun', 'mc', ...rulerTargetIds]),
    children: new Set(['moon', 'jupiter', 'venus', 'ic', 'sun', 'saturn', ...rulerTargetIds]),
    major_changes: new Set(['sun', 'moon', 'asc', 'mc', 'dsc', 'ic', 'saturn', 'jupiter'])
  };

  const domainTransitPlanets = {
    employment: new Set(['jupiter', 'saturn', 'mars', 'venus', 'mercury', 'sun', 'uranus', 'pluto', 'northNode']),
    career: new Set(['jupiter', 'saturn', 'mars', 'uranus', 'pluto', 'sun', 'mercury', 'northNode']),
    finance: new Set(['jupiter', 'saturn', 'venus', 'mars', 'pluto', 'uranus']),
    children: new Set(['jupiter', 'saturn', 'venus', 'moon', 'sun', 'northNode', 'uranus']),
    major_changes: new Set(['saturn', 'jupiter', 'uranus', 'neptune', 'pluto', 'northNode'])
  };

  const allowedTargets = domainNatalTargets[domain] || new Set(['sun', 'moon', 'mc', 'dsc']);
  const allowedTransits = domainTransitPlanets[domain] || new Set(['jupiter', 'saturn', 'mars', 'venus']);

  const scored = astroCtx.allFutureWindows
    .filter((w) => w.peakDays >= minDays && w.peakDays <= maxDays)
    .filter((w) => {
      const targetMatch = allowedTargets.has(w.targetId) || (!unk && targetHouses.includes(w.transitActivatedHouse));
      const transitMatch = allowedTransits.has(w.transitId);
      return targetMatch && transitMatch;
    })
    .map((w) => {
      let score = 0;
      if (['jupiter', 'saturn', 'uranus', 'pluto', 'northNode'].includes(w.transitId)) score += 35;
      else if (w.transitId === 'mars') score += 22;
      else score += 14;

      if (['mc', 'dsc', 'ic', 'asc'].includes(w.targetId)) score += 24;
      if (rulerTargetIds.has(w.targetId)) score += 20;
      if (!unk && targetHouses.includes(w.transitActivatedHouse)) score += 16;
      if (w.harmony === 'harmonious' || w.harmony === 'focus') score += 10;
      score += Math.max(0, 10 - w.minOrb * 4);

      return { ...w, relevanceScore: score };
    });

  scored.sort((a, b) => b.relevanceScore - a.relevanceScore);
  const seenKey = new Set();
  const deduped = [];
  for (const w of scored) {
    const k = `${w.transitId}__${w.exactDateStr}`;
    if (seenKey.has(k)) continue;
    seenKey.add(k);
    deduped.push(w);
    if (deduped.length >= limit) break;
  }
  return deduped.sort((a, b) => a.exactDate.getTime() - b.exactDate.getTime());
}

function classifyEmploymentSymbolism(w, astroCtx) {
  const r6 = astroCtx.houseRulers?.[6]?.rulerPlanet?.id;
  const r10 = astroCtx.houseRulers?.[10]?.rulerPlanet?.id;
  const r2 = astroCtx.houseRulers?.[2]?.rulerPlanet?.id;

  if (w.transitId === 'uranus') return 'İş Değişikliği & Yeni Yön';
  if (w.transitId === 'saturn') return 'Kalıcı İstikrar & Sorumluluk';
  if (w.transitId === 'mercury' || w.targetId === 'mercury') return 'Başvurular, Mülakatlar & Görüşmeler';
  if (w.transitId === 'venus' || (w.transitId === 'jupiter' && (w.targetId === 'mc' || w.targetId === r10 || w.targetId === r2 || w.targetId === 'venus'))) {
    return 'İş Teklifi & Fırsat Açılımı';
  }
  if (w.transitId === 'mars' || w.targetId === r6) return 'İşe Başlama & Aktif Eylem';
  return 'Kariyer & Çalışma Gündemi';
}

function buildTimelineCard(w, lifeArea, symbolismType, whyText) {
  return {
    period: w.periodLabel,
    horizon: w.horizon,
    horizonLabel:
      w.horizon === '1-3m' ? '1–3 Ay' : w.horizon === '3-6m' ? '3–6 Ay' : w.horizon === '6-12m' ? '6–12 Ay' : w.horizon === '12-24m' ? '12–24 Ay' : '3–5 Yıl',
    lifeArea,
    symbolismType,
    mainInfluence: `${w.transitSymbol} Transit ${w.transitName} (${w.transitSign}${w.transitIsRetro ? ' Rx' : ''}) ${w.aspectSymbol} Natal ${w.targetName}`,
    exactDate: `${w.exactDateStr} (Orb ${w.minOrb.toFixed(1)}°)`,
    activatedNatal: w.targetHouse
      ? `Natal ${w.targetName} (${w.targetHouse}. Ev) • Transit ${w.transitActivatedHouse ? `${w.transitActivatedHouse}. Evde` : w.transitSign}`
      : `Natal ${w.targetName} (${w.targetSign})`,
    interpretation: whyText
  };
}

function formatMonthLabel(date) {
  const months = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

// ============================================================================
// BUILD 9-PART MARRIAGE / FUTURE SPOUSE / RELATIONSHIP CONSULTATION
// ============================================================================
function buildMarriageAndSpouseResponse({ topic, subIntent, targetYear, chart, astroCtx, birthTimeWarning }) {
  const unk = astroCtx.birthTimeUnknown;
  const sun = chart.bigThree.sun;
  const moon = chart.bigThree.moon;
  const asc = chart.bigThree.ascendant;
  const dsc = chart.angles?.descendant;
  const venus = chart.planets.find((p) => p.id === 'venus');
  const mars = chart.planets.find((p) => p.id === 'mars');
  const jupiter = chart.planets.find((p) => p.id === 'jupiter');
  const saturn = chart.planets.find((p) => p.id === 'saturn');
  const northNode = chart.planets.find((p) => p.id === 'northNode');
  const prog = astroCtx.progressions;
  const sr = astroCtx.activeSolarReturn;

  const spouse = buildSpouseProfile(chart, astroCtx);
  const milestoneData = buildMarriageMilestones(chart, astroCtx);
  const loveForecast = buildFiveHorizonLoveForecast(chart, astroCtx);
  const compatibility = buildCompatibilityAndMarriedLife(chart, astroCtx);

  const mainNatalIndicators = [
    formatRulerSummary(astroCtx, 7),
    formatRulerSummary(astroCtx, 5),
    formatRulerSummary(astroCtx, 4),
    formatRulerSummary(astroCtx, 8),
    `Yükselen / Alçalan Ekseni: ${unk ? 'Saat bilinmediği için yaklaşık' : `ASC ${asc.sign} (${asc.formattedDegree}) ↔ DSC ${dsc.sign} (${dsc.formattedDegree})`}`,
    `Venüs: ${venus?.sign} ${venus?.formattedDegree}${venus?.house ? ` (${venus.house}. Ev)` : ''}${venus?.isRetrograde ? ' (Rx)' : ''} • Mars: ${mars?.sign} ${mars?.formattedDegree}${mars?.house ? ` (${mars.house}. Ev)` : ''}`,
    `Ay: ${moon?.sign} ${moon?.formattedDegree}${moon?.house ? ` (${moon.house}. Ev)` : ''} • Güneş: ${sun?.sign} ${sun?.formattedDegree}`,
    `Jüpiter: ${jupiter?.sign} ${jupiter?.formattedDegree} • Satürn: ${saturn?.sign} ${saturn?.formattedDegree} • Kuzey Ay Düğümü: ${northNode?.sign}`,
    'Not: Juno asteroidi mevcut efemeris motoruna dahil değildir; 7. ev, yöneticisi, Venüs, Ay, Jüpiter ve Satürn tam doğrulukla kullanılmıştır.'
  ];

  const detailedTransits = [
    prog?.progressedVenus
      ? `İkincil İlerletim (Secondary Progressions): İlerletilmiş Venüs ${prog.progressedVenus.sign}${prog.progressedVenus.natalHouse ? ` (Natal ${prog.progressedVenus.natalHouse}. Ev)` : ''}, İlerletilmiş Ay ${prog.progressedMoon?.sign}${prog.progressedMoon?.natalHouse ? ` (${prog.progressedMoon.natalHouse}. Ev)` : ''}, İlerletilmiş Güneş ${prog.progressedSun?.sign}.`
      : null,
    sr
      ? `Aktif Güneş Dönüşü (${sr.year}): SR Yükselen ${sr.ascendant.isUnknown ? 'Saat Gerekli' : sr.ascendant.sign} • SR Venüs ${sr.venus?.sign}${sr.venus?.house ? ` (${sr.venus.house}. Ev)` : ''} • SR Jüpiter ${sr.jupiter?.sign}${sr.jupiter?.house ? ` (${sr.jupiter.house}. Ev)` : ''}.`
      : null,
    ...loveForecast.map((f) => `${f.label}: ${f.summary}`)
  ].filter(Boolean);

  // Filter / highlight time windows depending on specific user intent
  let selectedMilestones = milestoneData.milestones;
  if (targetYear) {
    const yearFiltered = milestoneData.milestones.filter((m) => m.exactYear === targetYear);
    if (yearFiltered.length > 0) selectedMilestones = yearFiltered;
  } else if (subIntent === 'engagement') {
    const eng = milestoneData.milestones.filter((m) => m.milestone.includes('Nişan') || m.milestone.includes('Ciddi İlişki'));
    if (eng.length > 0) selectedMilestones = eng;
  } else if (subIntent === 'wedding') {
    const wed = milestoneData.milestones.filter((m) => m.milestone.includes('Düğün') || m.milestone.includes('Evlilik'));
    if (wed.length > 0) selectedMilestones = wed;
  }

  // Build Tailored Direct Answer
  let directAnswer = '';
  const strongestYear = milestoneData.strongestYear;
  const topMarriageCard = milestoneData.marriageFocusCards[0];
  const secondMarriageCard = milestoneData.marriageFocusCards[1];

  if (topic === 'spouse_appearance') {
    directAnswer = `Doğum haritandaki ${
      unk ? `Venüs (${venus?.sign}) ve Mars (${mars?.sign})` : `Alçalan (${dsc.sign}), 7. Ev yöneticisi (${astroCtx.houseRulers[7]?.rulerName}) ve Venüs (${venus?.sign})`
    } göstergelerine göre gelecekteki eşinin dış görünüşü; sembolik olarak ${spouse.appearance.items[0].text} Aşağıda yüz hatlarından gözlerine, stilinden beden diline kadar tüm sembolik katmanları görebilirsin.`;
  } else if (topic === 'spouse_personality') {
    directAnswer = `Haritanda ${
      unk ? `Venüs ${venus?.sign} ve Ay ${moon?.sign}` : `7. Ev (${dsc.sign}) ve yöneticisi ${astroCtx.houseRulers[7]?.rulerName}`
    } üzerinden gelecekteki eşinin kişilik profili; ${spouse.personality.core} Ayrıca ${spouse.personality.romanceAndLoyalty}`;
  } else if (topic === 'spouse_career') {
    directAnswer = `${spouse.spouseCareerNote} ${spouse.careerFields.join(', ')}. Yaş dinamiğinde ise ${spouse.ageDynamic}`;
  } else if (topic === 'how_we_meet') {
    directAnswer = `5. ve 7. Evlerin ile yöneticilerinin ve Venüs'ün yerleşimlerine göre gelecekteki eşinle en olası sembolik karşılaşma ortamları: ${spouse.meetingEnvironments.map((m) => m.env).join('; ')}.`;
  } else if (topic === 'seventh_house') {
    directAnswer = unk
      ? `Doğum saatin bilinmediği için 7. Ev çizgisi kesin hesaplanamasa da Venüs (${venus?.sign}), Mars (${mars?.sign}) ve Ay (${moon?.sign}) yerleşimlerin evlilik ve ciddi ortaklık beklentilerinin ana omurgasını oluşturur.`
      : `7. Evin ${dsc.sign} burcunda (${dsc.formattedDegree}) yer alır ve yöneticisi ${astroCtx.houseRulers[7]?.rulerName} haritanda ${astroCtx.houseRulers[7]?.rulerPlanet?.sign} burcunda (${astroCtx.houseRulers[7]?.rulerPlanet?.house}. Evde) konumlanır. Bu yapı, evlilikte ${spouse.personality.core} ve ${compatibility.complement}`;
  } else if (targetYear) {
    const yearHits = milestoneData.milestones.filter((m) => m.exactYear === targetYear);
    const srTarget = astroCtx.solarReturnsByYear?.[targetYear];
    directAnswer =
      yearHits.length > 0
        ? `${targetYear} yılı haritanda ilişki ve evlilik ekseni açısından dikkat çekici bir yıldır: ${yearHits.map((h) => `${h.milestone} (${h.period} — ${h.mainInfluence})`).join('; ')}.${
            srTarget ? ` ${targetYear} Güneş Dönüşü'nde SR Venüs ${srTarget.venus?.sign}${srTarget.venus?.house ? ` (${srTarget.venus.house}. Ev)` : ''} konumundadır.` : ''
          }`
        : `${targetYear} yılı için 5 yıllık transit taramasında 7. ev ve Venüs eksenine doğrudan yoğunlaşan başlıca büyük evlilik penceresinden ziyade, asıl güçlü göstergelerin ${strongestYear} civarında toplandığı görülüyor.${
            srTarget ? ` Yine de ${targetYear} Güneş Dönüşü'nde SR Venüs ${srTarget.venus?.sign} yerleşimi sosyal ve duygusal temasları destekler.` : ''
          }`;
  } else if (subIntent === 'compare') {
    directAnswer =
      topMarriageCard && secondMarriageCard
        ? `Haritandaki en güçlü iki evlilik penceresini karşılaştırdığımızda: İlki ${topMarriageCard.period} (${topMarriageCard.mainInfluence} — ${topMarriageCard.strength}) daha çok dışsal fırsat/sorumluluk dengesini vurgularken; ikincisi ${secondMarriageCard.period} (${secondMarriageCard.mainInfluence} — ${secondMarriageCard.strength}) ilişkinin kalıcı biçimde resmileşmesi ve olgunlaşması yönünde öne çıkıyor.`
        : `Şu an haritanda belirgin tek ana odak dönemi ${topMarriageCard?.period || strongestYear} olarak öne çıkıyor.`;
  } else if (subIntent === 'engagement') {
    const engCard = milestoneData.milestones.find((m) => m.milestone.includes('Nişan'));
    directAnswer = engCard
      ? `Nişan ve söz/taahhüt resmileşmesi açısından haritanda en belirgin dönem ${engCard.period} (zirve ${engCard.exactDate}) olarak görünüyor (${engCard.mainInfluence}). Evlilikten önce nişan ve ciddi karar süreçleri genellikle Satürn veya Jüpiter'in 7. ev/Venüs temaslarıyla ayrı ayrı tetiklenir.`
      : `Önümüzdeki 5 yıllık taramada nişan ve bağlılık resmileşmesi için ${strongestYear} yılı öne çıkıyor.`;
  } else if (subIntent === 'wedding') {
    const wedCard = milestoneData.milestones.find((m) => m.milestone.includes('Düğün'));
    directAnswer = wedCard
      ? `Düğün ve ortak yuva kurma (4. ve 7. ev temaları) açısından en destekleyici dönem ${wedCard.period} (zirve ${wedCard.exactDate}) olarak öne çıkıyor. Yıl bazında karşılaştırıldığında ${strongestYear} yılı ev ve yuva inşası için en güçlü sembolizmi taşıyor.`
      : `Düğün ve ev kurma enerjisi özellikle 4. ve 7. evlerin birlikte desteklendiği ${strongestYear} yılında yoğunlaşıyor.`;
  } else if (topic === 'meeting') {
    const meetCard = milestoneData.milestones.find((m) => m.milestone.includes('Tanışma'));
    directAnswer = meetCard
      ? `Gelecekteki eşinle veya hayatında önemli iz bırakacak bir partnerle tanışma açısından haritandaki en güçlü erken pencere ${meetCard.period} (zirve ${meetCard.exactDate} — ${meetCard.mainInfluence}) olarak hesaplandı. Önümüzdeki 5 yıllık dönüm noktaları ise aşağıda Tanışma, Ciddi İlişki, Nişan, Evlilik ve Düğün/Yuva Kurma olarak ayrı ayrı sıralanmıştır.`
      : `Önümüzdeki 12 aydan 5 yıla uzanan taramada tanışma ve ilişki başlangıcı için en güçlü yıl ${strongestYear} olarak öne çıkıyor.`;
  } else {
    directAnswer = `Doğum haritandaki 5 ayrı ilişki aşaması (Tanışma, Ciddi İlişki, Nişan, Evlilik ve Düğün/Yuva Kurma) için yapılan 5 yıllık gerçek transit, İlerletim ve Güneş Dönüşü taramasında en güçlü evlilik ve ortaklık vurgusu ${strongestYear} yılı civarında (${
      topMarriageCard ? `${topMarriageCard.period} — ${topMarriageCard.mainInfluence}` : '7. ev aktivasyonları'
    }) öne çıkıyor. Nişan, evlilik ve yuva kurma aşamaları birbirinden ayrı pencerelerde tetiklenebilir.`;
  }

  return {
    topic,
    responseFormat: 'marriage_9part',
    structured: {
      directAnswer,
      mainNatalIndicators,
      timeWindows: selectedMilestones,
      loveForecast,
      detailedTransits,
      spousePersonality: spouse.personality,
      spouseAppearance: spouse.appearance,
      spouseCareerAndLifestyle: {
        careerNote: spouse.spouseCareerNote,
        careerFields: spouse.careerFields,
        ageDynamic: spouse.ageDynamic,
        familyBackground: spouse.familyBackground
      },
      relationshipAndMarriedLife: {
        meetingEnvironments: spouse.meetingEnvironments,
        compatibility
      },
      importantConsiderations: [
        'Astroloji gelecekteki eşin kesin kimliğini, adını, mesleğini, fiziksel özelliklerini veya kesin evlilik/tanışma tarihini garanti edemez; tüm analizler sembolik eğilimlerdir.',
        birthTimeWarning,
        'Evlilik, nişan ve yuva kurma gerçek hayattaki karşılıklı seçimlerin, iletişimin ve yaşam koşullarının ürünüdür.'
      ]
    }
  };
}

// ============================================================================
// MAIN CONSULTATION GENERATOR
// ============================================================================
export function generateAstrologerConsultation({ query, chart, astroCtx, conversationContext = {} }) {
  if (!chart || !astroCtx) {
    return {
      topic: 'missing_chart',
      structured: {
        directAnswer: 'Doğum haritan henüz hesaplanmadığı için kişiselleştirilmiş astrolojik zamanlama analizi oluşturulamıyor.',
        timeWindows: [],
        astrologicalEvidence: ['Doğum tarihi, saati ve yeri verisi bekleniyor.'],
        detailedInterpretation: ['Lütfen Doğum Haritam sekmesinden bilgilerini kaydettikten sonra sorunu tekrar sor.'],
        importantConsiderations: ['Doğum verileri olmadan genel burç tahmini yapılmaz.']
      }
    };
  }

  const { topic, subIntent, targetYear, wantsTiming } = detectQuestionTopic(query, conversationContext);
  const unk = astroCtx.birthTimeUnknown;
  const sun = chart.bigThree.sun;
  const moon = chart.bigThree.moon;
  const asc = chart.bigThree.ascendant;
  const mc = chart.angles?.midheaven;
  const ic = chart.angles?.imumCoeli;
  const mercury = chart.planets.find((p) => p.id === 'mercury');
  const venus = chart.planets.find((p) => p.id === 'venus');
  const mars = chart.planets.find((p) => p.id === 'mars');
  const jupiter = chart.planets.find((p) => p.id === 'jupiter');
  const saturn = chart.planets.find((p) => p.id === 'saturn');
  const prog = astroCtx.progressions;
  const sr = astroCtx.activeSolarReturn;
  const srNext = astroCtx.nextSolarReturn;

  const birthTimeWarning = unk
    ? 'Doğum saatin bilinmediği için (12:00 referansı kullanıldığından) 2., 4., 5., 6., 7., 8. ve 10. ev sınırları, ev yöneticileri, Yükselen/Alçalan/MC dereceleri ve Güneş Dönüşü ev yerleşimleri kesin kabul edilemez. Zamanlama, kesinleşmiş gezegen derecelerine yapılan doğrudan transitlere dayanır.'
    : `Doğum saatin (${chart.meta.birthTime}) bilindiği için Placidus ev sınırları, ev yöneticileri, MC/DSC/IC dereceleri ve Güneş Dönüşü ev vurguları hesaplamaya tam olarak dahil edilmiştir.`;

  // Route 8-Domain Open-Ended Consultation (Personality, Talents, Education, Social, Purpose, Relocation, Stability, Relationship Patterns, Current Focus, Complete Chart)
  if (
    [
      'personality',
      'talents',
      'education',
      'social',
      'purpose',
      'relocation',
      'stability',
      'relationship_patterns',
      'current_focus',
      'complete_chart'
    ].includes(topic)
  ) {
    return buildDomainConsultation({
      topic,
      subIntent,
      wantsTiming,
      query,
      chart,
      astroCtx,
      birthTimeWarning
    });
  }

  // Route ALL Marriage, Future Spouse, Meeting, 7th House & Relationship Timing queries to the 9-Part Engine
  if (
    ['marriage', 'meeting', 'spouse_appearance', 'spouse_personality', 'spouse_career', 'how_we_meet', 'seventh_house'].includes(topic)
  ) {
    return buildMarriageAndSpouseResponse({
      topic,
      subIntent,
      targetYear,
      chart,
      astroCtx,
      birthTimeWarning
    });
  }

  // --------------------------------------------------------------------------
  // EMPLOYMENT & SHORT-TERM JOB TIMING (HIGH PRIORITY — KEPT INTACT)
  // --------------------------------------------------------------------------
  if (topic === 'employment') {
    const w1_3 = selectWindowsForDomain(astroCtx, chart, 'employment', { minDays: 0, maxDays: 90, limit: 3 });
    const w3_6 = selectWindowsForDomain(astroCtx, chart, 'employment', { minDays: 91, maxDays: 180, limit: 3 });
    const w6_12 = selectWindowsForDomain(astroCtx, chart, 'employment', { minDays: 181, maxDays: 365, limit: 3 });

    const allEmpWindows = [...w1_3, ...w3_6, ...w6_12];

    const timelineCards = allEmpWindows.map((w) => {
      const symType = classifyEmploymentSymbolism(w, astroCtx);
      const r6 = astroCtx.houseRulers?.[6];
      const r10 = astroCtx.houseRulers?.[10];
      const r2 = astroCtx.houseRulers?.[2];
      const activatedRulerNote =
        w.targetId === r6?.rulerPlanet?.id
          ? `6. Ev (günlük iş ve çalışma koşulları) yöneticin ${r6.rulerName} doğrudan tetikleniyor.`
          : w.targetId === r10?.rulerPlanet?.id || w.targetId === 'mc'
          ? `10. Ev / MC (kariyer yönü ve statü) hattı aktive oluyor.`
          : w.targetId === r2?.rulerPlanet?.id
          ? `2. Ev (kişisel gelir) yöneticin ${r2.rulerName} hareketleniyor.`
          : `Natal ${w.targetName} (${w.targetHouse ? `${w.targetHouse}. Ev` : w.targetSign}) üzerinden kariyer ve iş motivasyonun uyarılıyor.`;

      const whyText = `${activatedRulerNote} ${w.transitName}'in ${w.aspectName} (${w.aspectNature}) açısı bu tarih aralığında ${
        symType === 'Başvurular, Mülakatlar & Görüşmeler'
          ? 'özgeçmiş güncellemeleri, iş görüşmeleri ve sözleşme/iletişim trafiğini hızlandırma eğilimi taşır.'
          : symType === 'İş Teklifi & Fırsat Açılımı'
          ? 'karşılıklı anlaşma, değerinin görülmesi ve somut bir iş teklifi alma ihtimalini destekleyen fırsat penceresidir.'
          : symType === 'İşe Başlama & Aktif Eylem'
          ? 'somut adım atma, yeni bir çalışma düzenine fiilen başlama ve günlük iş enerjisini devreye alma teması taşır.'
          : symType === 'Kalıcı İstikrar & Sorumluluk'
          ? 'geçici işlerden ziyade uzun vadeli sorumluluk, sözleşme ciddiyeti ve kalıcı yerleşme arayışını güçlendirir.'
          : 'mevcut düzeni yenileme veya beklenmedik bir iş değişikliği kapısı aralama potansiyeli taşır.'
      }`;

      return buildTimelineCard(w, 'İstihdam & İş Fırsatları', symType, whyText);
    });

    const strongestWindow = [...allEmpWindows].sort((a, b) => b.relevanceScore - a.relevanceScore)[0];
    const hasShortTerm = w1_3.length > 0;

    let directAnswer = '';
    if (subIntent === 'earlier') {
      directAnswer = hasShortTerm
        ? `Evet, daha erken dönemde—özellikle önümüzdeki 1–3 ay içinde (${w1_3[0].periodLabel}, zirve ${w1_3[0].exactDateStr})—${w1_3[0].transitName}–${w1_3[0].targetName} etkileşimi başvuru, mülakat veya erken fırsat sinyali veriyor.`
        : `Önümüzdeki 1–3 aylık pencerede istihdam evlerine güçlü bir tetikleme görünmüyor; ancak bu dönemde hazırlık adımları ${w3_6[0]?.periodLabel || w6_12[0]?.periodLabel || 'sonraki'} penceredeki fırsata zemin hazırlayabilir.`;
    } else if (subIntent === 'strongest_month') {
      directAnswer = strongestWindow
        ? `Hesaplanan transitler içinde iş bulma açısından en dikkat çekici dönem ${formatMonthLabel(strongestWindow.exactDate)} (${strongestWindow.periodLabel}) olarak öne çıkıyor.`
        : 'Önümüzdeki 12 ayda belirgin tek bir zirve yerine kademeli bir hazırlık süreci görünüyor.';
    } else if (subIntent === 'start_work') {
      directAnswer = `Haritanda fiilen çalışmaya başlama enerjisi en net olarak ${
        allEmpWindows.find((w) => w.transitId === 'mars' || w.transitId === 'saturn')?.periodLabel ||
        strongestWindow?.periodLabel ||
        'önümüzdeki aktif pencerelerde'
      } belirginleşiyor. Kesin bir işe giriş günü garanti edilemez; ancak bu tarih aralıkları eylem temposunu yükseltir.`;
    } else if (subIntent === 'why') {
      directAnswer = `Öne çıkan dönemlerin iş bulma açısından anlamlı görülmesinin temel nedeni, doğum haritandaki ${
        unk ? 'Satürn, Jüpiter, Mars, Merkür ve Güneş noktalarının' : '6. Ev (günlük iş), 10. Ev/MC (kariyer) ve 2. Ev (gelir) yöneticilerinin'
      } güncel gezegen transitleriyle doğrudan açısal temas kurmasıdır.`;
    } else {
      directAnswer = `Doğum haritandaki istihdam göstergeleri ile önümüzdeki 12 aylık gerçek transit taramasına göre; ${
        hasShortTerm ? `kısa vadede (1–3 ay: ${w1_3[0].periodLabel}) ilk görüşme ve hareket sinyalleri, ` : 'önümüzdeki 1–3 ayda daha çok hazırlık ve zemin yoklama süreci, '
      }${w3_6.length > 0 ? `3–6 ay aralığında (${w3_6[0].periodLabel}) somut fırsat/teklif dinamikleri ` : ''}ve ${
        w6_12.length > 0 ? `6–12 ay bandında (${w6_12[0].periodLabel}) kalıcılaşma temaları` : 'uzun vadeli istikrar adımları'
      } öne çıkıyor.`;
    }

    const horizonNotes = [];
    if (w1_3.length === 0) horizonNotes.push('• 1–3 Ay penceresinde istihdam evlerine doğrudan keskin majör transit yok.');
    if (w3_6.length === 0) horizonNotes.push('• 3–6 Ay penceresinde büyük dış gezegen tetiklemesi zayıf.');
    if (w6_12.length === 0) horizonNotes.push('• 6–12 Ay penceresinde yoğun yeni majör açı görünmüyor.');

    return {
      topic: 'employment',
      structured: {
        directAnswer,
        timeWindows: timelineCards,
        astrologicalEvidence: [
          formatRulerSummary(astroCtx, 6),
          formatRulerSummary(astroCtx, 10),
          formatRulerSummary(astroCtx, 2),
          `Natal Satürn: ${saturn?.sign} ${saturn?.formattedDegree} • Jüpiter: ${jupiter?.sign} ${jupiter?.formattedDegree}`,
          `Natal Mars: ${mars?.sign} ${mars?.formattedDegree} • Merkür: ${mercury?.sign} ${mercury?.formattedDegree}`,
          prog?.progressedMoon ? `İlerletilmiş Ay: ${prog.progressedMoon.sign} • İlerletilmiş Güneş: ${prog.progressedSun?.sign}` : null,
          sr ? `Güneş Dönüşü (${sr.year}): Güneş ${sr.sunHouseInSR ? `${sr.sunHouseInSR}. Evde` : 'Merkezde'} • Jüpiter ${sr.jupiter?.sign}` : null,
          ...horizonNotes
        ].filter(Boolean),
        detailedInterpretation: [
          `Kısa vadeli iş bulma döngülerinde başvuruları yöneten Merkür, teklif ve uyumu anlatan Venüs, işe başlama cesaretini tetikleyen Mars ve kalıcı sorumluluk getiren Satürn birlikte değerlendirilir.`,
          `Önümüzdeki 1–3, 3–6 ve 6–12 aylık pencerelerde hızlı gezegenlerin açtığı mülakat/görüşme dönemlerinde aktif başvuru yapmak ve büyük transitlerde uzun vadeli kararları netleştirmek en dengeli yaklaşımdır.`
        ],
        importantConsiderations: [
          'Astrolojik transitler iş bulmayı veya kesin işe başlama gününü garanti etmez.',
          birthTimeWarning,
          'Astroloji sembolik bir zamanlama ve farkındalık rehberidir.'
        ]
      }
    };
  }

  // --------------------------------------------------------------------------
  // CHILDREN & FAMILY TIMING
  // --------------------------------------------------------------------------
  if (topic === 'children') {
    const windows = selectWindowsForDomain(astroCtx, chart, 'children', { minDays: 0, maxDays: 730, limit: 6 });
    const cards = windows.map((w) =>
      buildTimelineCard(
        w,
        'Aile, Ebeveynlik & Yuva',
        w.transitId === 'jupiter' ? 'Aile Genişlemesi & Besleyici Enerji' : 'Aile Sorumluluğu & Yuva İnşası',
        `${w.transitName}–${w.targetName} ${w.aspectName} açısı, haritandaki ${
          unk ? 'Ay ve Jüpiter/Satürn ekseninde' : '4. Ev (yuva) ve 5. Ev (çocuklar, yaratıcılık, bakım)'
        } aile yaşamında büyüme veya ebeveynlik/besleme temalarının ön plana çıkabileceğini sembolize eder.`
      )
    );

    return {
      topic: 'children',
      structured: {
        directAnswer: `Çocuk sahibi olma ve aile kurma temaları doğum haritanda ${
          unk ? `Ay (${moon?.sign}), Jüpiter (${jupiter?.sign}) ve Satürn (${saturn?.sign})` : `5. Ev (${astroCtx.houseRulers[5]?.cuspSign}), 4. Ev (IC ${ic?.sign}) ve Ay (${moon?.sign})`
        } üzerinden incelenir. Önümüzdeki 24 aylık taramada aile ve besleyici sorumlulukları vurgulayan ${cards.length} sembolik zaman penceresi görünüyor.`,
        timeWindows: cards,
        astrologicalEvidence: [
          formatRulerSummary(astroCtx, 5),
          formatRulerSummary(astroCtx, 4),
          `Natal Ay: ${moon?.sign} ${moon?.formattedDegree}${moon?.house ? ` (${moon.house}. Ev)` : ''}`,
          `Natal Jüpiter: ${jupiter?.sign} • Satürn: ${saturn?.sign}`,
          sr ? `Güneş Dönüşü (${sr.year}) Ay: ${sr.moon?.sign}` : null
        ].filter(Boolean),
        detailedInterpretation: [
          `Astrolojik sembolizmde 5. Ev yaratıcı üretim ve kalpten besleme gücüyle ilgilidir; 4. Ev ve Ay ise yuva ve duygusal güvenlik temelini anlatır.`,
          `İlerletilmiş Ay'ın ${prog?.progressedMoon?.sign} burcundaki hareketi de aile ve köklenme duygusunun nasıl evrildiğine dair arka plan iklimini verir.`
        ],
        importantConsiderations: [
          'ÖNEMLİ SINIR: Astroloji tıbbi, biyolojik veya doğurganlık değerlendirmesi değildir. Doğum haritası hamileliği, doğurganlığı, çocuk sayısını veya cinsiyetini tahmin edemez ve çocuk sahibi olmayı garanti etmez.',
          birthTimeWarning
        ]
      }
    };
  }

  // --------------------------------------------------------------------------
  // CAREER DEVELOPMENT
  // --------------------------------------------------------------------------
  if (topic === 'career') {
    const windows = selectWindowsForDomain(astroCtx, chart, 'career', { minDays: 0, maxDays: 730, limit: 7 });
    const cards = windows.map((w) =>
      buildTimelineCard(
        w,
        'Kariyer Gelişimi & Terfi',
        w.transitId === 'jupiter' ? 'Tanınma, Terfi & Genişleme' : w.transitId === 'saturn' ? 'Otorite & Kalıcı Yapı' : 'Profesyonel Atılım',
        `${w.transitName}'in ${w.targetName} ile kurduğu ${w.aspectName} açısı kariyer yönünde görünürlük, sorumluluk artışı veya stratejik yön değişikliği potansiyeli taşır.`
      )
    );

    return {
      topic: 'career',
      structured: {
        directAnswer: `Kariyer gelişimi ve uzun vadeli profesyonel yükselme açısından önümüzdeki 24 ayda ${cards.length} önemli astrolojik pencere (${
          cards[0]?.period || 'yaklaşan döngüler'
        }) öne çıkıyor.`,
        timeWindows: cards,
        astrologicalEvidence: [
          formatRulerSummary(astroCtx, 10),
          formatRulerSummary(astroCtx, 6),
          formatRulerSummary(astroCtx, 2),
          `Natal Satürn: ${saturn?.sign} • Jüpiter: ${jupiter?.sign} • Mars: ${mars?.sign} • Merkür: ${mercury?.sign}`
        ],
        detailedInterpretation: [
          `Kariyerde yükselme 10. Ev (MC) ile yöneticisi ${astroCtx.houseRulers[10]?.rulerName || 'Satürn'} üzerinden işlerken, günlük iş kaliten 6. Ev ve kazanç kapasiten 2. Ev üzerinden şekillenir.`,
          `Jüpiter açıları görünürlüğü ve fırsatları büyütürken, Satürn açıları liderlik sorumluluğu almanı ve uzun vadeli yapılar kurmanı ister.`
        ],
        importantConsiderations: [
          'Kariyer ilerlemesi kesin bir terfi garantisi değildir; somut emek ve beceri gelişimiyle birleştiğinde anlam kazanır.',
          birthTimeWarning
        ]
      }
    };
  }

  // --------------------------------------------------------------------------
  // FINANCE
  // --------------------------------------------------------------------------
  if (topic === 'finance') {
    const windows = selectWindowsForDomain(astroCtx, chart, 'finance', { minDays: 0, maxDays: 730, limit: 7 });
    const cards = windows.map((w) =>
      buildTimelineCard(
        w,
        'Finansal Gelişim & Bağımsızlık',
        w.transitId === 'jupiter' ? 'Gelir Genişlemesi' : w.transitId === 'saturn' ? 'Finansal Disiplin' : 'Kaynak Hareketi',
        `${w.transitName}–${w.targetName} ${w.aspectName} etkileşimi kişisel gelir kaynaklarını geliştirme veya finansal sorumluluk alma ihtiyacını öne çıkarır.`
      )
    );

    return {
      topic: 'finance',
      structured: {
        directAnswer: `Finansal gelişim ve bağımsızlık teması haritanda ${
          unk ? `Venüs ${venus?.sign}, Jüpiter ${jupiter?.sign} ve Satürn ${saturn?.sign}` : `2. Ev (${astroCtx.houseRulers[2]?.cuspSign}) ve 8. Ev (${astroCtx.houseRulers[8]?.cuspSign}) yöneticileri`
        } üzerinden çalışır. Önümüzdeki 24 ayda ${cards.length} temel transit penceresi hesaplandı.`,
        timeWindows: cards,
        astrologicalEvidence: [
          formatRulerSummary(astroCtx, 2),
          formatRulerSummary(astroCtx, 8),
          `Natal Venüs: ${venus?.sign} • Jüpiter: ${jupiter?.sign} • Satürn: ${saturn?.sign}`
        ],
        detailedInterpretation: [
          `Astrolojide 2. Ev kendi emeğinle kazandığın parayı, 8. Ev ise ortak kaynakları ve borç/sermaye dengesini temsil eder.`
        ],
        importantConsiderations: [
          'Astroloji kesin gelir tahmini yapmaz, zenginlik vadetmez ve yatırım tavsiyesi vermez.',
          birthTimeWarning
        ]
      }
    };
  }

  // --------------------------------------------------------------------------
  // TWO YEARS COMBINED OR MAJOR CHANGES
  // --------------------------------------------------------------------------
  if (topic === 'two_years_combined' || topic === 'major_changes') {
    const careerW = selectWindowsForDomain(astroCtx, chart, 'career', { minDays: 0, maxDays: 730, limit: 4 });
    const loveF = buildMarriageAndSpouseResponse({ topic: 'marriage', subIntent: 'general', targetYear: null, chart, astroCtx, birthTimeWarning });
    const relCards = (loveF.structured.timeWindows || []).slice(0, 3);
    const majorW = selectWindowsForDomain(astroCtx, chart, 'major_changes', { minDays: 0, maxDays: 730, limit: 6 });

    const cards =
      topic === 'two_years_combined'
        ? [
            ...careerW.map((w) => buildTimelineCard(w, 'Kariyer & İş', `${w.transitName} ${w.aspectName}`, `Kariyer ekseninde ${w.transitName}–${w.targetName} teması öne çıkıyor.`)),
            ...relCards
          ]
        : majorW.map((w) => buildTimelineCard(w, 'Büyük Yaşam Değişimi', `${w.transitName} ${w.aspectName}`, `Önümüzdeki 24 ayda ${w.transitName}–${w.targetName} teması dönüşüm yaratıyor.`));

    return {
      topic,
      structured: {
        directAnswer:
          topic === 'two_years_combined'
            ? `Önümüzdeki iki yıllık süreçte kariyer ve ilişkiler ekseninde ${cards.length} ana transit penceresi öne çıkıyor. İlerletilmiş Ay'ın ${prog?.progressedMoon?.sign} seyri ve ${sr?.year}–${srNext?.year} Güneş Dönüşleri sürecin ana tonunu belirliyor.`
            : `Önümüzdeki iki yılda köklü yenilenme getirebilecek ${cards.length} büyük gezegen geçişi hesaplandı.`,
        timeWindows: cards,
        astrologicalEvidence: [
          `Güneş: ${sun?.sign} • Ay: ${moon?.sign} • ${unk ? 'Yükselen: Saat Bilinmiyor' : `Yükselen: ${asc?.sign} • MC: ${mc?.sign}`}`,
          prog?.progressedMoon ? `İlerletilmiş Ay: ${prog.progressedMoon.sign} • İlerletilmiş Güneş: ${prog.progressedSun?.sign}` : null,
          sr ? `Aktif Güneş Dönüşü (${sr.year}): SR Yükselen ${sr.ascendant.isUnknown ? 'Belirsiz' : sr.ascendant.sign}` : null
        ].filter(Boolean),
        detailedInterpretation: [
          `İki yıllık uzun vadeli bakışta yavaş hareket eden Satürn, Jüpiter, Uranüs, Neptün ve Plüton yaşam mimarinin temel taşlarını yeniden düzenler.`
        ],
        importantConsiderations: [
          birthTimeWarning,
          'Astroloji sembolik bir rehberlik sunar; kesin olayları garanti etmez.'
        ]
      }
    };
  }

  // --------------------------------------------------------------------------
  // GENERAL ASTROLOGY FALLBACK
  // --------------------------------------------------------------------------
  const generalWindows = selectWindowsForDomain(astroCtx, chart, 'major_changes', { minDays: 0, maxDays: 365, limit: 5 });
  const cards = generalWindows.map((w) =>
    buildTimelineCard(w, 'Genel Harita Dinamiği', `${w.transitName} ${w.aspectName}`, `Transit ${w.transitName}, natal ${w.targetName} ile ${w.aspectName} kuruyor.`)
  );

  return {
    topic: 'general_astrology',
    structured: {
      directAnswer: `Doğum haritanda Güneş ${sun?.sign}, Ay ${moon?.sign}${
        unk ? '' : `, Yükselen ${asc?.sign} ve MC ${mc?.sign}`
      } yerleşimlerin üzerinden bakıldığında; önümüzdeki aylar için ${cards.length} belirgin transit penceresi görünüyor. Evlilik, gelecekteki eşinin özellikleri, tanışma zamanı, iş bulma veya kariyer hakkında doğrudan soru sorabilirsin.`,
      timeWindows: cards,
      astrologicalEvidence: [
        `Güneş: ${sun?.sign} ${sun?.formattedDegree} • Ay: ${moon?.sign} ${moon?.formattedDegree}`,
        `Venüs: ${venus?.sign} • Mars: ${mars?.sign} • Merkür: ${mercury?.sign} • Jüpiter: ${jupiter?.sign} • Satürn: ${saturn?.sign}`
      ],
      detailedInterpretation: [
        `Haritanın şu anki gökyüzüyle kurduğu diyalogda İlerletilmiş Ay'ın ${prog?.progressedMoon?.sign} burcundaki konumu duygusal önceliklerini belirlerken, yukarıdaki pencereler enerji yoğunluğunun arttığı tarihleri gösterir.`
      ],
      importantConsiderations: [
        birthTimeWarning,
        'Astroloji sembolik bir yorumlama pratiğidir; kesin olay tahmini yerine farkındalık sağlar.'
      ]
    }
  };
}
