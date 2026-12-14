// SEBA DARK Real-Time Planetary Transit Engine
// Powered by Keplerian Ephemeris from astrologyEngine.js
import { calculateSkyPositions, ZODIAC_SIGNS } from './astrologyEngine.js';

const PLANET_THEMES = {
  sun: 'Canlılık, Hedefler & Öz Bilinç',
  moon: 'Duygusal İklim & Günlük Ritim',
  mercury: 'Zihin, İletişim & İçsel Düşünce',
  venus: 'Aşk, Değer & Sosyal İlişkiler',
  mars: 'Eylem, Motivasyon & Tutku',
  jupiter: 'Büyüme, Felsefe & Şans',
  saturn: 'Disiplin, Olgunluk & Sınırlar',
  uranus: 'Uyanış & Beklenmedik Gelişmeler',
  neptune: 'Sezgi, İllüzyon & Sanat',
  pluto: 'Kolektif Dönüşüm & Küllerinden Doğuş',
  northNode: 'Kolektif Evrim & Karmik Yönelim'
};

const TRANSIT_ASPECT_TYPES = [
  { name: 'Kavuşum', angle: 0, orb: 3.0, symbol: '☌', quality: 'yoğun odak ve başlangıç' },
  { name: 'Sekstil', angle: 60, orb: 2.5, symbol: '⚹', quality: 'akıcı fırsat ve uyum' },
  { name: 'Kare', angle: 90, orb: 3.0, symbol: '□', quality: 'harekete geçirici gerilim' },
  { name: 'Üçgen', angle: 120, orb: 3.0, symbol: '△', quality: 'doğal destek ve ilham' },
  { name: 'Karşıt', angle: 180, orb: 3.0, symbol: '☍', quality: 'farkındalık ve denge arayışı' }
];

function computeUpcomingCelestialEvents(targetDate) {
  const events = [];
  const checkDate = new Date(targetDate.getTime());
  let prevPhase = null;
  let prevSunSign = null;

  for (let dayOffset = 0; dayOffset <= 45 && events.length < 4; dayOffset++) {
    const d = new Date(checkDate.getTime() + dayOffset * 86400000);
    const sky = calculateSkyPositions(d, 3);
    const sun = sky.planets[0];
    const moon = sky.planets[1];
    const diff = (moon.long - sun.long + 360) % 360;

    if (prevPhase !== null) {
      // Detect New Moon crossing (350 -> 10)
      if (prevPhase > 300 && diff < 60) {
        events.push({
          date: d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
          title: `${sun.sign} Yeniayı`,
          type: 'Yeniay',
          impact: `${sun.sign} temalarında yeni niyetler, tohum atma ve içsel başlangıç.`
        });
      }
      // Detect Full Moon crossing (< 180 -> >= 180)
      if (prevPhase < 180 && diff >= 180) {
        events.push({
          date: d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
          title: `${moon.sign} Dolunayı`,
          type: 'Dolunay',
          impact: `${moon.sign} – ${sun.sign} ekseninde duygusal netleşme, hasat ve farkındalık.`
        });
      }
    }

    if (prevSunSign !== null && sun.sign !== prevSunSign && dayOffset > 0) {
      events.push({
        date: d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
        title: `Güneş ${sun.sign} Burcuna Geçiyor`,
        type: 'Burç Geçişi',
        impact: `Kolektif enerjide ${sun.element} elementinin yükseldiği yeni 30 günlük dönem.`
      });
    }

    prevPhase = diff;
    prevSunSign = sun.sign;
  }

  return events;
}

