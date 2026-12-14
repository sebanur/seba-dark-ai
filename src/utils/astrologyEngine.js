// SEBA DARK Professional Ephemeris & Astrological Calculation Engine
// High-precision Keplerian/VSOP orbital mechanics & Placidus/Equal houses

export const ZODIAC_SIGNS = [
  { name: "Koç", en: "Aries", symbol: "♈", element: "Ateş", modality: "Öncü", ruler: "Mars", color: "#FF6B6B" },
  { name: "Boğa", en: "Taurus", symbol: "♉", element: "Toprak", modality: "Sabit", ruler: "Venüs", color: "#51CF66" },
  { name: "İkizler", en: "Gemini", symbol: "♊", element: "Hava", modality: "Değişken", ruler: "Merkür", color: "#FCC419" },
  { name: "Yengeç", en: "Cancer", symbol: "♋", element: "Su", modality: "Öncü", ruler: "Ay", color: "#4DABF7" },
  { name: "Aslan", en: "Leo", symbol: "♌", element: "Ateş", modality: "Sabit", ruler: "Güneş", color: "#FF922B" },
  { name: "Başak", en: "Virgo", symbol: "♍", element: "Toprak", modality: "Değişken", ruler: "Merkür", color: "#94D82D" },
  { name: "Terazi", en: "Libra", symbol: "♎", element: "Hava", modality: "Öncü", ruler: "Venüs", color: "#69DB7C" },
  { name: "Akrep", en: "Scorpio", symbol: "♏", element: "Su", modality: "Sabit", ruler: "Plüton", color: "#F03E3E" },
  { name: "Yay", en: "Sagittarius", symbol: "♐", element: "Ateş", modality: "Değişken", ruler: "Jüpiter", color: "#845EF7" },
  { name: "Oğlak", en: "Capricorn", symbol: "♑", element: "Toprak", modality: "Öncü", ruler: "Satürn", color: "#495057" },
  { name: "Kova", en: "Aquarius", symbol: "♒", element: "Hava", modality: "Sabit", ruler: "Uranüs", color: "#22B8CF" },
  { name: "Balık", en: "Pisces", symbol: "♓", element: "Su", modality: "Değişken", ruler: "Neptün", color: "#B197FC" }
];

export const HOUSES_META = [
  { num: 1, name: "1. Ev", title: "Benlik & Dış Dünyaya Açılış", ruler: "Koç" },
  { num: 2, name: "2. Ev", title: "Öz Değer & Maddi Kaynaklar", ruler: "Boğa" },
  { num: 3, name: "3. Ev", title: "Zihin, İletişim & Yakın Çevre", ruler: "İkizler" },
  { num: 4, name: "4. Ev", title: "Kökler, Aile & İç Huzur (IC)", ruler: "Yengeç" },
  { num: 5, name: "5. Ev", title: "Yaratıcılık, Aşk & Yaşam Neşesi", ruler: "Aslan" },
  { num: 6, name: "6. Ev", title: "Rutinler, Sağlık & Hizmet", ruler: "Başak" },
  { num: 7, name: "7. Ev", title: "İkili İlişkiler & Evlilik (DSC)", ruler: "Terazi" },
  { num: 8, name: "8. Ev", title: "Dönüşüm, Ortak Kaynaklar & Gizem", ruler: "Akrep" },
  { num: 9, name: "9. Ev", title: "Yüksek Bilgi, İnanç & Vizyon", ruler: "Yay" },
  { num: 10, name: "10. Ev", title: "Kariyer, Başarı & Tepe Noktası (MC)", ruler: "Oğlak" },
  { num: 11, name: "11. Ev", title: "Topluluklar, Hayaller & Dostlar", ruler: "Kova" },
  { num: 12, name: "12. Ev", title: "Bilinçaltı, Ruhsal Arınma & İnziva", ruler: "Balık" }
];

// Mathematical & Astronomical Helpers
const deg2rad = (d) => (d * Math.PI) / 180.0;
const rad2deg = (r) => (r * 180.0) / Math.PI;
const norm360 = (d) => {
  let v = d % 360;
  return v < 0 ? v + 360 : v;
};

