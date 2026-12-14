// SEBA DARK Unified Personal Analysis Engine (Astrology + Numerology + AI Synthesis)
// Grounded synthesis of verified mathematical outputs from both independent systems

export function generateUnifiedAnalysis(userChart, numerologyData, transitsData) {
  if (!userChart || !numerologyData) return null;

  const sun = userChart.bigThree?.sun;
  const moon = userChart.bigThree?.moon;
  const asc = userChart.bigThree?.ascendant;

  const lifePath = numerologyData.lifePath;
  const expression = numerologyData.nameNumbers?.expression;
  const soulUrge = numerologyData.nameNumbers?.soulUrge;
  const personality = numerologyData.nameNumbers?.personality;
  const personalYear = numerologyData.cycles?.personalYear;

  // 1. Life Path & Sun Sign Synthesis (Öz Benlik & Kader Rotası)
  const lifePathSunSynergy = synthesizeLifePathAndSun(lifePath, sun);

  // 2. Soul Urge & Moon Sign Synthesis (İçsel Arzular & Bilinçaltı)
  const soulUrgeMoonSynergy = synthesizeSoulUrgeAndMoon(soulUrge, moon);

  // 3. Personality Number & Ascendant Synthesis (Dış Dünya & Aura)
  const personalityAscSynergy = synthesizePersonalityAndAsc(personality, asc);

  // 4. Personal Year Cycle & Major Astrological Transits (Kozmik Zamanlama)
  const cycleTransitSynergy = synthesizeCycleAndTransits(personalYear, transitsData, userChart);

  // 5. Recurring Symbolic Themes (Veriye Dayalı Ortak Temalar)
  const recurringThemes = findRecurringThemes(userChart, numerologyData);

  // 6. Contradictions & Creative Tensions (Veriye Dayalı Zıtlıklar)
  const creativeTensions = findCreativeTensions(userChart, numerologyData);

  // 7. Personalized Reflection Questions
  const reflectionQuestions = generateReflectionQuestions(userChart, numerologyData);

  // 8. Grounded Self-Development Actions
  const actionSuggestions = generateActionSuggestions(userChart, numerologyData, transitsData);

  // 9. Unified Executive Summary
  const executiveSummary = buildExecutiveSummary(userChart, numerologyData, transitsData);

  return {
    executiveSummary,
    lifePathSunSynergy,
    soulUrgeMoonSynergy,
    personalityAscSynergy,
    cycleTransitSynergy,
    recurringThemes,
    creativeTensions,
    reflectionQuestions,
    actionSuggestions
  };
}

function buildExecutiveSummary(userChart, numerologyData, transitsData) {
  const sun = userChart.bigThree?.sun;
  const moon = userChart.bigThree?.moon;
  const asc = userChart.bigThree?.ascendant;
  const lp = numerologyData.lifePath;
  const py = numerologyData.cycles?.personalYear;
  const mc = userChart.angles?.midheaven;
  const transitMoon = transitsData?.currentPlanets?.[1];

  return `Güneş ${sun?.sign}, Ay ${moon?.sign}${asc?.isUnknown ? '' : ` ve Yükselen ${asc?.sign}`} ekseninle şekillenen astrolojik doğan; Hayat Yolu ${lp?.value} (${lp?.meta?.title}) frekansıyla birleşerek seni ${lp?.meta?.keywords?.slice(0, 2).join(' ve ').toLowerCase()} yolunda derinleştiriyor. ${mc ? `Tepe Noktan (MC) ${mc.sign} burcunda toplumsal izini belirlerken, ` : ''}şu an içinden geçtiğin ${py?.value}. Kişisel Yıl (${py?.title}) döngüsü${transitMoon ? ` ve bugün ${transitMoon.sign} burcundaki Ay transiti` : ''} sana kendi ritminde olgunlaşma çağrısı yapıyor.`;
}