export function calculateCurrentTransits(userChart = null, targetDate = new Date()) {
  const sky = calculateSkyPositions(targetDate, 3);
  const houses = userChart?.houses || [];
  const hasKnownHouses = userChart?.bigThree?.ascendant && !userChart.bigThree.ascendant.isUnknown;

  const findHouseForTransit = (lon) => {
    if (!hasKnownHouses || houses.length !== 12) {
      const sunSignLon = userChart?.bigThree?.sun?.longitude || 0;
      const sunHouseStart = Math.floor(sunSignLon / 30) * 30;
      return Math.floor(((lon - sunHouseStart + 360) % 360) / 30) + 1;
    }
    for (let i = 0; i < 12; i++) {
      const start = houses[i].exactLongitude;
      const end = houses[(i + 1) % 12].exactLongitude;
      if (start < end) {
        if (lon >= start && lon < end) return i + 1;
      } else {
        if (lon >= start || lon < end) return i + 1;
      }
    }
    return 1;
  };

  const currentPlanets = sky.planets.map((p) => ({
    ...p,
    theme: PLANET_THEMES[p.id] || p.role,
    activatedHouse: findHouseForTransit(p.long)
  }));

  const sunTransit = currentPlanets[0];
  const moonTransit = currentPlanets[1];
  const mercuryTransit = currentPlanets[2];

  // Calculate exact Lunar Phase & Illumination
  const diffSunMoon = (moonTransit.long - sunTransit.long + 360) % 360;
  const illumPct = Math.round(((1 - Math.cos((diffSunMoon * Math.PI) / 180)) / 2) * 100);
  const moonIllumination = `%${illumPct}`;

  let moonPhase = 'Hilal';
  if (diffSunMoon < 22.5 || diffSunMoon >= 337.5) moonPhase = 'Yeniay';
  else if (diffSunMoon < 67.5) moonPhase = 'Hilal (Büyüyen)';
  else if (diffSunMoon < 112.5) moonPhase = 'İlk Dördün';
  else if (diffSunMoon < 157.5) moonPhase = 'Şişkin Ay';
  else if (diffSunMoon < 202.5) moonPhase = 'Dolunay';
  else if (diffSunMoon < 247.5) moonPhase = 'Küçülen Dolunay';
  else if (diffSunMoon < 292.5) moonPhase = 'Son Dördün';
  else moonPhase = 'Balsamik Ay';

  // Compute Real Transit-to-Natal Aspects
  const transitAspects = [];
  if (userChart?.planets?.length) {
    const natalTargets = userChart.planets.slice(0, 7); // Sun..Saturn
    const transitMovers = currentPlanets.slice(0, 7);

    transitMovers.forEach((tp) => {
      natalTargets.forEach((np) => {
        const diff = Math.abs(tp.long - np.longitude);
        const angle = diff > 180 ? 360 - diff : diff;
        for (const asp of TRANSIT_ASPECT_TYPES) {
          const orbDiff = Math.abs(angle - asp.angle);
          if (orbDiff <= asp.orb) {
            transitAspects.push({
              transitPlanet: tp.name,
              transitSymbol: tp.symbol,
              natalPlanet: np.name,
              natalSymbol: np.symbol,
              aspectName: asp.name,
              aspectSymbol: asp.symbol,
              orb: orbDiff.toFixed(1),
              quality: asp.quality,
              isHarmonious: asp.angle === 60 || asp.angle === 120 || asp.angle === 0
            });
            break;
          }
        }
      });
    });

    transitAspects.sort((a, b) => parseFloat(a.orb) - parseFloat(b.orb));
  }

  // Retrograde planets count for dynamic cosmic weather
  const retroPlanets = currentPlanets.filter((p) => p.id !== 'northNode' && p.isRetro);
  const retroNote = retroPlanets.length > 0
    ? `Gökyüzünde ${retroPlanets.map((r) => r.name).join(', ')} retro konumda; geçmiş konuları gözden geçirmek ve içsel netlik kazanmak için ideal.`
    : 'Kişisel ve sosyal gezegenlerin direkt hareketi ileriye dönük somut adımları destekliyor.';

  const harmoniousCount = transitAspects.filter((a) => a.isHarmonious).length;
  const rhythmScore = Math.min(96, Math.max(62, 74 + harmoniousCount * 4 - (mercuryTransit.isRetro ? 4 : 0)));

  const generalForecast = {
    headline: `${moonTransit.sign} Ayı & ${sunTransit.sign} Güneşi Altında İçsel Odak`,
    summary: `Bugün Ay ${moonTransit.sign} burcunda (${moonPhase}, ${moonIllumination}) duygusal ritmi ${moonTransit.element} elementine taşırken, Güneş ${sunTransit.sign} burcunda iradeyi ve hedefleri aydınlatıyor. ${retroNote}`,
    rhythmScore
  };

  const upcomingEvents = computeUpcomingCelestialEvents(targetDate);

  return {
    dateFormatted: targetDate.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
    moonPhase,
    moonIllumination,
    currentPlanets,
    transitAspects: transitAspects.slice(0, 8),
    retrogradePlanets: retroPlanets,
    generalForecast,
    upcomingEvents
  };
}