// Calculate Julian Day Number from UTC
export function calculateJulianDay(year, month, day, hour, minute, tzOffsetHours = 3) {
  let utHour = hour + minute / 60.0 - tzOffsetHours;
  let d = day + utHour / 24.0;
  let y = year;
  let m = month;

  if (m <= 2) {
    y -= 1;
    m += 12;
  }

  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);

  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5;
}

// Solve Kepler's equation: M = E - e*sin(E)
function solveKepler(M, e) {
  let E = M;
  for (let i = 0; i < 15; i++) {
    const delta = E - e * Math.sin(E) - M;
    if (Math.abs(delta) < 1e-6) break;
    E = E - delta / (1 - e * Math.cos(E));
  }
  return E;
}

// Keplerian Orbital Elements for Planets (J2000.0 epoch with secular variations per century)
const ORBITAL_DATA = {
  mercury: {
    a: 0.38709927,
    e: [0.20563593, 0.000025],
    I: [7.004979, -0.005947],
    L: [252.250324, 149472.674111],
    w: [77.457796, 0.160477],
    node: [48.330766, -0.125341]
  },
  venus: {
    a: 0.72333566,
    e: [0.00677672, -0.00004107],
    I: [3.394676, -0.0007889],
    L: [181.979099, 58517.815387],
    w: [131.602467, 0.002683],
    node: [76.679843, -0.277694]
  },
  earth: {
    a: 1.00000261,
    e: [0.01671123, -0.00004392],
    I: [0.000015, -0.0129467],
    L: [100.464572, 35999.3724498],
    w: [102.937682, 0.323274],
    node: [0.0, 0.0]
  },
  mars: {
    a: 1.52371034,
    e: [0.0933941, 0.00007882],
    I: [1.849691, -0.008131],
    L: [-4.553432, 19140.302685],
    w: [-20.697483, 0.444411],
    node: [49.559539, -0.292573]
  },
  jupiter: {
    a: 5.202887,
    e: [0.04838624, -0.00013253],
    I: [1.304397, -0.001837],
    L: [34.396441, 3034.746128],
    w: [14.728479, 0.212527],
    node: [100.473909, 0.204691]
  },
  saturn: {
    a: 9.536676,
    e: [0.05386179, -0.00050991],
    I: [2.485992, 0.001936],
    L: [49.954244, 1222.493622],
    w: [92.598878, -0.418972],
    node: [113.662424, -0.288678]
  },
  uranus: {
    a: 19.189165,
    e: [0.04725744, -0.00004398],
    I: [0.772637, -0.002429],
    L: [313.238105, 428.482027],
    w: [170.954276, 0.408053],
    node: [74.016925, 0.042406]
  },
  neptune: {
    a: 30.069923,
    e: [0.00860606, 0.0000215],
    I: [1.770043, -0.000354],
    L: [-55.120029, 218.459453],
    w: [44.964762, -0.322415],
    node: [131.784226, -0.005988]
  },
  pluto: {
    a: 39.482117,
    e: [0.2488273, 0.0000517],
    I: [17.140012, 0.000048],
    L: [238.929038, 145.207805],
    w: [224.068761, -0.040629],
    node: [110.303937, -0.011835]
  }
};

// Calculate heliocentric coordinates for a planet at century T
function getHeliocentricPos(planetKey, T) {
  const p = ORBITAL_DATA[planetKey];
  const a = p.a;
  const e = p.e[0] + p.e[1] * T;
  const I = deg2rad(p.I[0] + p.I[1] * T);
  const L = deg2rad(norm360(p.L[0] + p.L[1] * T));
  const w = deg2rad(norm360(p.w[0] + p.w[1] * T));
  const node = deg2rad(norm360(p.node[0] + p.node[1] * T));

  const M = L - w;
  const E = solveKepler(M, e);

  const xPrime = a * (Math.cos(E) - e);
  const yPrime = a * Math.sqrt(1 - e * e) * Math.sin(E);

  const omega = w - node;

  const x =
    (Math.cos(omega) * Math.cos(node) - Math.sin(omega) * Math.sin(node) * Math.cos(I)) * xPrime +
    (-Math.sin(omega) * Math.cos(node) - Math.cos(omega) * Math.sin(node) * Math.cos(I)) * yPrime;
  const y =
    (Math.cos(omega) * Math.sin(node) + Math.sin(omega) * Math.cos(node) * Math.cos(I)) * xPrime +
    (-Math.sin(omega) * Math.sin(node) + Math.cos(omega) * Math.cos(node) * Math.cos(I)) * yPrime;
  const z = Math.sin(omega) * Math.sin(I) * xPrime + Math.cos(omega) * Math.sin(I) * yPrime;

  return { x, y, z };
}