// 1. Life Path & Sun Sign
function synthesizeLifePathAndSun(lifePath, sun) {
  const lpVal = lifePath.value;
  const sunSign = sun.sign;
  const sunElement = sun.element;

  return {
    title: `Hayat Yolu ${lpVal} ve Güneş ${sunSign} Sentezi`,
    headline: `Kader Rotası (${lifePath.meta.title}) ile Yaşam Özünün (${sunSign}) Dansı`,
    analysis: `Güneş'in ${sunSign} burcunda olması ruhunun özünü ve var olma enerjini ${sunElement} elementinin nitelikleriyle şekillendirirken, Hayat Yolu ${lpVal} sayısı sana bu enerjiyi ${lifePath.meta.keywords.slice(0, 3).join(', ')} temalarıyla dünyaya yansıtman gerektiğini gösterir. Bu iki sistem birbirini tamamlar: Astrolojik Güneş senin "kim" olduğunu fısıldar; numerolojik Hayat Yolu ise bu benlikle "hangi tepeye tırmanacağını" tayin eder.`,
    synergyNote: `Güneş'in parlamak istediği alan olan ${sun.house ? sun.house + '. ev' : 'bilinç alanı'}, Hayat Yolu ${lpVal}'in getirdiği ${lifePath.meta.archetype} arketipiyle güçlü bir rezonans içindedir.`
  };
}

// 2. Soul Urge & Moon Sign
function synthesizeSoulUrgeAndMoon(soulUrge, moon) {
  const suVal = soulUrge ? soulUrge.value : null;
  const moonSign = moon.sign;
  const moonElement = moon.element;

  if (!suVal) {
    return {
      title: `Ay ${moonSign} ve İçsel Dünyan`,
      headline: `Bilinçaltı Güvenlik ve Duygusal Pusula`,
      analysis: `Ay'ın ${moonSign} burcunda olması (${moonElement} elementi), duygusal dinginliğini ve içsel tatminini sağlayan anahtardır. Tam isim bilgisi girildiğinde Ruh Güdüsü sayısı da bu duygusal matrise eklenecektir.`
    };
  }

  return {
    title: `Ruh Güdüsü ${suVal} ve Ay ${moonSign} Uyumu`,
    headline: `Gizli Arzuların ve Duygusal İhtiyaçların Derin Anatomisi`,
    analysis: `Ay ${moonSign} bilinçdışı tepkilerini ve duygusal sığınağını simgelerken, Ruh Güdüsü ${suVal} içindeki en samimi ve gizli kalp arzusunu açığa çıkarır. Kalbin ${soulUrge.meta.keywords[0]} ve ${soulUrge.meta.keywords[1]} ile beslenmek ister; Ay ${moonSign} ise bunu ${moonElement} doğasına uygun, huzurlu bir ortamda yaşamaya ihtiyaç duyar.`,
    synergyNote: `Duygusal kriz anlarında seni şifalandıracak şey, Ay ${moonSign}'ın sezgisel ritmi ile Ruh Güdüsü ${suVal}'in "${soulUrge.meta.spiritualAdvice}" rehberliğini birleştirmendir.`
  };
}

// 3. Personality Number & Ascendant
function synthesizePersonalityAndAsc(personality, asc) {
  const persVal = personality ? personality.value : null;
  const ascSign = asc.sign;

  if (!persVal) {
    return {
      title: asc.isUnknown ? `Dış Dünyaya Açılan Kozmik Aura` : `Yükselen Burcun: ${ascSign}`,
      headline: `Dış Dünyaya Açılan Kozmik Masken ve Auran`,
      analysis: asc.isUnknown
        ? `Doğum saatin bilinmediği için Yükselen burç yaklaşık ele alınmıştır. Tam ismin girildiğinde numerolojik Kişilik Sayın dış algı dengeni netleştirir.`
        : `Yükselen ${ascSign}, insanların seni ilk gördüklerinde algıladıkları auradır. Tam ismin girildiğinde numerolojik Kişilik Sayın ile dış algı dengen tam netlik kazanacaktır.`
    };
  }

  if (asc.isUnknown) {
    return {
      title: `Kişilik Sayısı ${persVal} (${personality.meta.title}) Aurası`,
      headline: `Sosyal Vitrinde Yaydığın Numerolojik Manyetizma`,
      analysis: `Doğum saatin bilinmediği için Yükselen burç yerine isminin sessiz harflerinden gelen Kişilik Sayısı ${persVal} dış dünyadaki ilk izlenimini aydınlatır. İnsanlar sende ${personality.meta.keywords.slice(0, 3).join(', ')} niteliklerini hemen hisseder.`,
      synergyNote: `İç benliğin ile dışarıya yansıttığın bu görüntü arasındaki samimiyet arttıkça çekim gücün de güçlenir.`
    };
  }

  return {
    title: `Kişilik Sayısı ${persVal} ve Yükselen ${ascSign} Aurası`,
    headline: `İnsanların Seni Nasıl Algıladığı ve Dış Dünyadaki Manyetizman`,
    analysis: `Yükselen ${ascSign} ile odaya girdiğinde yaydığın ilk astrolojik frekans, numerolojideki ${persVal} sayısının ${personality.meta.keywords.slice(0, 3).join(', ')} titreşimiyle birleşiyor. İnsanlar senin duruşunda hem ${ascSign}'ın ${asc.element} enerjisini hem de ${persVal} sayısının ${personality.meta.title} ağırlığını hissederler.`,
    synergyNote: `İç benliğin ile dışarıya yansıttığın bu görüntü arasındaki uyum ne kadar samimi olursa, etrafına yaydığın çekim gücü o kadar kusursuzlaşır.`
  };
}

