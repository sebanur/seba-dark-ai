// SEBA DARK Advanced Astrological Timing Engine
// Exclusively Astrology: Real Keplerian Transits (1-24 Months), Secondary Progressions,
// Solar Return Charts, House Ruler Mapping, and Natal Target Activations.

import {
  calculateJulianDay,
  calculateSkyPositions,
  calculatePreciseNatalChart,
  ZODIAC_SIGNS,
  HOUSES_META
} from './astrologyEngine.js';

const MONTHS_TR = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
];

const ASPECT_DEFS = [
  { name: 'Kavuşum', symbol: '☌', angle: 0, nature: 'yoğun odak ve başlangıç', harmony: 'focus' },
  { name: 'Sekstil', symbol: '⚹', angle: 60, nature: 'destekleyici fırsat ve adım atma kolaylığı', harmony: 'harmonious' },
  { name: 'Kare', symbol: '□', angle: 90, nature: 'harekete geçirici dönüm noktası ve karar baskısı', harmony: 'dynamic' },
  { name: 'Üçgen', symbol: '△', angle: 120, nature: 'akıcı destek ve doğal açılım', harmony: 'harmonious' },
  { name: 'Karşıt', symbol: '☍', angle: 180, nature: 'denge arayışı ve dış dünyadan gelen ayna', harmony: 'dynamic' }
];

function norm360(d) {
  const v = d % 360;
  return v < 0 ? v + 360 : v;
}

function angularDiff(a, b) {
  const d = Math.abs(norm360(a) - norm360(b));
  return d > 180 ? 360 - d : d;
}