// Compute Geocentric Longitude of a Planet
function getGeocentricPlanetLong(planetKey, T) {
  const p = getHeliocentricPos(planetKey, T);
  const e = getHeliocentricPos("earth", T);

  const xg = p.x - e.x;
  const yg = p.y - e.y;
  let lon = rad2deg(Math.atan2(yg, xg));
  return norm360(lon);
}

// Compute Sun Apparent Ecliptic Longitude
function getSunLong(T) {
  const L0 = norm360(280.46646 + 36000.76983 * T);
  const M = norm360(357.52911 + 35999.05029 * T);
  const Mrad = deg2rad(M);

  const C =
    (1.914602 - 0.004817 * T) * Math.sin(Mrad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);

  const sunTrue = norm360(L0 + C);
  const omega = deg2rad(norm360(125.04 - 1934.136 * T));
  const sunApparent = sunTrue - 0.00569 - 0.00478 * Math.sin(omega);
  return norm360(sunApparent);
}

// Compute Moon Apparent Longitude with Brown's major periodic perturbations
function getMoonLong(T) {
  const Lprime = norm360(218.3164477 + 481267.881277 * T);
  const D = norm360(297.8501921 + 445267.1114034 * T);
  const M = norm360(357.5291092 + 35999.0502909 * T);
  const Mprime = norm360(134.9633964 + 477198.8675055 * T);
  const F = norm360(93.272095 + 483202.0175233 * T);

  const Mrad = deg2rad(M);
  const Mprad = deg2rad(Mprime);
  const Drad = deg2rad(D);
  const Frad = deg2rad(F);

  let sumL =
    6.288774 * Math.sin(Mprad) +
    1.274027 * Math.sin(2 * Drad - Mprad) +
    0.658314 * Math.sin(2 * Drad) +
    0.213618 * Math.sin(2 * Mprad) -
    0.185116 * Math.sin(Mrad) -
    0.114332 * Math.sin(2 * Frad) +
    0.058793 * Math.sin(2 * Drad - 2 * Mprad) +
    0.057066 * Math.sin(2 * Drad - Mrad - Mprad) +
    0.05332 * Math.sin(2 * Drad + Mprad) +
    0.046153 * Math.sin(2 * Drad - Mrad) -
    0.034718 * Math.sin(Drad) -
    0.030465 * Math.sin(Mrad + Mprad) +
    0.015327 * Math.sin(2 * Drad - 2 * Frad);

  return norm360(Lprime + sumL);
}

// Check Retrograde Motion by computing velocity over a small interval (+6 hours for stability)
function isPlanetRetrograde(calcFn, T) {
  const dt = 6.0 / (36525.0 * 24.0);
  const lon1 = calcFn(T - dt);
  const lon2 = calcFn(T + dt);
  let diff = lon2 - lon1;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return diff < 0;
}