// 4. Personal Year Cycle & Major Astrological Transits
function synthesizeCycleAndTransits(personalYear, transitsData, userChart) {
  const pyVal = personalYear ? personalYear.value : 1;
  const pyTheme = personalYear ? personalYear.theme : '';
  const pyTitle = personalYear ? personalYear.title : '';
  const saturnTransit = transitsData?.currentPlanets?.find((p) => p.id === 'saturn');
  const jupiterTransit = transitsData?.currentPlanets?.find((p) => p.id === 'jupiter');

  return {
    title: `Kişisel Yıl ${pyVal} (${pyTitle}) ve Canlı Transit Senkronu`,
    headline: `Zamanlamanın İki Büyük Pusulası: Gezegenler & Sayı Döngüleri`,
    analysis: `Numerolojide ${pyVal}. Kişisel Yıl döngüsündesin (${pyTheme}). Bu tema, şu an gökyüzünde ${saturnTransit ? `haritanın ${saturnTransit.activatedHouse}. evinde ilerleyen Satürn (${saturnTransit.sign})` : 'Satürn'} ve ${jupiterTransit ? `${jupiterTransit.activatedHouse}. evini genişleten Jüpiter (${jupiterTransit.sign})` : 'Jüpiter'} transitleriyle doğrudan konuşuyor. Astroloji hangi yaşam alanlarının tetiklendiğini gösterirken, Kişisel Yıl bu sınavların hangi temel tavırla karşılanması gerektiğini bildirir.`,
    cosmicRhythm: `SEBA DARK ilkesi: "Shine in your own time." ${pyVal}. Kişisel Yılının ritmini ${saturnTransit ? saturnTransit.activatedHouse + '. ev sorumluluklarınla' : 'güncel transitlerle'} hizaladığında hayatla savaşmaz, onunla birlikte akarsın.`
  };
}