export function formatDateTR(date) {
  return `${date.getDate()} ${MONTHS_TR[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatMonthYearTR(date) {
  return `${MONTHS_TR[date.getMonth()]} ${date.getFullYear()}`;
}

// Find which natal house a longitude falls into
export function getNatalHouseForLongitude(lon, chart) {
  if (!chart || chart.meta?.birthTimeUnknown || !chart.houses || chart.houses.length !== 12) {
    return null;
  }
  const target = norm360(lon);
  for (let i = 0; i < 12; i++) {
    const start = chart.houses[i].exactLongitude;
    const end = chart.houses[(i + 1) % 12].exactLongitude;
    if (start < end) {
      if (target >= start && target < end) return i + 1;
    } else {
      if (target >= start || target < end) return i + 1;
    }
  }
  return 1;
}

// Resolve house ruler planet for any house 1-12
export function resolveHouseRuler(chart, houseNum) {
  if (!chart || !chart.houses) return null;
  const house = chart.houses.find((h) => h.num === houseNum);
  if (!house) return null;
  const signMeta = ZODIAC_SIGNS.find((s) => s.name === house.rulerSign);
  if (!signMeta) return null;
  const rulerPlanet = chart.planets?.find(
    (p) => p.name === signMeta.ruler || signMeta.ruler.includes(p.name)
  );
  const planetsInHouse = chart.meta?.birthTimeUnknown
    ? []
    : (chart.planets || []).filter((p) => p.house === houseNum);

  return {
    houseNum,
    houseTitle: HOUSES_META[houseNum - 1]?.title || `${houseNum}. Ev`,
    cuspSign: house.rulerSign,
    cuspSymbol: house.symbol,
    cuspDegree: house.cuspDegree,
    rulerName: signMeta.ruler,
    rulerPlanet: rulerPlanet || null,
    planetsInHouse
  };
}

// ============================================================================
// 1. SECONDARY PROGRESSIONS (Day-for-a-Year Ephemeris Calculation)
// ============================================================================
export function calculateSecondaryProgressions(chart, referenceDate = new Date()) {
  if (!chart?.meta?.birthDateISO) return null;

  const [bY, bM, bD] = chart.meta.birthDateISO.split('-').map(Number);
  let bHour = 12;
  let bMin = 0;
  if (!chart.meta.birthTimeUnknown && chart.meta.birthTime && chart.meta.birthTime.includes(':')) {
    const [h, m] = chart.meta.birthTime.split(':').map(Number);
    bHour = Number.isFinite(h) ? h : 12;
    bMin = Number.isFinite(m) ? m : 0;
  }

  const birthDateObj = new Date(bY, bM - 1, bD, bHour, bMin, 0);
  const ageYearsExact = (referenceDate.getTime() - birthDateObj.getTime()) / (365.2425 * 86400000);
  const progressedDateObj = new Date(birthDateObj.getTime() + ageYearsExact * 86400000);

  const progSky = calculateSkyPositions(progressedDateObj, chart.meta.tz ?? 3);
  const progPlanets = progSky.planets
    .filter((p) => ['sun', 'moon', 'mercury', 'venus', 'mars'].includes(p.id))
    .map((p) => ({
      ...p,
      natalHouse: getNatalHouseForLongitude(p.long, chart)
    }));

  // Find tight Secondary Progressed-to-Natal Aspects (orb <= 1.5°)
  const natalTargets = [
    ...(chart.planets || []).slice(0, 7),
    ...(!chart.meta.birthTimeUnknown && chart.angles
      ? [
          { id: 'asc', name: 'Yükselen (ASC)', symbol: 'Asc', longitude: chart.angles.ascendant.longitude },
          { id: 'mc', name: 'Tepe Noktası (MC)', symbol: 'MC', longitude: chart.angles.midheaven.longitude }
        ]
      : [])
  ];

  const progressedAspects = [];
  progPlanets.forEach((pp) => {
    natalTargets.forEach((nt) => {
      const diff = angularDiff(pp.long, nt.longitude);
      for (const asp of ASPECT_DEFS) {
        const orb = Math.abs(diff - asp.angle);
        if (orb <= 1.5) {
          progressedAspects.push({
            progressedPlanet: pp.name,
            progressedSymbol: pp.symbol,
            progressedSign: pp.sign,
            natalTarget: nt.name,
            natalSymbol: nt.symbol,
            aspectName: asp.name,
            aspectSymbol: asp.symbol,
            harmony: asp.harmony,
            orb: orb.toFixed(2)
          });
          break;
        }
      }
    });
  });

  progressedAspects.sort((a, b) => parseFloat(a.orb) - parseFloat(b.orb));

  return {
    ageYears: ageYearsExact.toFixed(1),
    progressedDateFormatted: formatDateTR(progressedDateObj),
    progressedPlanets: progPlanets,
    progressedSun: progPlanets.find((p) => p.id === 'sun'),
    progressedMoon: progPlanets.find((p) => p.id === 'moon'),
    progressedVenus: progPlanets.find((p) => p.id === 'venus'),
    progressedMars: progPlanets.find((p) => p.id === 'mars'),
    progressedAspects
  };
}

// ============================================================================
// 2. SOLAR RETURN CHART (Exact Sun Return Calculation)
// ============================================================================
export function calculateSolarReturn(chart, targetYear = new Date().getFullYear()) {
  if (!chart?.meta?.birthDateISO || !chart?.bigThree?.sun) return null;

  const natalSunLon = chart.bigThree.sun.longitude;
  const [, bM, bD] = chart.meta.birthDateISO.split('-').map(Number);
  const tz = chart.meta.tz ?? 3;

  // Start search 2 days before calendar birthday in targetYear
  const baseDate = new Date(targetYear, bM - 1, bD, 12, 0, 0);
  let bestTimeMs = baseDate.getTime();
  let bestDiff = 999;

  // Coarse 1-hour scan across +/- 48 hours
  for (let hOffset = -48; hOffset <= 48; hOffset++) {
    const probe = new Date(baseDate.getTime() + hOffset * 3600000);
    const sky = calculateSkyPositions(probe, tz);
    const sunLon = sky.planets[0].long;
    const diff = angularDiff(sunLon, natalSunLon);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestTimeMs = probe.getTime();
    }
  }

  // Fine 5-minute scan around bestTimeMs
  let exactTimeMs = bestTimeMs;
  for (let mOffset = -60; mOffset <= 60; mOffset += 5) {
    const probe = new Date(bestTimeMs + mOffset * 60000);
    const sky = calculateSkyPositions(probe, tz);
    const sunLon = sky.planets[0].long;
    const diff = angularDiff(sunLon, natalSunLon);
    if (diff < bestDiff) {
      bestDiff = diff;
      exactTimeMs = probe.getTime();
    }
  }

  const srDate = new Date(exactTimeMs);
  const srISO = `${srDate.getFullYear()}-${String(srDate.getMonth() + 1).padStart(2, '0')}-${String(srDate.getDate()).padStart(2, '0')}`;
  const srTime = `${String(srDate.getHours()).padStart(2, '0')}:${String(srDate.getMinutes()).padStart(2, '0')}`;

  const srChart = calculatePreciseNatalChart({
    name: chart.meta.name,
    birthDate: srISO,
    birthTime: srTime,
    birthTimeUnknown: chart.meta.birthTimeUnknown,
    city: chart.meta.city,
    lat: chart.meta.lat ?? 41.0082,
    lng: chart.meta.lng ?? 28.9784,
    tz
  });

  return {
    year: targetYear,
    exactDateFormatted: formatDateTR(srDate),
    exactTime: srTime,
    ascendant: srChart.bigThree.ascendant,
    midheaven: srChart.angles.midheaven,
    moon: srChart.bigThree.moon,
    venus: srChart.planets.find((p) => p.id === 'venus'),
    mars: srChart.planets.find((p) => p.id === 'mars'),
    jupiter: srChart.planets.find((p) => p.id === 'jupiter'),
    saturn: srChart.planets.find((p) => p.id === 'saturn'),
    sunHouseInSR: srChart.bigThree.sun.house,
    srAscInNatalHouse: getNatalHouseForLongitude(srChart.bigThree.ascendant.longitude, chart)
  };
}

// ============================================================================
// 3. FUTURE TRANSIT WINDOW SCANNER (Real Day-by-Day Ephemeris Windows)
// ============================================================================
export function scanFutureTransitWindows(chart, { daysAhead = 365, startDate = new Date() } = {}) {
  if (!chart?.planets) return [];

  const tz = chart.meta?.tz ?? 3;
  const unk = !!chart.meta?.birthTimeUnknown;

  // Build natal targets: all 7 traditional planets + North Node + (if birth time known) ASC, DSC, MC, IC
  const targets = chart.planets
    .filter((p) => ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'northNode'].includes(p.id))
    .map((p) => ({
      id: p.id,
      name: p.name,
      symbol: p.symbol,
      longitude: p.longitude,
      sign: p.sign,
      house: p.house
    }));

  if (!unk && chart.angles) {
    targets.push(
      { id: 'asc', name: 'Yükselen (ASC)', symbol: 'Asc', longitude: chart.angles.ascendant.longitude, sign: chart.angles.ascendant.sign, house: 1 },
      { id: 'dsc', name: 'Alçalan (DSC)', symbol: 'Dsc', longitude: chart.angles.descendant.longitude, sign: chart.angles.descendant.sign, house: 7 },
      { id: 'mc', name: 'Tepe Noktası (MC)', symbol: 'MC', longitude: chart.angles.midheaven.longitude, sign: chart.angles.midheaven.sign, house: 10 },
      { id: 'ic', name: 'Dip Noktası (IC)', symbol: 'IC', longitude: chart.angles.imumCoeli.longitude, sign: chart.angles.imumCoeli.sign, house: 4 }
    );
  }

  // Transit movers (Sun..Pluto + North Node; exclude Moon because Moon cycles every 28 days and adds noise to multi-month timing)
  const transitMoverIds = ['sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'northNode'];
  const slowIds = new Set(['jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'northNode']);

  // Track active windows per (transitId, targetId, aspectName)
  const activeMap = new Map();
  const completedWindows = [];

  // Scan every 2 days for daysAhead (fast and captures even 1-degree Venus/Mercury passes accurately; refine exact peak to 1 day)
  const stepDays = daysAhead > 400 ? 3 : 2;
  const baseMs = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate(), 12, 0, 0).getTime();

  for (let d = 0; d <= daysAhead; d += stepDays) {
    const probeDate = new Date(baseMs + d * 86400000);
    const sky = calculateSkyPositions(probeDate, tz);

    for (const tp of sky.planets) {
      if (!transitMoverIds.includes(tp.id)) continue;
      const maxOrb = slowIds.has(tp.id) ? 2.6 : 1.8;

      for (const nt of targets) {
        const diff = angularDiff(tp.long, nt.longitude);

        for (const asp of ASPECT_DEFS) {
          const orb = Math.abs(diff - asp.angle);
          const key = `${tp.id}__${nt.id}__${asp.name}`;

          if (orb <= maxOrb) {
            const existing = activeMap.get(key);
            if (!existing) {
              activeMap.set(key, {
                transitId: tp.id,
                transitName: tp.name,
                transitSymbol: tp.symbol,
                transitSign: tp.sign,
                transitIsRetro: tp.isRetro,
                transitActivatedHouse: getNatalHouseForLongitude(tp.long, chart),
                targetId: nt.id,
                targetName: nt.name,
                targetSymbol: nt.symbol,
                targetSign: nt.sign,
                targetHouse: nt.house,
                aspectName: asp.name,
                aspectSymbol: asp.symbol,
                aspectNature: asp.nature,
                harmony: asp.harmony,
                startOffsetDays: d,
                endOffsetDays: d,
                startDate: probeDate,
                endDate: probeDate,
                exactDate: probeDate,
                minOrb: orb
              });
            } else {
              existing.endOffsetDays = d;
              existing.endDate = probeDate;
              if (orb < existing.minOrb) {
                existing.minOrb = orb;
                existing.exactDate = probeDate;
                existing.transitSign = tp.sign;
                existing.transitIsRetro = tp.isRetro;
              }
            }
          } else if (activeMap.has(key)) {
            completedWindows.push(activeMap.get(key));
            activeMap.delete(key);
          }
        }
      }
    }
  }

  // Flush remaining active windows
  for (const win of activeMap.values()) {
    completedWindows.push(win);
  }

  // Classify each window into timing horizon & sort chronologically by exactDate
  return completedWindows
    .map((w) => {
      const peakDays = Math.round((w.exactDate.getTime() - baseMs) / 86400000);
      let horizon = '6-12m';
      if (peakDays <= 90) horizon = '1-3m';
      else if (peakDays <= 180) horizon = '3-6m';
      else if (peakDays <= 365) horizon = '6-12m';
      else if (peakDays <= 730) horizon = '12-24m';
      else horizon = '3-5y';

      return {
        ...w,
        peakDays,
        horizon,
        exactYear: w.exactDate.getFullYear(),
        startDateStr: formatDateTR(w.startDate),
        endDateStr: formatDateTR(w.endDate),
        exactDateStr: formatDateTR(w.exactDate),
        periodLabel:
          w.startDate.getTime() === w.endDate.getTime()
            ? formatDateTR(w.startDate)
            : w.startDate.getMonth() === w.endDate.getMonth() && w.startDate.getFullYear() === w.endDate.getFullYear()
            ? `${w.startDate.getDate()}–${w.endDate.getDate()} ${MONTHS_TR[w.endDate.getMonth()]} ${w.endDate.getFullYear()}`
            : `${formatDateTR(w.startDate)} – ${formatDateTR(w.endDate)}`
      };
    })
    .sort((a, b) => a.exactDate.getTime() - b.exactDate.getTime());
}

// Extended Years 2-5 Slow Planet Scanner (Jupiter, Saturn, Uranus, Neptune, Pluto, North Node)
export function scanExtendedSlowTransits(chart, { startDay = 731, endDay = 1825, startDate = new Date() } = {}) {
  if (!chart?.planets) return [];

  const tz = chart.meta?.tz ?? 3;
  const unk = !!chart.meta?.birthTimeUnknown;

  const targets = chart.planets
    .filter((p) => ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'northNode'].includes(p.id))
    .map((p) => ({
      id: p.id,
      name: p.name,
      symbol: p.symbol,
      longitude: p.longitude,
      sign: p.sign,
      house: p.house
    }));

  if (!unk && chart.angles) {
    targets.push(
      { id: 'asc', name: 'Yükselen (ASC)', symbol: 'Asc', longitude: chart.angles.ascendant.longitude, sign: chart.angles.ascendant.sign, house: 1 },
      { id: 'dsc', name: 'Alçalan (DSC)', symbol: 'Dsc', longitude: chart.angles.descendant.longitude, sign: chart.angles.descendant.sign, house: 7 },
      { id: 'mc', name: 'Tepe Noktası (MC)', symbol: 'MC', longitude: chart.angles.midheaven.longitude, sign: chart.angles.midheaven.sign, house: 10 },
      { id: 'ic', name: 'Dip Noktası (IC)', symbol: 'IC', longitude: chart.angles.imumCoeli.longitude, sign: chart.angles.imumCoeli.sign, house: 4 }
    );
  }

  const slowIds = new Set(['jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'northNode']);
  const activeMap = new Map();
  const completed = [];
  const baseMs = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate(), 12, 0, 0).getTime();

  for (let d = startDay; d <= endDay; d += 5) {
    const probeDate = new Date(baseMs + d * 86400000);
    const sky = calculateSkyPositions(probeDate, tz);

    for (const tp of sky.planets) {
      if (!slowIds.has(tp.id)) continue;
      for (const nt of targets) {
        const diff = angularDiff(tp.long, nt.longitude);
        for (const asp of ASPECT_DEFS) {
          const orb = Math.abs(diff - asp.angle);
          const key = `${tp.id}__${nt.id}__${asp.name}`;
          if (orb <= 2.4) {
            const existing = activeMap.get(key);
            if (!existing) {
              activeMap.set(key, {
                transitId: tp.id,
                transitName: tp.name,
                transitSymbol: tp.symbol,
                transitSign: tp.sign,
                transitIsRetro: tp.isRetro,
                transitActivatedHouse: getNatalHouseForLongitude(tp.long, chart),
                targetId: nt.id,
                targetName: nt.name,
                targetSymbol: nt.symbol,
                targetSign: nt.sign,
                targetHouse: nt.house,
                aspectName: asp.name,
                aspectSymbol: asp.symbol,
                aspectNature: asp.nature,
                harmony: asp.harmony,
                startDate: probeDate,
                endDate: probeDate,
                exactDate: probeDate,
                minOrb: orb
              });
            } else {
              existing.endDate = probeDate;
              if (orb < existing.minOrb) {
                existing.minOrb = orb;
                existing.exactDate = probeDate;
                existing.transitSign = tp.sign;
                existing.transitIsRetro = tp.isRetro;
              }
            }
          } else if (activeMap.has(key)) {
            completed.push(activeMap.get(key));
            activeMap.delete(key);
          }
        }
      }
    }
  }

  for (const w of activeMap.values()) completed.push(w);

  return completed
    .map((w) => {
      const peakDays = Math.round((w.exactDate.getTime() - baseMs) / 86400000);
      return {
        ...w,
        peakDays,
        horizon: '3-5y',
        exactYear: w.exactDate.getFullYear(),
        startDateStr: formatDateTR(w.startDate),
        endDateStr: formatDateTR(w.endDate),
        exactDateStr: formatDateTR(w.exactDate),
        periodLabel:
          w.startDate.getMonth() === w.endDate.getMonth() && w.startDate.getFullYear() === w.endDate.getFullYear()
            ? `${w.startDate.getDate()}–${w.endDate.getDate()} ${MONTHS_TR[w.endDate.getMonth()]} ${w.endDate.getFullYear()}`
            : `${formatDateTR(w.startDate)} – ${formatDateTR(w.endDate)}`
      };
    })
    .sort((a, b) => a.exactDate.getTime() - b.exactDate.getTime());
}

// ============================================================================
// 4. HOUSE TRANSIT INGRESSES (When Jupiter, Saturn, Mars, Venus enter key houses)
// ============================================================================
export function scanHouseTransits(chart, { daysAhead = 365, startDate = new Date() } = {}) {
  if (!chart || chart.meta?.birthTimeUnknown || !chart.houses) return [];

  const tz = chart.meta?.tz ?? 3;
  const keyPlanets = ['jupiter', 'saturn', 'mars', 'venus', 'mercury'];
  const baseMs = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate(), 12, 0, 0).getTime();

  const segments = [];
  const currentByPlanet = {};

  for (let d = 0; d <= daysAhead; d += 3) {
    const probeDate = new Date(baseMs + d * 86400000);
    const sky = calculateSkyPositions(probeDate, tz);

    for (const tp of sky.planets) {
      if (!keyPlanets.includes(tp.id)) continue;
      const houseNum = getNatalHouseForLongitude(tp.long, chart);
      const cur = currentByPlanet[tp.id];
      if (!cur || cur.house !== houseNum) {
        if (cur) segments.push(cur);
        currentByPlanet[tp.id] = {
          planetId: tp.id,
          planetName: tp.name,
          planetSymbol: tp.symbol,
          house: houseNum,
          sign: tp.sign,
          startDate: probeDate,
          endDate: probeDate
        };
      } else {
        cur.endDate = probeDate;
      }
    }
  }

  for (const seg of Object.values(currentByPlanet)) {
    segments.push(seg);
  }

  return segments.map((s) => ({
    ...s,
    startDateStr: formatDateTR(s.startDate),
    endDateStr: formatDateTR(s.endDate)
  }));
}

// Master Context Builder for AI Astrologer
export function buildFullAstrologicalContext(chart, now = new Date()) {
  if (!chart) return null;

  const unk = !!chart.meta?.birthTimeUnknown;
  const currentSky = calculateSkyPositions(now, chart.meta?.tz ?? 3);
  const currentPlanets = currentSky.planets.map((p) => ({
    ...p,
    activatedHouse: getNatalHouseForLongitude(p.long, chart)
  }));

  const houseRulers = {};
  for (let h = 1; h <= 12; h++) {
    houseRulers[h] = resolveHouseRuler(chart, h);
  }

  // Compute future windows over 24 months (all planets) + years 2-5 (slow outer planets)
  const windows24m = scanFutureTransitWindows(chart, { daysAhead: 730, startDate: now });
  const windows3_5y = scanExtendedSlowTransits(chart, { startDay: 731, endDay: 1825, startDate: now });
  const allFutureWindows = [...windows24m, ...windows3_5y];
  const houseTransits = scanHouseTransits(chart, { daysAhead: 365, startDate: now });
  const progressions = calculateSecondaryProgressions(chart, now);

  const curYear = now.getFullYear();
  const [bY, bM, bD] = (chart.meta?.birthDateISO || '1996-12-14').split('-').map(Number);
  const thisYearsBday = new Date(curYear, bM - 1, bD);
  const srYear = now >= thisYearsBday ? curYear : curYear - 1;
  const activeSolarReturn = calculateSolarReturn(chart, srYear);
  const nextSolarReturn = calculateSolarReturn(chart, srYear + 1);
  const solarReturnsByYear = {
    [srYear]: activeSolarReturn,
    [srYear + 1]: nextSolarReturn,
    [srYear + 2]: calculateSolarReturn(chart, srYear + 2),
    [srYear + 3]: calculateSolarReturn(chart, srYear + 3),
    [srYear + 4]: calculateSolarReturn(chart, srYear + 4)
  };

  return {
    now,
    nowFormatted: formatDateTR(now),
    birthTimeUnknown: unk,
    currentPlanets,
    houseRulers,
    allFutureWindows,
    windows24m,
    windows3_5y,
    houseTransits,
    progressions,
    activeSolarReturn,
    nextSolarReturn,
    solarReturnsByYear
  };
}