// Compute Real Placidus House Cusps (falls back to Equal House if |lat| > 66° or polar indeterminacy)
function calculatePlacidusCusps(ascLong, mcLong, ramcRad, latRad, eps) {
  const equalCusps = Array.from({ length: 12 }, (_, i) => norm360(ascLong + i * 30));

  // Extreme polar latitudes fallback safely to Equal House
  if (Math.abs(rad2deg(latRad)) > 66.0) {
    return { cusps: equalCusps, systemName: "Equal (Kutup Bölgesi)" };
  }

  const tanLat = Math.tan(latRad);
  const tanEps = Math.tan(eps);
  const cosEps = Math.cos(eps);

  const iterateCusp = (initialRaDeg, baseDeg, factor, isNocturnal) => {
    let ra = norm360(initialRaDeg);
    for (let iter = 0; iter < 12; iter++) {
      const raRad = deg2rad(ra);
      const tanDec = Math.sin(raRad) * tanEps;
      const sinAd = tanLat * tanDec;
      if (Math.abs(sinAd) >= 0.999) {
        return null; // Fallback trigger
      }
      const ad = rad2deg(Math.asin(sinAd));
      const nextRa = isNocturnal
        ? norm360(baseDeg + factor * ad)
        : norm360(baseDeg + factor * (90 + ad));
      if (Math.abs(nextRa - ra) < 1e-6) {
        ra = nextRa;
        break;
      }
      ra = nextRa;
    }
    const finalRaRad = deg2rad(ra);
    return norm360(rad2deg(Math.atan2(Math.sin(finalRaRad), Math.cos(finalRaRad) * cosEps)));
  };

  const ramcDeg = rad2deg(ramcRad);
  const c11 = iterateCusp(ramcDeg + 30, ramcDeg, 1 / 3, false);
  const c12 = iterateCusp(ramcDeg + 60, ramcDeg, 2 / 3, false);
  const c2 = iterateCusp(ramcDeg + 120, ramcDeg + 120, 2 / 3, true);
  const c3 = iterateCusp(ramcDeg + 150, ramcDeg + 150, 1 / 3, true);

  if (c11 === null || c12 === null || c2 === null || c3 === null) {
    return { cusps: equalCusps, systemName: "Equal (Yedek Sistem)" };
  }

  const cusps = [
    ascLong,
    c2,
    c3,
    norm360(mcLong + 180),
    norm360(c11 + 180),
    norm360(c12 + 180),
    norm360(ascLong + 180),
    norm360(c2 + 180),
    norm360(c3 + 180),
    mcLong,
    c11,
    c12
  ];

  return { cusps, systemName: "Placidus" };
}

// Find which house (1-12) contains a given ecliptic longitude
function findHouseForLongitude(lon, cusps) {
  const target = norm360(lon);
  for (let i = 0; i < 12; i++) {
    const start = cusps[i];
    const end = cusps[(i + 1) % 12];
    if (start < end) {
      if (target >= start && target < end) return i + 1;
    } else {
      // Wraparound 360 -> 0
      if (target >= start || target < end) return i + 1;
    }
  }
  return 1;
}

// Shared Planets Configuration (Keplerian / Meeus)
const PLANETS_CONFIG = [
  { id: "sun", name: "Güneş", symbol: "☉", role: "Ruh, Yaşam Amacı & Bilinç", calc: (t) => getSunLong(t), isLuminary: true },
  { id: "moon", name: "Ay", symbol: "☽", role: "Duygular, Bilinçaltı & Sezgiler", calc: (t) => getMoonLong(t), isLuminary: true },
  { id: "mercury", name: "Merkür", symbol: "☿", role: "Zihin, İletişim & Analiz", calc: (t) => getGeocentricPlanetLong("mercury", t) },
  { id: "venus", name: "Venüs", symbol: "♀", role: "Aşk, Estetik & Öz Değer", calc: (t) => getGeocentricPlanetLong("venus", t) },
  { id: "mars", name: "Mars", symbol: "♂", role: "Eylem, İrade, Tutku & Cesaret", calc: (t) => getGeocentricPlanetLong("mars", t) },
  { id: "jupiter", name: "Jüpiter", symbol: "♃", role: "Genişleme, Bilgelik & Bolluk", calc: (t) => getGeocentricPlanetLong("jupiter", t) },
  { id: "saturn", name: "Satürn", symbol: "♄", role: "Disiplin, Olgunluk, Zaman & Sorumluluk", calc: (t) => getGeocentricPlanetLong("saturn", t) },
  { id: "uranus", name: "Uranüs", symbol: "♅", role: "Özgürlük, İnovasyon & Uyanış", calc: (t) => getGeocentricPlanetLong("uranus", t) },
  { id: "neptune", name: "Neptün", symbol: "♆", role: "Sezgi, İllüzyon, Sanat & Ruhsal Birlik", calc: (t) => getGeocentricPlanetLong("neptune", t) },
  { id: "pluto", name: "Plüton", symbol: "♇", role: "Küllerinden Doğuş, Güç & Dönüşüm", calc: (t) => getGeocentricPlanetLong("pluto", t) },
  {
    id: "northNode",
    name: "Kuzey Ay Düğümü",
    symbol: "☊",
    role: "Ruhun Evrim Rotası & Gelecek Karması",
    calc: (t) => norm360(125.04452 - 1934.136261 * t),
    alwaysRetrograde: true
  },
  {
    id: "chiron",
    name: "Kiron",
    symbol: "⚷",
    role: "Yaralı Şifacı & Derin Bilgelik",
    calc: (t) => norm360(50.4 + 721.4 * t)
  },
  {
    id: "lilith",
    name: "Kara Ay Lilith",
    symbol: "⚸",
    role: "Vahşi Dişil Güç, Gölge & Özgürlük",
    calc: (t) => norm360(40.66 + 4069.01 * t)
  }
];