// 5. Data-Driven Recurring Themes across Astrology + Numerology
function findRecurringThemes(userChart, numerologyData) {
  const sun = userChart.bigThree?.sun;
  const moon = userChart.bigThree?.moon;
  const elements = userChart.elements || {};
  const modalities = userChart.modalities || {};
  const lp = numerologyData.lifePath;
  const expr = numerologyData.nameNumbers?.expression;
  const soul = numerologyData.nameNumbers?.soulUrge;

  const dominantElement = Object.entries(elements).sort((a, b) => b[1] - a[1])[0]?.[0] || sun?.element;
  const dominantModality = Object.entries(modalities).sort((a, b) => b[1] - a[1])[0]?.[0] || sun?.modality;

  const themes = [];

  // Theme 1: Dominant Element & Life Path Element Resonance
  themes.push({
    title: `${dominantElement} Ağırlığı ve ${lp.value} Sayısının Ortak Rotası`,
    systems: `Astroloji (${dominantElement} Baskınlığı) + Numeroloji (Hayat Yolu ${lp.value})`,
    explanation: `Doğum haritanda ${elements[dominantElement] || 0} gezegenle ${dominantElement} elementi baskın çalışırken, Hayat Yolu ${lp.value} (${lp.meta.title}) seni ${lp.meta.keywords.slice(0, 2).join(' ve ').toLowerCase()} temasına çağırıyor. Her iki sistem de enerjini dağınıklık yerine ${lp.meta.archetype.toLowerCase()} ekseninde toplamanı onaylıyor.`
  });

  // Theme 2: Emotional / Intuitive Bridge (Moon + Soul Urge or Birthday)
  const innerNum = soul || numerologyData.birthday;
  themes.push({
    title: `Sezgisel Derinlik ve İçsel Pusula`,
    systems: `Astroloji (Ay ${moon?.sign}) + Numeroloji (${soul ? `Ruh Güdüsü ${soul.value}` : `Doğum Günü ${innerNum.value}`})`,
    explanation: `Ay'ın ${moon?.sign} burcundaki ${moon?.element} duyarlılığı, ${innerNum.value} sayısının "${innerNum.meta.title}" doğasıyla birleşiyor. Karar anlarında yalnızca dışsal verilerle değil, kalbinin sessiz sezgisiyle doğru yönü bulma kapasiten her iki sistemde de güçlü biçimde vurgulanıyor.`
  });

  // Theme 3: Modality & Expression / Saturn Structural Growth
  const saturn = userChart.planets?.find((p) => p.id === 'saturn');
  themes.push({
    title: `${dominantModality} Nitelik ve Kalıcı İnşa Gücü`,
    systems: `Astroloji (${dominantModality} Nitelik${saturn ? ` & Satürn ${saturn.sign}` : ''}) + Numeroloji (${expr ? `İfade ${expr.value}` : `Zirve Döngüsü`})`,
    explanation: `Haritandaki ${dominantModality} nitelik vurgusu${saturn ? ` ve ${saturn.sign} burcundaki Satürn disiplin alanın` : ''}, ${expr ? `İfade Sayısı ${expr.value}'in (${expr.meta.title})` : `numerolojik zirve haritanın`} işaret ettiği uzun vadeli ustalık ve sabırlı üretim çizgisiyle birebir örtüşüyor.`
  });

  return themes;
}

// 6. Data-Driven Creative Tensions / Contradictions
function findCreativeTensions(userChart, numerologyData) {
  const sun = userChart.bigThree?.sun;
  const moon = userChart.bigThree?.moon;
  const lp = numerologyData.lifePath;
  const py = numerologyData.cycles?.personalYear;
  const mainChallenge = numerologyData.challenges?.find((c) => c.isMain) || numerologyData.challenges?.[0];
  const hardAspect = userChart.aspects?.find((a) => a.type.includes('Kare') || a.type.includes('Karşıt'));

  const tensions = [];

  // Tension 1: Sun vs Moon Element or Hard Aspect vs Life Path
  if (sun?.element !== moon?.element) {
    tensions.push({
      polarity: `${sun?.sign} (${sun?.element}) İradesi vs. ${moon?.sign} (${moon?.element}) Duygusu`,
      astrologySide: `Güneş ${sun?.sign} dış dünyada ${sun?.element} dinamizmiyle ilerlemek isterken, Ay ${moon?.sign} iç dünyanda ${moon?.element} hassasiyeti arar.`,
      numerologySide: `Hayat Yolu ${lp.value} (${lp.meta.title}) senden "${lp.meta.challenges}" sınavını dengelemeni bekler.`,
      resolution: `İki zıt ihtiyacını birbirine rakip görmek yerine, Ay ${moon?.sign} ile içsel bataryanı doldurduktan sonra Güneş ${sun?.sign} cesaretinle sahneye çık.`
    });
  } else {
    tensions.push({
      polarity: `Yüksek ${sun?.element} Yoğunluğu vs. Denge Arayışı`,
      astrologySide: `Hem Güneş'in hem Ay'ın ${sun?.element} elementinde (${sun?.sign} & ${moon?.sign}) aynı frekansı katlayarak büyütüyor.`,
      numerologySide: `${mainChallenge ? `${mainChallenge.value}. Ana Meydan Okuma: ${mainChallenge.meaning}` : `Hayat Yolu ${lp.value} denge çağrısı.`}`,
      resolution: `Aynı elementin aşırılığına kapılmamak için hayatına bilinçli olarak topraklayıcı ve sakinleştirici rutinler ekle.`
    });
  }

  // Tension 2: Hard Aspect or Personal Year vs Natal Rhythm
  tensions.push({
    polarity: hardAspect
      ? `${hardAspect.p1} ${hardAspect.symbol} ${hardAspect.p2} Açısı vs. ${py?.value}. Kişisel Yıl`
      : `İçsel Tempo vs. ${py?.value}. Kişisel Yıl Talebi`,
    astrologySide: hardAspect
      ? `Haritandaki ${hardAspect.p1} – ${hardAspect.p2} ${hardAspect.type.split(' ')[0].toLowerCase()} açısı (${hardAspect.exactAngle}°) sende sürekli bir büyüme gerilimi üretir.`
      : `Haritanın doğal ritmi kendi zamanında olgunlaşmayı sever.`,
    numerologySide: `${py?.value}. Kişisel Yıl (${py?.title}) seni şu an "${py?.theme}" yönünde hareket etmeye çağırıyor.`,
    resolution: `Gerilimi erteleme veya aşırı tepkiye dönüştürmek yerine, küçük ve ölçülü günlük adımlarla yapıcı enerjiye çevir.`
  });

  return tensions;
}

