// SEBA DARK Personalized Life Journey & Astrological Cycles Engine

export function calculatePersonalJourney(birthDateStr = "1996-12-14", userChart = null, numerologyData = null) {
  const [bYearRaw, bMonthRaw, bDayRaw] = (birthDateStr || "1996-12-14").split('-').map(Number);
  const bYear = bYearRaw || 1996;
  const bMonth = bMonthRaw || 12;
  const bDay = bDayRaw || 14;
  const birthDate = new Date(bYear, bMonth - 1, bDay);
  const now = new Date();

  // Calculate age
  let ageYears = now.getFullYear() - birthDate.getFullYear();
  let ageMonths = now.getMonth() - birthDate.getMonth();
  if (ageMonths < 0 || (ageMonths === 0 && now.getDate() < birthDate.getDate())) {
    ageYears--;
    ageMonths = (ageMonths + 12) % 12;
  }

  // Extract natal planet signatures if userChart is available
  const natalJupiter = userChart?.planets?.find((p) => p.id === 'jupiter');
  const natalSaturn = userChart?.planets?.find((p) => p.id === 'saturn');
  const natalUranus = userChart?.planets?.find((p) => p.id === 'uranus');
  const natalChiron = userChart?.planets?.find((p) => p.id === 'chiron');
  const natalNode = userChart?.planets?.find((p) => p.id === 'northNode');

  const formatPlacement = (planet) => {
    if (!planet) return null;
    return `${planet.sign} (${planet.formattedDegree}${planet.house ? `, ${planet.house}. Ev` : ''})`;
  };

  // Define Planetary Cycle Milestones
  const cycleDefinitions = [
    {
      id: 'first-jupiter',
      targetAge: 12,
      yearsSpan: `${bYear} – ${bYear + 12}`,
      title: 'İlk Jüpiter Dönüşü',
      stage: 'Keşif ve Temel İnşa',
      ageRange: '0 – 12 Yaş',
      astrologicalTheme: 'Jüpiter 1. Turunu Tamamlar (12 Yaş)',
      natalPlacement: formatPlacement(natalJupiter),
      symbol: '♃',
      description: 'Dünyayı ilk kez kendi gözlerinle anlama, temel ahlak, merak ve çocukluktan ilk bilinçli bireye geçiş evresi.',
      advice: 'Bu yıllarda atılan merak tohumları yetişkinlikteki en büyük tutkularının kökünü oluşturur.'
    },
    {
      id: 'saturn-opposition',
      targetAge: 14,
      yearsSpan: `${bYear + 12} – ${bYear + 17}`,
      title: 'Satürn Karşıtlığı',
      stage: 'Ergenlik & Bireyselleşme',
      ageRange: '13 – 17 Yaş',
      astrologicalTheme: 'Satürn Natal Satürn’e Karşıt Açı Yapar (14-15 Yaş)',
      natalPlacement: formatPlacement(natalSaturn),
      symbol: '♄',
      description: 'Otoriteyle ilk yüzleşme, aileden ayrı bir kimlik arayışı ve sınırları test etme süreci.',
      advice: 'İçsel isyanların ardındaki gerçek arzunu keşfetme zamanı.'
    },
    {
      id: 'nodal-reversal',
      targetAge: 19,
      yearsSpan: `${bYear + 18} – ${bYear + 22}`,
      title: 'Düğümler Döngüsü & Yetişkinliğe Giriş',
      stage: 'Kendini Arama ve Yol Ayrımı',
      ageRange: '18 – 22 Yaş',
      astrologicalTheme: 'Ay Düğümleri Ters Döngüsü & Satürn Karesi (18-21 Yaş)',
      natalPlacement: formatPlacement(natalNode),
      symbol: '☊',
      description: 'Eğitim ve kariyer başlangıcı, ilk büyük bağımsızlık kararları ve geleceğin mesleki rotasını çizme arayışı.',
      advice: 'Hangi yolun gerçekten sana ait olduğunu hissettiğin ilk kozmik viraj.'
    },
    {
      id: 'second-jupiter',
      targetAge: 24,
      yearsSpan: `${bYear + 23} – ${bYear + 27}`,
      title: 'İkinci Jüpiter Genişlemesi',
      stage: 'Ufukları Genişletme & Deneyim',
      ageRange: '23 – 27 Yaş',
      astrologicalTheme: 'Jüpiter 2. Döngüsü (24 Yaş)',
      natalPlacement: formatPlacement(natalJupiter),
      symbol: '♃',
      description: 'İş dünyasına adım atma, seyahatler, yeni insanlarla tanışma ve özgüvenin güçlenmesi.',
      advice: 'Fırsatları cesaretle karşıla ama temel disiplini elden bırakma.'
    },
    {
      id: 'saturn-return',
      targetAge: 29,
      yearsSpan: `${bYear + 28} – ${bYear + 31}`,
      title: 'Büyük Satürn Dönüşü (Saturn Return)',
      stage: 'Dönüşüm ve Hakiki Güçlenme',
      ageRange: '28 – 31 Yaş',
      astrologicalTheme: 'Satürn Doğum Anındaki Tam Derecesine Döner (28.5–30 Yaş)',
      natalPlacement: formatPlacement(natalSaturn),
      symbol: '♄',
      isMajorTurningPoint: true,
      description: 'Hayatının en kritik mimari dönemi. Çocuksu beklentilerin sona erdiği, gerçekçi sorumlulukların alındığı, kariyer ve ilişkilerde kalıcı temellerin atıldığı eşik.',
      advice: 'SEBA DARK felsefesi: Kendi zamanında parla. Satürn sana ceza vermez; sana sarsılmaz bir kale inşa ettirir.'
    },
    {
      id: 'third-jupiter',
      targetAge: 36,
      yearsSpan: `${bYear + 32} – ${bYear + 38}`,
      title: 'Üçüncü Jüpiter Döngüsü',
      stage: 'Uzmanlık ve Toplumsal Tanınma',
      ageRange: '32 – 38 Yaş',
      astrologicalTheme: 'Jüpiter 3. Döngüsü (36 Yaş)',
      natalPlacement: formatPlacement(natalJupiter),
      symbol: '♃',
      description: 'Mesleki alanda otorite kazanma, maddi bereketin somutlaşması ve topluma değer katma dönemi.',
      advice: 'Kazanılan tecrübeyi başkalarına mentorluk ederek büyütme zamanı.'
    },
    {
      id: 'uranus-opposition',
      targetAge: 42,
      yearsSpan: `${bYear + 39} – ${bYear + 45}`,
      title: 'Uranüs Karşıtlığı',
      stage: 'Orta Yaş Uyanışı & Otantik Özgürlük',
      ageRange: '39 – 45 Yaş',
      astrologicalTheme: 'Transit Uranüs Natal Uranüs’e Karşıt Açı Yapar (40-42 Yaş)',
      natalPlacement: formatPlacement(natalUranus),
      symbol: '♅',
      description: 'Ruhsal devrim. "Ben hayatımı başkalarının beklentilerine göre mi yaşadım?" sorusunun yanıtlandığı, kalıpların kırıldığı ikinci gençlik uyanışı.',
      advice: 'Kendi hakikatine sadık kalmaktan asla korkma.'
    },
    {
      id: 'chiron-return',
      targetAge: 50,
      yearsSpan: `${bYear + 48} – ${bYear + 52}`,
      title: 'Kiron Dönüşü',
      stage: 'Ruhsal Şifalanma & Bilgelik',
      ageRange: '48 – 52 Yaş',
      astrologicalTheme: 'Kiron 50 Yıllık Turunu Tamamlar (50-51 Yaş)',
      natalPlacement: formatPlacement(natalChiron),
      symbol: '⚷',
      description: 'Geçmiş yaraların bilgeliğe dönüştüğü, içsel barışın sağlandığı ve ruhsal bütünlüğe ulaşılan kutsal kapı.',
      advice: 'Yaraların senin en parlak ışığın haline gelir.'
    },
    {
      id: 'second-saturn-return',
      targetAge: 59,
      yearsSpan: `${bYear + 56}+`,
      title: 'İkinci Satürn Dönüşü',
      stage: 'Ustalık, Miras ve Yaşamın Zirvesi',
      ageRange: '58+ Yaş',
      astrologicalTheme: 'Satürn 2. Turunu Tamamlar (58-60 Yaş)',
      natalPlacement: formatPlacement(natalSaturn),
      symbol: '♄',
      description: 'Hayatın hasat dönemi. Geride bırakılacak manevi ve maddi mirasın planlanması, sarsılmaz içsel huzur.',
      advice: 'Zamanın ötesine geçen bir bilgelikle parılda.'
    }
  ];

  // Tag each phase as past, current, or future
  const timeline = cycleDefinitions.map((cycle) => {
    let status = 'future';
    let isCurrent = false;

    if (ageYears >= cycle.targetAge + 3) {
      status = 'past';
    } else if (ageYears >= cycle.targetAge - 2 && ageYears <= cycle.targetAge + 3) {
      status = 'current';
      isCurrent = true;
    } else {
      status = 'future';
    }

    return {
      ...cycle,
      status,
      isCurrent
    };
  });

  // Find closest active or upcoming cycle if user is between defined milestones
  const activeCycle =
    timeline.find((c) => c.isCurrent) ||
    timeline.find((c) => c.status === 'future') ||
    timeline[timeline.length - 1];

  const activePinnacle = numerologyData?.pinnacles?.find((p) => p.isActive) || null;

  return {
    birthYear: bYear,
    currentAgeYears: ageYears,
    currentAgeMonths: ageMonths,
    formattedAge: `${ageYears} Yaş ${ageMonths} Ay`,
    activeCycle,
    activePinnacle,
    timeline
  };
}