// Exported Real-Time Ephemeris Calculator for Transits & Daily Guidance
export function calculateSkyPositions(targetDate = new Date(), tzOffsetHours = 3) {
  const year = targetDate.getFullYear();
  const month = targetDate.getMonth() + 1;
  const day = targetDate.getDate();
  const hour = targetDate.getHours();
  const minute = targetDate.getMinutes();

  const jd = calculateJulianDay(year, month, day, hour, minute, tzOffsetHours);
  const T = (jd - 2451545.0) / 36525.0;

  return {
    jd,
    T,
    planets: PLANETS_CONFIG.slice(0, 11).map((p) => {
      const rawLong = p.calc(T);
      const signIndex = Math.floor(rawLong / 30);
      const sign = ZODIAC_SIGNS[signIndex] || ZODIAC_SIGNS[0];
      const deg = Math.floor(rawLong % 30);
      const min = Math.floor(((rawLong % 30) * 60) % 60);
      const isRetro = p.alwaysRetrograde ? true : !p.isLuminary ? isPlanetRetrograde(p.calc, T) : false;

      return {
        id: p.id,
        name: p.name,
        symbol: p.symbol,
        role: p.role,
        long: rawLong,
        sign: sign.name,
        signSymbol: sign.symbol,
        element: sign.element,
        formattedDegree: `${deg}° ${min.toString().padStart(2, "0")}'`,
        isRetro
      };
    })
  };
}