// 7. Data-Driven Reflection Questions
function generateReflectionQuestions(userChart, numerologyData) {
  const lp = numerologyData.lifePath.value;
  const sunSign = userChart.bigThree?.sun?.sign;
  const moonSign = userChart.bigThree?.moon?.sign;
  const pyVal = numerologyData.cycles?.personalYear?.value;
  const mainChallenge = numerologyData.challenges?.find((c) => c.isMain);

  return [
    `Hayat Yolu ${lp} (${numerologyData.lifePath.meta.title}) senden özgün bir duruş beklerken, Güneş ${sunSign} özünü hangi alanda ortaya koymaktan çekiniyorsun?`,
    `Ay ${moonSign} burcunun duygusal ihtiyaçlarını bastırmadan, ${mainChallenge ? `${mainChallenge.value} numaralı ana meydan okumanı` : 'gölge yönlerini'} nasıl şefkatle dönüştürebilirsin?`,
    `${pyVal}. Kişisel Yıl döngünün getirdiği "${numerologyData.cycles?.personalYear?.title}" temasını hayatının hangi alanına davet etmeye hazırsın?`,
    `Geçmişin yüklerini bırakıp "kendi zamanında parlaman" için bugün hangi gereksiz beklentiyle vedalaşman gerekiyor?`
  ];
}

// 8. Grounded Self-Development Actions
function generateActionSuggestions(userChart, numerologyData, transitsData) {
  const moonSign = userChart.bigThree?.moon?.sign;
  const mc = userChart.angles?.midheaven;
  const py = numerologyData.cycles?.personalYear;
  const transitMoon = transitsData?.currentPlanets?.[1];

  return [
    {
      area: 'Zihinsel Netlik & Ritim',
      action: `${transitMoon ? `Bugün ${transitMoon.sign} burcundaki Ay ${transitMoon.activatedHouse}. evini aydınlatırken, ` : ''}önemli kararlarını Ay ${moonSign} iç sesini dinleyebileceğin sakin bir zaman diliminde al.`
    },
    {
      area: 'Kariyer & Yönelim',
      action: `Hayat Yolu ${numerologyData.lifePath.value} yeteneğini ${mc ? `${mc.sign} Tepe Noktanın (MC)` : 'kariyer hedeflerinin'} vizyonuyla hizala; ${py?.value}. Kişisel Yıl (${py?.title}) temasına uygun tek bir somut öncelik belirle.`
    },
    {
      area: 'Gölge Çalışması (Shadow Work)',
      action: `SEBA DARK ilkesi: "Karanlıkta yeterince uzun süre kalırsan, görmeye başlarsın." ${numerologyData.lifePath.meta.challenges} eğilimini bastırmak yerine fark edip dönüştür.`
    }
  ];
}