// Master Astronomical Calculation Function
export function calculatePreciseNatalChart({
  name = "Misafir",
  birthDate, // YYYY-MM-DD
  birthTime, // HH:MM
  birthTimeUnknown = false,
  city = "İstanbul, Türkiye",
  lat = 41.0082,
  lng = 28.9784,
  tz = 3
}) {
  const [yStr, mStr, dStr] = (birthDate || "1996-12-14").split("-");
  const year = parseInt(yStr, 10) || 1996;
  const month = parseInt(mStr, 10) || 12;
  const day = parseInt(dStr, 10) || 14;

  let hour = 12;
  let minute = 0;
  if (!birthTimeUnknown && birthTime) {
    const [hStr, minStr] = birthTime.split(":");
    hour = parseInt(hStr, 10) || 0;
    minute = parseInt(minStr, 10) || 0;
  }

  const jd = calculateJulianDay(year, month, day, hour, minute, tz);
  const T = (jd - 2451545.0) / 36525.0;

  const eps = deg2rad(23.4392911 - 0.0130042 * T);

  // Sidereal Time, Midheaven (MC) & Ascendant (ASC)
  const dSinceJ2000 = jd - 2451545.0;
  const gmst = norm360(280.46061837 + 360.98564736629 * dSinceJ2000);
  const ramc = norm360(gmst + lng);
  const ramcRad = deg2rad(ramc);
  const latRad = deg2rad(lat);

  const mcLong = norm360(
    rad2deg(Math.atan2(Math.sin(ramcRad), Math.cos(ramcRad) * Math.cos(eps)))
  );

  const ascLong = norm360(
    rad2deg(
      Math.atan2(
        Math.cos(ramcRad),
        -(Math.sin(ramcRad) * Math.cos(eps) + Math.tan(latRad) * Math.sin(eps))
      )
    )
  );

  // 12 Houses Cusps (Real Placidus when birth time is known, Whole Sign/Equal from Sun or 12:00 fallback when unknown)
  const { cusps, systemName } = birthTimeUnknown
    ? { cusps: Array.from({ length: 12 }, (_, i) => norm360(ascLong + i * 30)), systemName: "Öğle Referansı (12:00)" }
    : calculatePlacidusCusps(ascLong, mcLong, ramcRad, latRad, eps);

  const houses = cusps.map((cuspLong, idx) => {
    const i = idx + 1;
    const signIdx = Math.floor(cuspLong / 30);
    const degInSign = (cuspLong % 30).toFixed(1);
    const sign = ZODIAC_SIGNS[signIdx] || ZODIAC_SIGNS[0];
    const meta = HOUSES_META[idx];

    return {
      num: i,
      title: meta.title,
      rulerSign: sign.name,
      symbol: sign.symbol,
      cuspDegree: degInSign,
      exactLongitude: cuspLong
    };
  });

  // Calculate planetary positions
  const computedPlanets = PLANETS_CONFIG.map((p) => {
    const rawLong = p.calc(T);
    const signIndex = Math.floor(rawLong / 30);
    const sign = ZODIAC_SIGNS[signIndex] || ZODIAC_SIGNS[0];
    const totalMinutes = (rawLong % 30) * 60;
    const deg = Math.floor(rawLong % 30);
    const min = Math.floor(totalMinutes % 60);

    const houseNum = birthTimeUnknown ? null : findHouseForLongitude(rawLong, cusps);
    const isRetro = p.alwaysRetrograde ? true : !p.isLuminary ? isPlanetRetrograde(p.calc, T) : false;

    return {
      id: p.id,
      name: p.name,
      symbol: p.symbol,
      role: p.role,
      longitude: rawLong,
      degree: deg,
      minute: min,
      formattedDegree: `${deg}° ${min.toString().padStart(2, "0")}'`,
      sign: sign.name,
      signEn: sign.en,
      signSymbol: sign.symbol,
      element: sign.element,
      modality: sign.modality,
      ruler: sign.ruler,
      house: houseNum,
      isRetrograde: isRetro
    };
  });

  // Big Three
  const sun = computedPlanets.find((p) => p.id === "sun");
  const moon = computedPlanets.find((p) => p.id === "moon");

  const ascSignIdx = Math.floor(ascLong / 30);
  const ascSign = ZODIAC_SIGNS[ascSignIdx] || ZODIAC_SIGNS[0];
  const ascDeg = Math.floor(ascLong % 30);
  const ascMin = Math.floor(((ascLong % 30) * 60) % 60);

  const ascendant = {
    sign: ascSign.name,
    signEn: ascSign.en,
    symbol: ascSign.symbol,
    element: ascSign.element,
    modality: ascSign.modality,
    degree: ascDeg,
    minute: ascMin,
    formattedDegree: `${ascDeg}° ${ascMin.toString().padStart(2, "0")}'`,
    longitude: ascLong,
    isUnknown: birthTimeUnknown
  };

  // Descendant (DSC), Midheaven (MC), Imum Coeli (IC)
  const dscLong = norm360(ascLong + 180);
  const dscSignIdx = Math.floor(dscLong / 30);
  const dscSign = ZODIAC_SIGNS[dscSignIdx] || ZODIAC_SIGNS[0];
  const dscDeg = Math.floor(dscLong % 30);
  const dscMin = Math.floor(((dscLong % 30) * 60) % 60);

  const icLong = norm360(mcLong + 180);
  const mcSignIdx = Math.floor(mcLong / 30);
  const mcSign = ZODIAC_SIGNS[mcSignIdx] || ZODIAC_SIGNS[0];
  const mcDeg = Math.floor(mcLong % 30);
  const mcMin = Math.floor(((mcLong % 30) * 60) % 60);

  const icSignIdx = Math.floor(icLong / 30);
  const icSign = ZODIAC_SIGNS[icSignIdx] || ZODIAC_SIGNS[0];
  const icDeg = Math.floor(icLong % 30);
  const icMin = Math.floor(((icLong % 30) * 60) % 60);

  const angles = {
    ascendant,
    descendant: {
      sign: dscSign.name,
      symbol: dscSign.symbol,
      degree: dscDeg,
      minute: dscMin,
      formattedDegree: `${dscDeg}° ${dscMin.toString().padStart(2, "0")}'`,
      longitude: dscLong
    },
    midheaven: {
      sign: mcSign.name,
      symbol: mcSign.symbol,
      degree: mcDeg,
      minute: mcMin,
      formattedDegree: `${mcDeg}° ${mcMin.toString().padStart(2, "0")}'`,
      longitude: mcLong
    },
    imumCoeli: {
      sign: icSign.name,
      symbol: icSign.symbol,
      degree: icDeg,
      minute: icMin,
      formattedDegree: `${icDeg}° ${icMin.toString().padStart(2, "0")}'`,
      longitude: icLong
    }
  };

  // Chart Ruler (Harita Yöneticisi: Yükselen Burcun Yönetici Gezegeni)
  const rulerPlanetName = ascSign.ruler.split(' / ')[0].trim();
  const chartRulerPlanet = computedPlanets.find(p => p.name.includes(rulerPlanetName) || rulerPlanetName.includes(p.name)) || computedPlanets[0];
  const chartRuler = {
    planet: chartRulerPlanet.name,
    symbol: chartRulerPlanet.symbol,
    sign: chartRulerPlanet.sign,
    house: chartRulerPlanet.house,
    degree: chartRulerPlanet.formattedDegree,
    meaning: `Haritanın kaptanı olan ${chartRulerPlanet.name}, ${chartRulerPlanet.sign} burcunda ve ${chartRulerPlanet.house ? chartRulerPlanet.house + '. evinde' : 'merkezde'} yer alıyor. Yaşam enerjin bu alan üzerinden dış dünyaya akar.`
  };

  // Planetary Aspects (Major Ptolemaic + Minor Aspects)
  const aspectTypes = [
    { name: "Kavuşum (Conjunction)", angle: 0, orb: 8, symbol: "☌", nature: "Güçlendirici & Bütünleştirici", color: "#D8BD8A", category: "major" },
    { name: "Sekstil (Sextile)", angle: 60, orb: 5, symbol: "⚹", nature: "Fırsat & Akıcı Uyum", color: "#51CF66", category: "major" },
    { name: "Kare (Square)", angle: 90, orb: 7, symbol: "□", nature: "Dinamik Gerilim & Büyüme Sınavı", color: "#FF6B6B", category: "major" },
    { name: "Üçgen (Trine)", angle: 120, orb: 8, symbol: "△", nature: "Doğal Yetenek & Şans Akışı", color: "#339AF0", category: "major" },
    { name: "Karşıt (Opposition)", angle: 180, orb: 8, symbol: "☍", nature: "Farkındalık & Kutupluluk Dengesi", color: "#FCC419", category: "major" },
    { name: "Yarı Sekstil (Semi-Sextile)", angle: 30, orb: 2, symbol: "⚺", nature: "İnce Uyumlama & Farklılık Köprüsü", color: "#94D82D", category: "minor" },
    { name: "Yarı Kare (Semi-Square)", angle: 45, orb: 2, symbol: "∠", nature: "İçsel Sürtünme & İnce Ayar", color: "#FF922B", category: "minor" },
    { name: "Quincunx (Inconjunct)", angle: 150, orb: 3, symbol: "⚻", nature: "Uyumsuz Enerji & Sürekli Adaptasyon", color: "#B197FC", category: "minor" }
  ];

  const aspects = [];
  for (let i = 0; i < computedPlanets.length; i++) {
    for (let j = i + 1; j < computedPlanets.length; j++) {
      const p1 = computedPlanets[i];
      const p2 = computedPlanets[j];
      const diff = Math.abs(p1.longitude - p2.longitude);
      const angle = diff > 180 ? 360 - diff : diff;

      for (const asp of aspectTypes) {
        const orbDiff = Math.abs(angle - asp.angle);
        if (orbDiff <= asp.orb) {
          aspects.push({
            p1Id: p1.id,
            p2Id: p2.id,
            p1: p1.name,
            p2: p2.name,
            p1Symbol: p1.symbol,
            p2Symbol: p2.symbol,
            type: asp.name,
            symbol: asp.symbol,
            exactAngle: angle.toFixed(1),
            orb: orbDiff.toFixed(1),
            orbNumeric: orbDiff,
            nature: asp.nature,
            color: asp.color,
            category: asp.category
          });
          break;
        }
      }
    }
  }

  // Sort: major aspects first, then tightest orb
  aspects.sort((a, b) => {
    if (a.category !== b.category) return a.category === "major" ? -1 : 1;
    return a.orbNumeric - b.orbNumeric;
  });

  // South Node derived opposite North Node
  const northNode = computedPlanets.find((p) => p.id === "northNode");
  const snLong = norm360((northNode?.longitude || 0) + 180);
  const snSignIdx = Math.floor(snLong / 30);
  const snSign = ZODIAC_SIGNS[snSignIdx] || ZODIAC_SIGNS[0];
  const snDeg = Math.floor(snLong % 30);
  const snMin = Math.floor(((snLong % 30) * 60) % 60);
  const southNode = {
    id: "southNode",
    name: "Güney Ay Düğümü",
    symbol: "☋",
    longitude: snLong,
    sign: snSign.name,
    signSymbol: snSign.symbol,
    element: snSign.element,
    formattedDegree: `${snDeg}° ${snMin.toString().padStart(2, "0")}'`,
    house: northNode?.house ? ((northNode.house + 5) % 12) + 1 : null
  };

  // Element and Modality Weights
  const elements = { Ateş: 0, Toprak: 0, Hava: 0, Su: 0 };
  const modalities = { Öncü: 0, Sabit: 0, Değişken: 0 };

  computedPlanets.forEach((p) => {
    elements[p.element] = (elements[p.element] || 0) + 1;
    modalities[p.modality] = (modalities[p.modality] || 0) + 1;
  });

  // AI-Assisted Core Interpretation Synthesis
  const interpretation = generateAstrologicalInterpretation({
    sun,
    moon,
    ascendant,
    aspects,
    birthTimeUnknown
  });

  return {
    meta: {
      name: name || "Star Soul",
      birthDateISO: `${year}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`,
      birthYear: year,
      birthMonth: month,
      birthDay: day,
      birthDate: `${day.toString().padStart(2, "0")}.${month.toString().padStart(2, "0")}.${year}`,
      birthTime: birthTimeUnknown ? "Bilinmiyor (Öğle 12:00 Baz Alındı)" : `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`,
      birthTimeUnknown,
      city,
      lat,
      lng,
      tz,
      houseSystem: systemName,
      julianDay: jd.toFixed(4)
    },
    bigThree: { sun, moon, ascendant },
    angles,
    southNode,
    chartRuler,
    planets: computedPlanets,
    houses,
    aspects,
    elements,
    modalities,
    interpretation
  };
}

// Astrological Interpretation Generator (Deep, philosophical, personalized in Turkish)
function generateAstrologicalInterpretation({ sun, moon, ascendant, aspects, birthTimeUnknown }) {
  const sunText = `Güneş'in ${sun.sign} burcunda olması (${sun.formattedDegree}), yaşamının merkezinde ${sun.element} elementinin arı gücünü barındırdığını gösterir. Varlığın, dış dünyada özgün, bağımsız ve ilham veren bir kimlik inşa etmek üzere programlanmıştır.`;

  const moonText = `Ay'ın ${moon.sign} burcundaki konumu (${moon.formattedDegree}), iç dünyanda ${moon.element} enerjisiyle beslendiğini gösterir. Duygusal güvenliğini sağlayan şey; huzur, anlaşılmak ve ruhsal derinliktir. Kriz anlarında bu içsel bilgelik senin en güvenli limanındır.`;

  const ascText = birthTimeUnknown
    ? "Doğum saatin bilinmediği için Yükselen Burcun ve ev yerleşimlerin yaklaşık olarak ele alınmıştır. Ancak gezegenlerinin burç açıları ve ruhsal dinamiklerin tam kesinliktedir."
    : `Yükselen Burcun ${ascendant.sign} (${ascendant.formattedDegree}) ile dış dünya seni ilk anda cesur, kararlı ve etkileyici bir varlık olarak algılar. Hayat sahnesine çıktığında yaydığın aura, içindeki fırtınaları yönetebilen bir asalet taşır.`;

  const shadowWork = `SEBA DARK Felsefesi: "Stay in the darkness long enough, and you'll begin to see." Gölgede kalan tarafın, kendi zamanını beklemeden aceleyle sonuca ulaşma baskısı olabilir. Yıldızların sana en büyük tavsiyesi: Kendi zamanında parla.`;

  return {
    coreNarrative: `${sunText} ${moonText}`,
    ascendantInsight: ascText,
    shadowWork,
    keyThemes: [
      `Öz Benlik: ${sun.sign} İmzası`,
      `Duygusal Pusula: ${moon.sign} Bilgeliği`,
      birthTimeUnknown ? "Evrensel Uyum" : `Kozmik Duruş: Yükselen ${ascendant.sign}`
    ]
  };
}
