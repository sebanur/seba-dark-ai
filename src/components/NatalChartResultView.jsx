import React, { useState, useMemo } from 'react';
import {
  Compass,
  ArrowLeft,
  Sparkles,
  Download,
  Bookmark,
  Check,
  Clock,
  MapPin,
  Calendar,
  Layers,
  ChevronDown,
  ChevronUp,
  ChevronsDownUp,
  ChevronsUpDown,
  Briefcase,
  Heart,
  Coins,
  Home,
  Award,
  Flame,
  Star,
  Orbit,
  Grid,
  GitBranch,
  History
} from 'lucide-react';
import { ZODIAC_SIGNS } from '../utils/astrologyEngine';
import { generateComprehensiveNatalReport } from '../utils/natalReportEngine';

const SECTION_ORDER = [
  { key: 'overview', icon: Compass },
  { key: 'personality', icon: Sparkles },
  { key: 'career', icon: Briefcase },
  { key: 'love', icon: Heart },
  { key: 'money', icon: Coins },
  { key: 'family', icon: Home },
  { key: 'talents', icon: Award },
  { key: 'challenges', icon: Flame },
  { key: 'purpose', icon: Star },
  { key: 'planets', icon: Orbit },
  { key: 'houses', icon: Grid },
  { key: 'aspects', icon: GitBranch },
  { key: 'cycles', icon: History },
  { key: 'synthesis', icon: Layers }
];

export default function NatalChartResultView({ chart, onReset, onNavigate, onSaveInsight }) {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [savedChart, setSavedChart] = useState(false);
  const [savedSectionKey, setSavedSectionKey] = useState(null);
  const [expandedSections, setExpandedSections] = useState({
    overview: true,
    personality: true,
    career: false,
    love: false,
    money: false,
    family: false,
    talents: false,
    challenges: false,
    purpose: false,
    planets: false,
    houses: false,
    aspects: false,
    cycles: false,
    synthesis: true
  });

  // Sub-filters inside Sections 10, 11, 12, 13
  const [selectedPlanetFilter, setSelectedPlanetFilter] = useState('all');
  const [houseFilter, setHouseFilter] = useState('all'); // 'all' | 'occupied' | 'empty'
  const [aspectFilter, setAspectFilter] = useState('all'); // 'all' | 'major' | 'minor'
  const [cycleFilter, setCycleFilter] = useState('all'); // 'all' | 'current' | 'past' | 'upcoming'

  const report = useMemo(() => generateComprehensiveNatalReport(chart), [chart]);

  if (!chart || !report) return null;

  const { meta, bigThree, angles, chartRuler, planets, houses, aspects, elements, modalities } = chart;
  const { sections } = report;
  const majorWheelAspects = aspects.filter((a) => a.category !== 'minor');

  const toggleSection = (key) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allExpanded = SECTION_ORDER.every(({ key }) => expandedSections[key]);
  const toggleAllSections = () => {
    const nextState = !allExpanded;
    const updated = {};
    SECTION_ORDER.forEach(({ key }) => {
      updated[key] = nextState;
    });
    setExpandedSections(updated);
  };

  const jumpToSection = (key) => {
    setExpandedSections((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      const el = document.getElementById(`natal-sec-${key}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSaveFullReport = () => {
    if (!onSaveInsight) return;
    onSaveInsight({
      id: `natal-full-${Date.now()}`,
      title: `${meta.name} Kapsamlı Doğum Haritası Raporu (☉ ${bigThree.sun.sign} • ☽ ${bigThree.moon.sign})`,
      category: 'Doğum Haritası',
      content: `${sections.overview.summary} ${sections.synthesis.paragraphs[0]}`,
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
    });
    setSavedChart(true);
    setTimeout(() => setSavedChart(false), 2500);
  };

  const handleSaveSection = (sec) => {
    if (!onSaveInsight) return;
    const bodyText = sec.paragraphs
      ? sec.paragraphs.slice(0, 2).join(' ')
      : sec.summary;
    onSaveInsight({
      id: `natal-${sec.id}-${Date.now()}`,
      title: `${meta.name} • ${sec.title}`,
      category: 'Doğum Haritası',
      content: `${sec.summary} ${bodyText}`,
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
    });
    setSavedSectionKey(sec.id);
    setTimeout(() => setSavedSectionKey(null), 2200);
  };

  const filteredHouses = sections.houses.items.filter((h) => {
    if (houseFilter === 'occupied') return !h.isEmpty;
    if (houseFilter === 'empty') return h.isEmpty;
    return true;
  });

  const filteredCycles = sections.cycles.cycles.filter((c) => {
    if (cycleFilter === 'all') return true;
    return c.status === cycleFilter;
  });

  const filteredPlanetsDetail = sections.planets.items.filter((p) => {
    if (selectedPlanetFilter === 'all') return true;
    return p.id === selectedPlanetFilter;
  });

  return (
    <div className="relative min-h-screen pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto space-y-8 animate-fadeIn">
      
      {/* Top Action Bar */}
      <div className="cosmic-card p-5 sm:p-6 rounded-2xl border border-starlight-gold/25 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <button
          onClick={onReset}
          className="btn-cosmic-ghost px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center gap-2 self-start md:self-auto"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Yeni Doğum Haritası Gir</span>
        </button>

        {/* User Identity Details */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-nebula-gray font-light">
          <div className="flex items-center gap-1.5 text-moonlight-ivory font-semibold">
            <span className="text-starlight-gold font-serif">✦</span>
            <span>{meta.name}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-starlight-gold/70" />
            <span>{meta.birthDate}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-starlight-gold/70" />
            <span>{meta.birthTime}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-starlight-gold/70" />
            <span>{meta.city}</span>
          </div>
        </div>

        {/* Save & Print Actions */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          {onSaveInsight && (
            <button
              onClick={handleSaveFullReport}
              className="btn-cosmic-ghost px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider font-medium flex items-center gap-1.5"
            >
              {savedChart ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Rapor Kaydedildi</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>Raporu Kaydet</span>
                </>
              )}
            </button>
          )}
          <button
            onClick={() => window.print()}
            className="btn-gold px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(216,189,138,0.25)]"
          >
            <Download className="w-3.5 h-3.5 text-obsidian" />
            <span>Yazdır / PDF</span>
          </button>
        </div>

      </div>

      {/* Big Three Hero Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* 1. Sun Sign */}
        <div className="cosmic-card p-6 rounded-2xl border border-starlight-gold/30 relative overflow-hidden group hover:border-starlight-gold/60 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono tracking-widest uppercase text-starlight-gold/90 font-medium">
              Güneş Burcu (Öz Benlik)
            </span>
            <span className="text-2xl text-starlight-gold font-serif font-bold">☉</span>
          </div>
          <div className="font-serif text-3xl text-moonlight-ivory">
            {bigThree.sun.sign}
          </div>
          <div className="text-xs font-mono text-starlight-gold mt-1">
            {bigThree.sun.formattedDegree}
          </div>
          <div className="pt-4 mt-4 border-t border-starlight-gold/15 text-xs text-nebula-gray flex items-center justify-between">
            <span>{bigThree.sun.element} Elementi • {bigThree.sun.modality}</span>
            <span>{bigThree.sun.house ? `${bigThree.sun.house}. Ev` : 'Öğle Konumu'}</span>
          </div>
        </div>

        {/* 2. Moon Sign */}
        <div className="cosmic-card p-6 rounded-2xl border border-starlight-gold/30 relative overflow-hidden group hover:border-starlight-gold/60 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono tracking-widest uppercase text-starlight-gold/90 font-medium">
              Ay Burcu (Bilinçaltı & Duygu)
            </span>
            <span className="text-2xl text-moonlight-ivory font-serif font-bold">☽</span>
          </div>
          <div className="font-serif text-3xl text-moonlight-ivory">
            {bigThree.moon.sign}
          </div>
          <div className="text-xs font-mono text-starlight-gold mt-1">
            {bigThree.moon.formattedDegree}
          </div>
          <div className="pt-4 mt-4 border-t border-starlight-gold/15 text-xs text-nebula-gray flex items-center justify-between">
            <span>{bigThree.moon.element} Elementi • {bigThree.moon.modality}</span>
            <span>{bigThree.moon.house ? `${bigThree.moon.house}. Ev` : 'Öğle Konumu'}</span>
          </div>
        </div>

        {/* 3. Ascendant Sign */}
        <div className="cosmic-card p-6 rounded-2xl border border-starlight-gold/30 relative overflow-hidden group hover:border-starlight-gold/60 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono tracking-widest uppercase text-starlight-gold/90 font-medium">
              Yükselen Burç (ASC - Dış Duruş)
            </span>
            <span className="text-xl text-starlight-gold font-serif font-bold">Asc</span>
          </div>
          <div className="font-serif text-3xl text-moonlight-ivory">
            {bigThree.ascendant.isUnknown ? "Saat Bilinmiyor" : bigThree.ascendant.sign}
          </div>
          <div className="text-xs font-mono text-starlight-gold mt-1">
            {bigThree.ascendant.isUnknown ? "12:00 Yaklaşık Değer" : bigThree.ascendant.formattedDegree}
          </div>
          <div className="pt-4 mt-4 border-t border-starlight-gold/15 text-xs text-nebula-gray flex items-center justify-between">
            <span>{bigThree.ascendant.element} Elementi</span>
            <span>1. Ev Başlangıcı</span>
          </div>
        </div>

      </div>

      {/* Chart Ruler & 4 Cardinal Angles */}
      {(chartRuler || angles) && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {chartRuler && (
            <div className="lg:col-span-5 cosmic-card p-5 rounded-2xl border border-starlight-gold/25 flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/35 flex items-center justify-center text-starlight-gold font-serif text-xl shrink-0">
                {chartRuler.symbol}
              </div>
              <div className="space-y-1 text-xs">
                <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold">
                  Harita Yöneticisi (Chart Ruler)
                </div>
                <div className="font-serif text-base text-moonlight-ivory">
                  {chartRuler.planet} ({chartRuler.sign} • {chartRuler.degree})
                </div>
                <p className="text-[11px] text-nebula-gray font-light leading-relaxed">
                  {chartRuler.meaning}
                </p>
              </div>
            </div>
          )}

          {angles && (
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="cosmic-card p-4 rounded-2xl border border-starlight-gold/20 text-center space-y-1">
                <span className="text-[10px] font-mono text-starlight-gold uppercase">ASC • Benlik</span>
                <div className="font-serif text-base text-moonlight-ivory">
                  {bigThree.ascendant.isUnknown ? '—' : `${angles.ascendant.symbol} ${angles.ascendant.sign}`}
                </div>
                <div className="text-[10px] font-mono text-nebula-gray">
                  {bigThree.ascendant.isUnknown ? 'Saat Gerekli' : angles.ascendant.formattedDegree}
                </div>
              </div>
              <div className="cosmic-card p-4 rounded-2xl border border-starlight-gold/20 text-center space-y-1">
                <span className="text-[10px] font-mono text-starlight-gold uppercase">DSC • İlişkiler</span>
                <div className="font-serif text-base text-moonlight-ivory">
                  {bigThree.ascendant.isUnknown ? '—' : `${angles.descendant.symbol} ${angles.descendant.sign}`}
                </div>
                <div className="text-[10px] font-mono text-nebula-gray">
                  {bigThree.ascendant.isUnknown ? 'Saat Gerekli' : angles.descendant.formattedDegree}
                </div>
              </div>
              <div className="cosmic-card p-4 rounded-2xl border border-starlight-gold/20 text-center space-y-1">
                <span className="text-[10px] font-mono text-starlight-gold uppercase">MC • Kariyer</span>
                <div className="font-serif text-base text-moonlight-ivory">
                  {bigThree.ascendant.isUnknown ? '—' : `${angles.midheaven.symbol} ${angles.midheaven.sign}`}
                </div>
                <div className="text-[10px] font-mono text-nebula-gray">
                  {bigThree.ascendant.isUnknown ? 'Saat Gerekli' : angles.midheaven.formattedDegree}
                </div>
              </div>
              <div className="cosmic-card p-4 rounded-2xl border border-starlight-gold/20 text-center space-y-1">
                <span className="text-[10px] font-mono text-starlight-gold uppercase">IC • Kökler</span>
                <div className="font-serif text-base text-moonlight-ivory">
                  {bigThree.ascendant.isUnknown ? '—' : `${angles.imumCoeli.symbol} ${angles.imumCoeli.sign}`}
                </div>
                <div className="text-[10px] font-mono text-nebula-gray">
                  {bigThree.ascendant.isUnknown ? 'Saat Gerekli' : angles.imumCoeli.formattedDegree}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Interactive SVG Natal Wheel + Element/Modality Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Interactive SVG Natal Wheel */}
        <div className="lg:col-span-6 cosmic-card rounded-3xl p-6 sm:p-8 border border-starlight-gold/30 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-4 border-b border-starlight-gold/15 pb-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-starlight-gold font-medium">
              <Compass className="w-4 h-4" />
              <span>360° Kozmik Zodyak Çarkı</span>
            </div>
            <span className="text-[10px] text-nebula-gray font-mono">
              {meta.houseSystem || 'Placidus'} Sistemi
            </span>
          </div>

          <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full border border-starlight-gold/30 p-2 shadow-[0_0_40px_rgba(42,27,63,0.8)]">
            <svg viewBox="0 0 400 400" className="w-full h-full transform -rotate-90">
              
              {/* Outer Zodiac Ring */}
              <circle cx="200" cy="200" r="185" fill="none" stroke="#17101F" strokeWidth="26" />
              <circle cx="200" cy="200" r="198" fill="none" stroke="rgba(216, 189, 138, 0.4)" strokeWidth="1" />
              <circle cx="200" cy="200" r="172" fill="none" stroke="rgba(216, 189, 138, 0.4)" strokeWidth="1" />

              {/* 12 Zodiac Sign Segments */}
              {ZODIAC_SIGNS.map((sign, index) => {
                const angle = index * 30;
                const rad = (angle * Math.PI) / 180;
                const midRad = ((angle + 15) * Math.PI) / 180;

                const x1 = 200 + 172 * Math.cos(rad);
                const y1 = 200 + 172 * Math.sin(rad);
                const x2 = 200 + 198 * Math.cos(rad);
                const y2 = 200 + 198 * Math.sin(rad);

                const symbolX = 200 + 185 * Math.cos(midRad);
                const symbolY = 200 + 185 * Math.sin(midRad);

                return (
                  <g key={sign.name}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(216, 189, 138, 0.3)" strokeWidth="1" />
                    <text
                      x={symbolX}
                      y={symbolY}
                      fill="#D8BD8A"
                      fontSize="13"
                      textAnchor="middle"
                      dominantBaseline="central"
                      transform={`rotate(90, ${symbolX}, ${symbolY})`}
                      className="font-serif font-bold select-none"
                    >
                      {sign.symbol}
                    </text>
                  </g>
                );
              })}

              {/* 12 House Cusps Lines & Sector Numbers */}
              {houses.map((house, idx) => {
                const rad = (house.exactLongitude * Math.PI) / 180;
                const x = 200 + 172 * Math.cos(rad);
                const y = 200 + 172 * Math.sin(rad);
                const isAxis = house.num === 1 || house.num === 4 || house.num === 7 || house.num === 10;

                const nextLon = houses[(idx + 1) % 12].exactLongitude;
                const span = ((nextLon - house.exactLongitude + 360) % 360) || 30;
                const midRad = (((house.exactLongitude + span / 2) % 360) * Math.PI) / 180;
                const labelX = 200 + 82 * Math.cos(midRad);
                const labelY = 200 + 82 * Math.sin(midRad);

                return (
                  <g key={house.num}>
                    <line
                      x1="200"
                      y1="200"
                      x2={x}
                      y2={y}
                      stroke={isAxis ? "#D8BD8A" : "rgba(138, 138, 154, 0.22)"}
                      strokeWidth={isAxis ? "1.8" : "0.7"}
                      strokeDasharray={isAxis ? "none" : "3,3"}
                    />
                    <text
                      x={labelX}
                      y={labelY}
                      fill="rgba(216, 189, 138, 0.55)"
                      fontSize="8"
                      textAnchor="middle"
                      dominantBaseline="central"
                      transform={`rotate(90, ${labelX}, ${labelY})`}
                      className="font-mono select-none pointer-events-none"
                    >
                      {house.num}
                    </text>
                  </g>
                );
              })}

              {/* Major Aspect Lines in Center */}
              {majorWheelAspects.map((asp, idx) => {
                const p1 = planets.find((p) => p.name === asp.p1);
                const p2 = planets.find((p) => p.name === asp.p2);
                if (!p1 || !p2) return null;

                const rad1 = (p1.longitude * Math.PI) / 180;
                const rad2 = (p2.longitude * Math.PI) / 180;
                const r = 114;
                const x1 = 200 + r * Math.cos(rad1);
                const y1 = 200 + r * Math.sin(rad1);
                const x2 = 200 + r * Math.cos(rad2);
                const y2 = 200 + r * Math.sin(rad2);

                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={asp.color}
                    strokeWidth="1"
                    opacity="0.45"
                  />
                );
              })}

              {/* Planets Nodes with Radial Stagger */}
              {planets.map((planet, idx) => {
                const rad = (planet.longitude * Math.PI) / 180;
                const hasCloseNeighbor = planets.some((other, oIdx) => {
                  if (oIdx >= idx) return false;
                  const diff = Math.abs(planet.longitude - other.longitude);
                  const minDiff = diff > 180 ? 360 - diff : diff;
                  return minDiff < 9;
                });
                const r = hasCloseNeighbor ? 128 : 148;
                const px = 200 + r * Math.cos(rad);
                const py = 200 + r * Math.sin(rad);
                const isSelected = selectedPlanet?.id === planet.id;

                return (
                  <g
                    key={planet.id}
                    className="cursor-pointer group"
                    onClick={() => setSelectedPlanet(planet)}
                  >
                    <circle
                      cx={px}
                      cy={py}
                      r={isSelected ? "11" : "9"}
                      fill={isSelected ? "#D8BD8A" : "#17101F"}
                      stroke="#D8BD8A"
                      strokeWidth={isSelected ? "2" : "1"}
                      className="group-hover:fill-starlight-gold transition-all"
                    />
                    <text
                      x={px}
                      y={py}
                      fill={isSelected ? "#080A12" : "#F8F6F0"}
                      fontSize="10"
                      textAnchor="middle"
                      dominantBaseline="central"
                      transform={`rotate(90, ${px}, ${py})`}
                      className="pointer-events-none font-bold"
                    >
                      {planet.symbol}
                    </text>
                  </g>
                );
              })}

              {/* Earth Center Hub */}
              <circle cx="200" cy="200" r="30" fill="#080A12" stroke="#D8BD8A" strokeWidth="1" />
              <circle cx="200" cy="200" r="12" fill="#2A1B3F" />
              <circle cx="200" cy="200" r="3" fill="#D8BD8A" />
            </svg>
          </div>

          {/* Planet Inspector Card */}
          <div className="w-full mt-6">
            {selectedPlanet ? (
              <div className="p-4 rounded-xl bg-starlight-gold/10 border border-starlight-gold/40 flex items-center justify-between text-xs animate-fadeIn">
                <div className="space-y-0.5">
                  <div className="font-semibold text-moonlight-ivory flex items-center gap-2">
                    <span className="text-base text-starlight-gold font-serif">{selectedPlanet.symbol}</span>
                    <span>{selectedPlanet.name} • {selectedPlanet.sign}</span>
                    <span className="font-mono text-starlight-gold">({selectedPlanet.formattedDegree})</span>
                    {selectedPlanet.isRetrograde && (
                      <span className="px-1.5 py-0.2 rounded bg-red-500/80 text-white font-mono text-[9px] font-bold">
                        Rx
                      </span>
                    )}
                  </div>
                  <div className="text-nebula-gray text-[11px]">
                    {selectedPlanet.role} • {selectedPlanet.house ? `${selectedPlanet.house}. Ev` : "Öğle Referansı"}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPlanet(null)}
                  className="text-starlight-gold hover:text-white text-xs px-2 py-1 rounded"
                >
                  Kapat
                </button>
              </div>
            ) : (
              <div className="p-3 text-center text-xs text-nebula-gray border border-starlight-gold/15 rounded-xl bg-obsidian-light/50">
                Çark üzerindeki gezegen sembolüne tıklayarak yerleşim derecesini inceleyebilirsin.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Element/Modality Matrix + Report Controls */}
        <div className="lg:col-span-6 space-y-5">
          {/* Elemental Balance */}
          <div className="cosmic-card p-6 rounded-2xl border border-starlight-gold/25 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-starlight-gold font-semibold">
                Element & Nitelik Dengesi
              </span>
              <span className="text-[11px] font-mono text-nebula-gray">{planets.length} Gökcismi</span>
            </div>
            <div className="grid grid-cols-4 gap-2.5 text-center text-xs">
              <div className="p-3 rounded-xl bg-red-950/30 border border-red-500/25">
                <div className="text-red-400 font-bold text-lg">{elements.Ateş}</div>
                <div className="text-[10px] text-nebula-gray uppercase">Ateş</div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                <div className="text-emerald-400 font-bold text-lg">{elements.Toprak}</div>
                <div className="text-[10px] text-nebula-gray uppercase">Toprak</div>
              </div>
              <div className="p-3 rounded-xl bg-sky-950/30 border border-sky-500/25">
                <div className="text-sky-400 font-bold text-lg">{elements.Hava}</div>
                <div className="text-[10px] text-nebula-gray uppercase">Hava</div>
              </div>
              <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/25">
                <div className="text-blue-400 font-bold text-lg">{elements.Su}</div>
                <div className="text-[10px] text-nebula-gray uppercase">Su</div>
              </div>
            </div>

            {modalities && (
              <div className="grid grid-cols-3 gap-2.5 text-center text-xs pt-2 border-t border-starlight-gold/10">
                <div className="p-2.5 rounded-xl bg-obsidian/70 border border-starlight-gold/15">
                  <div className="text-starlight-gold font-bold text-base">{modalities.Öncü}</div>
                  <div className="text-[10px] text-nebula-gray uppercase">Öncü (Başlatan)</div>
                </div>
                <div className="p-2.5 rounded-xl bg-obsidian/70 border border-starlight-gold/15">
                  <div className="text-starlight-gold font-bold text-base">{modalities.Sabit}</div>
                  <div className="text-[10px] text-nebula-gray uppercase">Sabit (Derinleşen)</div>
                </div>
                <div className="p-2.5 rounded-xl bg-obsidian/70 border border-starlight-gold/15">
                  <div className="text-starlight-gold font-bold text-base">{modalities.Değişken}</div>
                  <div className="text-[10px] text-nebula-gray uppercase">Değişken (Uyumlanan)</div>
                </div>
              </div>
            )}
          </div>

          {/* Comprehensive Report Executive Intro & Expand/Collapse All */}
          <div className="cosmic-card p-6 rounded-2xl border border-starlight-gold/30 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs uppercase tracking-wider text-starlight-gold font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>14 Bölümlük Kapsamlı Doğum Haritası Raporu</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-moonlight-soft/90 leading-relaxed font-light">
              Aşağıdaki tüm bölümler burçlara göre genel geçer klişeler yerine doğrudan haritandaki kesin dereceler, ev yöneticileri, retro durumları ve gezegen açıları hesaplanarak oluşturulmuştur.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={toggleAllSections}
                className="btn-gold px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center gap-2"
              >
                {allExpanded ? (
                  <>
                    <ChevronsDownUp className="w-3.5 h-3.5 text-obsidian" />
                    <span>Tüm Bölümleri Daralt</span>
                  </>
                ) : (
                  <>
                    <ChevronsUpDown className="w-3.5 h-3.5 text-obsidian" />
                    <span>Tüm Bölümleri Genişlet (14)</span>
                  </>
                )}
              </button>
              <button
                onClick={() => jumpToSection('synthesis')}
                className="btn-cosmic-ghost px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-medium"
              >
                Bütünsel Senteze Atla ↓
              </button>
            </div>
          </div>

          {/* Quick Section Jump Pills */}
          <div className="cosmic-card p-4 rounded-2xl border border-starlight-gold/20 space-y-2.5">
            <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold">
              Hızlı Bölüm Geçişi (01 – 14)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SECTION_ORDER.map(({ key }) => {
                const sec = sections[key];
                const isOpen = expandedSections[key];
                return (
                  <button
                    key={key}
                    onClick={() => jumpToSection(key)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all border ${
                      isOpen
                        ? 'bg-starlight-gold/20 border-starlight-gold/50 text-starlight-gold'
                        : 'bg-obsidian/70 border-starlight-gold/15 text-nebula-gray hover:text-moonlight-ivory'
                    }`}
                  >
                    {sec.number}. {sec.title.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* ==================================================================== */}
      {/* 14-SECTION EXPANDABLE NATAL CHART REPORT                             */}
      {/* ==================================================================== */}
      <div className="space-y-5">
        {SECTION_ORDER.map(({ key, icon: Icon }) => {
          const sec = sections[key];
          const isOpen = !!expandedSections[key];
          const isSaved = savedSectionKey === sec.id;

          return (
            <section
              key={key}
              id={`natal-sec-${key}`}
              className="cosmic-card rounded-3xl border border-starlight-gold/25 overflow-hidden scroll-mt-24 transition-all"
            >
              {/* Accordion Header */}
              <div
                onClick={() => toggleSection(key)}
                className="p-5 sm:p-7 cursor-pointer flex items-start justify-between gap-4 hover:bg-cosmic-purple/20 transition-colors"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-starlight-gold/15 border border-starlight-gold/35 text-starlight-gold font-mono text-[11px] font-bold">
                      {sec.number}
                    </span>
                    <div className="flex items-center gap-2 text-starlight-gold">
                      <Icon className="w-4 h-4" />
                      <span className="text-[11px] font-mono uppercase tracking-widest opacity-80">
                        {sec.subtitle}
                      </span>
                    </div>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl text-moonlight-ivory">
                    {sec.title}
                  </h2>

                  {/* Short Summary Always Visible */}
                  <p className="text-xs sm:text-sm text-moonlight-soft/85 font-light leading-relaxed max-w-4xl">
                    {sec.summary}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 pt-1">
                  {onSaveInsight && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSaveSection(sec);
                      }}
                      className="p-2 rounded-xl bg-obsidian/70 border border-starlight-gold/25 hover:border-starlight-gold text-starlight-gold transition-colors"
                      title="Bu bölümü arşive kaydet"
                    >
                      {isSaved ? <Check className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  )}
                  <div className="p-2 rounded-xl bg-cosmic-plum/70 border border-starlight-gold/25 text-starlight-gold">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* Expanded Section Body */}
              {isOpen && (
                <div className="px-5 sm:px-7 pb-7 pt-2 border-t border-starlight-gold/15 space-y-5 animate-fadeIn">
                  
                  {/* Standard Narrative Sections (01-09, 14) */}
                  {sec.paragraphs && (
                    <div className="space-y-4 pt-2">
                      {sec.paragraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-xs sm:text-sm text-moonlight-ivory/90 leading-relaxed font-light"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Section 01 Highlights */}
                  {key === 'overview' && sec.highlights && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {sec.highlights.map((hl, idx) => (
                        <div key={idx} className="p-3.5 rounded-xl bg-obsidian/70 border border-starlight-gold/15">
                          <div className="text-[10px] font-mono uppercase text-nebula-gray">{hl.label}</div>
                          <div className="text-sm font-serif text-starlight-gold mt-1">{hl.value}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Section 03 Career Interest Areas */}
                  {key === 'career' && sec.interestAreas && sec.interestAreas.length > 0 && (
                    <div className="p-4 rounded-2xl bg-cosmic-plum/50 border border-starlight-gold/20 space-y-2.5">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-starlight-gold">
                        ✦ Öne Çıkan Sembolik Mesleki İlgi Alanları
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {sec.interestAreas.map((area, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-full bg-obsidian/80 border border-starlight-gold/30 text-xs text-moonlight-ivory"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Section 10: Planetary Placements */}
                  {key === 'planets' && (
                    <div className="space-y-5 pt-2">
                      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 text-xs">
                        <button
                          onClick={() => setSelectedPlanetFilter('all')}
                          className={`px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all ${
                            selectedPlanetFilter === 'all'
                              ? 'bg-starlight-gold text-obsidian font-bold'
                              : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15 hover:text-white'
                          }`}
                        >
                          Tümü ({sec.items.length})
                        </button>
                        {sec.items.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => setSelectedPlanetFilter(p.id)}
                            className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-all flex items-center gap-1.5 ${
                              selectedPlanetFilter === p.id
                                ? 'bg-starlight-gold text-obsidian font-bold'
                                : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15 hover:text-white'
                            }`}
                          >
                            <span>{p.symbol}</span>
                            <span>{p.name}</span>
                          </button>
                        ))}
                      </div>

                      <div className="space-y-4">
                        {filteredPlanetsDetail.map((p) => (
                          <div
                            key={p.id}
                            className="p-5 sm:p-6 rounded-2xl bg-obsidian/75 border border-starlight-gold/20 space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-starlight-gold/10 pb-3">
                              <div className="flex items-center gap-3">
                                <span className="w-9 h-9 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/35 flex items-center justify-center text-starlight-gold font-serif text-lg">
                                  {p.symbol}
                                </span>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <h3 className="font-serif text-lg text-moonlight-ivory">{p.name}</h3>
                                    {p.isRetrograde && p.id !== 'northNode' && (
                                      <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/40 text-[10px] font-mono font-bold">
                                        Rx Retro
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[11px] text-starlight-gold/80">{p.mainMeaning}</div>
                                </div>
                              </div>

                              <div className="text-right font-mono text-xs">
                                <div className="text-starlight-gold">
                                  {p.signSymbol} {p.sign} • {p.formattedDegree}
                                </div>
                                <div className="text-[11px] text-nebula-gray">
                                  {p.house ? `${p.house}. Ev` : 'Ev Belirsiz'} • {p.element} / {p.modality}
                                </div>
                              </div>
                            </div>

                            <div className="space-y-2.5">
                              {p.paragraphs.map((para, idx) => (
                                <p key={idx} className="text-xs sm:text-sm text-moonlight-soft/90 leading-relaxed font-light">
                                  {para}
                                </p>
                              ))}
                            </div>

                            {p.relevantAspects.length > 0 && (
                              <div className="pt-2 flex flex-wrap gap-1.5">
                                {p.relevantAspects.map((asp, aIdx) => {
                                  const otherName = asp.p1 === p.name ? asp.p2 : asp.p1;
                                  const otherSym = asp.p1 === p.name ? asp.p2Symbol : asp.p1Symbol;
                                  return (
                                    <span
                                      key={aIdx}
                                      className="px-2.5 py-1 rounded-lg bg-cosmic-plum/60 border border-starlight-gold/20 text-[11px] font-mono text-moonlight-ivory/85"
                                    >
                                      {asp.symbol} {asp.type.split(' ')[0]} {otherSym} {otherName} (orb {asp.orb}°)
                                    </span>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Section 11: Twelve Houses */}
                  {key === 'houses' && (
                    <div className="space-y-5 pt-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <button
                          onClick={() => setHouseFilter('all')}
                          className={`px-3.5 py-1.5 rounded-full transition-all ${
                            houseFilter === 'all'
                              ? 'bg-starlight-gold text-obsidian font-bold'
                              : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15'
                          }`}
                        >
                          Tüm Evler (12)
                        </button>
                        <button
                          onClick={() => setHouseFilter('occupied')}
                          className={`px-3.5 py-1.5 rounded-full transition-all ${
                            houseFilter === 'occupied'
                              ? 'bg-starlight-gold text-obsidian font-bold'
                              : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15'
                          }`}
                        >
                          Gezegen Bulunan Evler
                        </button>
                        <button
                          onClick={() => setHouseFilter('empty')}
                          className={`px-3.5 py-1.5 rounded-full transition-all ${
                            houseFilter === 'empty'
                              ? 'bg-starlight-gold text-obsidian font-bold'
                              : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15'
                          }`}
                        >
                          Boş Evler (Yöneticiyle Okunan)
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredHouses.map((h) => (
                          <div
                            key={h.num}
                            className="p-5 rounded-2xl bg-obsidian/75 border border-starlight-gold/20 space-y-3 flex flex-col justify-between"
                          >
                            <div className="space-y-3">
                              <div className="flex items-start justify-between gap-2 border-b border-starlight-gold/10 pb-2.5">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-serif text-xl font-bold text-starlight-gold">{h.num}. Ev</span>
                                    <span
                                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                                        h.isEmpty
                                          ? 'bg-white/5 text-nebula-gray border border-white/10'
                                          : 'bg-starlight-gold/15 text-starlight-gold border border-starlight-gold/30'
                                      }`}
                                    >
                                      {h.isEmpty ? 'Boş Ev' : `${h.planetsInside.length} Gökcismi`}
                                    </span>
                                  </div>
                                  <div className="text-xs font-medium text-moonlight-ivory mt-0.5">{h.domain}</div>
                                </div>
                                <div className="text-right font-mono text-xs text-starlight-gold">
                                  <div>{h.cuspSymbol} {h.cuspSign}</div>
                                  <div className="text-[10px] text-nebula-gray">{h.cuspDegree}°</div>
                                </div>
                              </div>

                              <div className="p-2.5 rounded-xl bg-cosmic-plum/45 border border-starlight-gold/15 text-[11px] space-y-1">
                                <div>
                                  <span className="text-starlight-gold font-medium">Ev Yöneticisi: </span>
                                  <span className="text-moonlight-ivory">{h.rulerName}</span>
                                  <span className="text-nebula-gray"> — {h.rulerPlacement}</span>
                                </div>
                                {h.planetsInside.length > 0 && (
                                  <div>
                                    <span className="text-starlight-gold font-medium">Evdeki Gezegenler: </span>
                                    <span className="text-moonlight-ivory">
                                      {h.planetsInside.map((p) => `${p.symbol} ${p.name}`).join(', ')}
                                    </span>
                                  </div>
                                )}
                              </div>

                              <div className="space-y-2">
                                {h.paragraphs.map((para, idx) => (
                                  <p key={idx} className="text-xs text-moonlight-soft/90 leading-relaxed font-light">
                                    {para}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Section 12: Planetary Aspects */}
                  {key === 'aspects' && (
                    <div className="space-y-5 pt-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <button
                          onClick={() => setAspectFilter('all')}
                          className={`px-3.5 py-1.5 rounded-full transition-all ${
                            aspectFilter === 'all'
                              ? 'bg-starlight-gold text-obsidian font-bold'
                              : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15'
                          }`}
                        >
                          Tümü ({sec.major.length + sec.minor.length})
                        </button>
                        <button
                          onClick={() => setAspectFilter('major')}
                          className={`px-3.5 py-1.5 rounded-full transition-all ${
                            aspectFilter === 'major'
                              ? 'bg-starlight-gold text-obsidian font-bold'
                              : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15'
                          }`}
                        >
                          Majör Ptolemaik Açılar ({sec.major.length})
                        </button>
                        <button
                          onClick={() => setAspectFilter('minor')}
                          className={`px-3.5 py-1.5 rounded-full transition-all ${
                            aspectFilter === 'minor'
                              ? 'bg-starlight-gold text-obsidian font-bold'
                              : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15'
                          }`}
                        >
                          Minör Açılar ({sec.minor.length})
                        </button>
                      </div>

                      {(aspectFilter === 'all' || aspectFilter === 'major') && (
                        <div className="space-y-3">
                          <div className="text-xs font-mono uppercase tracking-wider text-starlight-gold">
                            ✦ Majör Ptolemaik Açılar (Ana Yapısal Etkileşimler)
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {sec.major.map((asp, idx) => (
                              <div
                                key={idx}
                                className="p-4 sm:p-5 rounded-2xl bg-obsidian/75 border border-starlight-gold/25 space-y-2.5"
                              >
                                <div className="flex items-center justify-between gap-2 border-b border-starlight-gold/10 pb-2">
                                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-moonlight-ivory">
                                    <span className="text-starlight-gold">{asp.p1Symbol}</span>
                                    <span>{asp.p1}</span>
                                    <span className="px-2 py-0.5 rounded bg-cosmic-purple/60 border border-starlight-gold/30 font-mono text-xs text-starlight-gold">
                                      {asp.symbol} {asp.type.split(' ')[0]}
                                    </span>
                                    <span className="text-starlight-gold">{asp.p2Symbol}</span>
                                    <span>{asp.p2}</span>
                                  </div>
                                  <span className="text-[11px] font-mono text-starlight-gold">
                                    {asp.exactAngle}° (orb {asp.orb}°)
                                  </span>
                                </div>

                                <p className="text-xs text-moonlight-soft/90 leading-relaxed font-light">{asp.meaning}</p>

                                <div className="text-[11px] space-y-1 pt-1">
                                  <div>
                                    <span className="text-emerald-400 font-medium">Olumlu İfade: </span>
                                    <span className="text-nebula-gray">{asp.positive}</span>
                                  </div>
                                  <div>
                                    <span className="text-amber-300 font-medium">Gelişim Sınavı: </span>
                                    <span className="text-nebula-gray">{asp.challenge}</span>
                                  </div>
                                </div>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  {asp.affectedAreas.map((area, aIdx) => (
                                    <span
                                      key={aIdx}
                                      className="text-[10px] px-2 py-0.5 rounded-full bg-cosmic-plum text-starlight-gold border border-starlight-gold/15"
                                    >
                                      {area}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {(aspectFilter === 'all' || aspectFilter === 'minor') && sec.minor.length > 0 && (
                        <div className="space-y-3 pt-2">
                          <div className="text-xs font-mono uppercase tracking-wider text-nebula-gray">
                            ✦ Minör Açılar (İnce Ayar ve Mikro Uyumlamalar)
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {sec.minor.map((asp, idx) => (
                              <div
                                key={idx}
                                className="p-4 rounded-2xl bg-obsidian/60 border border-starlight-gold/15 space-y-2"
                              >
                                <div className="flex items-center justify-between gap-2 text-xs">
                                  <div className="flex items-center gap-1.5 font-medium text-moonlight-ivory">
                                    <span className="text-starlight-gold">{asp.p1Symbol}</span>
                                    <span>{asp.p1}</span>
                                    <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[10px] text-starlight-gold">
                                      {asp.symbol} {asp.type.split(' ')[0]}
                                    </span>
                                    <span className="text-starlight-gold">{asp.p2Symbol}</span>
                                    <span>{asp.p2}</span>
                                  </div>
                                  <span className="text-[10px] font-mono text-nebula-gray">
                                    orb {asp.orb}°
                                  </span>
                                </div>
                                <p className="text-[11px] text-nebula-gray leading-relaxed font-light">{asp.meaning}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Section 13: Astrological Timing & Life Cycles */}
                  {key === 'cycles' && (
                    <div className="space-y-5 pt-2">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <button
                            onClick={() => setCycleFilter('all')}
                            className={`px-3.5 py-1.5 rounded-full transition-all ${
                              cycleFilter === 'all'
                                ? 'bg-starlight-gold text-obsidian font-bold'
                                : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15'
                            }`}
                          >
                            Tüm Döngüler ({sec.cycles.length})
                          </button>
                          <button
                            onClick={() => setCycleFilter('current')}
                            className={`px-3.5 py-1.5 rounded-full transition-all ${
                              cycleFilter === 'current'
                                ? 'bg-starlight-gold text-obsidian font-bold'
                                : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15'
                            }`}
                          >
                            Şu An Aktif
                          </button>
                          <button
                            onClick={() => setCycleFilter('past')}
                            className={`px-3.5 py-1.5 rounded-full transition-all ${
                              cycleFilter === 'past'
                                ? 'bg-starlight-gold text-obsidian font-bold'
                                : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15'
                            }`}
                          >
                            Geçmiş
                          </button>
                          <button
                            onClick={() => setCycleFilter('upcoming')}
                            className={`px-3.5 py-1.5 rounded-full transition-all ${
                              cycleFilter === 'upcoming'
                                ? 'bg-starlight-gold text-obsidian font-bold'
                                : 'bg-obsidian/70 text-nebula-gray border border-starlight-gold/15'
                            }`}
                          >
                            Yaklaşan
                          </button>
                        </div>

                        <span className="text-[11px] font-mono text-starlight-gold/80">
                          Güncel Yaş: {sec.currentAge} • {sec.dateFormatted}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredCycles.map((cyc) => (
                          <div
                            key={cyc.id}
                            className={`p-5 rounded-2xl border space-y-2.5 ${
                              cyc.status === 'current'
                                ? 'bg-cosmic-plum/80 border-starlight-gold/50 shadow-lg'
                                : 'bg-obsidian/75 border-starlight-gold/20'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                              <span className="text-starlight-gold uppercase">{cyc.category} • {cyc.dateRange}</span>
                              <span
                                className={`px-2 py-0.5 rounded-full uppercase font-bold ${
                                  cyc.status === 'current'
                                    ? 'bg-starlight-gold text-obsidian'
                                    : cyc.status === 'past'
                                    ? 'bg-white/10 text-nebula-gray'
                                    : 'bg-cosmic-purple/60 text-starlight-light border border-starlight-gold/25'
                                }`}
                              >
                                {cyc.status === 'current' ? 'Aktif' : cyc.status === 'past' ? 'Geçmiş' : 'Yaklaşan'}
                              </span>
                            </div>

                            <h3 className="font-serif text-lg text-moonlight-ivory">{cyc.title}</h3>
                            <div className="text-[11px] font-mono text-starlight-gold/85">
                              {cyc.ageRange} • {cyc.affectedPlacement}
                            </div>
                            <p className="text-xs text-moonlight-soft/90 leading-relaxed font-light">
                              {cyc.interpretation}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Section 14: Configuration Patterns */}
                  {key === 'synthesis' && sec.patterns && sec.patterns.length > 0 && (
                    <div className="p-4 rounded-2xl bg-cosmic-plum/50 border border-starlight-gold/25 space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-starlight-gold">
                        ✦ Haritanın Yapısal Konfigürasyonları
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {sec.patterns.map((pat, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-full bg-obsidian/80 border border-starlight-gold/30 text-xs text-moonlight-ivory"
                          >
                            {pat}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Next Cosmic Steps Navigation Bar */}
      <div className="p-6 rounded-2xl bg-cosmic-plum/40 border border-starlight-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="space-y-1 text-center sm:text-left">
          <div className="text-starlight-gold font-semibold uppercase tracking-wider text-[11px] flex items-center justify-center sm:justify-start gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>Haritanı Numeroloji ve Canlı Gökyüzü ile Birleştir</span>
          </div>
          <p className="text-nebula-gray font-light">
            Doğum haritanın çıktılarını Pisagor numerolojisiyle sentezle veya bugünün gezegen transitlerini incele.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {onNavigate && (
            <>
              <button
                onClick={() => onNavigate('unified')}
                className="btn-gold px-4 py-2.5 rounded-xl uppercase tracking-wider text-xs whitespace-nowrap font-bold"
              >
                Kozmik Senteze Git
              </button>
              <button
                onClick={() => onNavigate('daily')}
                className="btn-cosmic-ghost px-4 py-2.5 rounded-xl uppercase tracking-wider text-xs whitespace-nowrap font-medium"
              >
                Günlük Transitler
              </button>
            </>
          )}
          <button
            onClick={() => (onNavigate ? onNavigate('home') : onReset())}
            className="btn-cosmic-ghost px-4 py-2.5 rounded-xl uppercase tracking-wider text-xs whitespace-nowrap font-medium"
          >
            Ana Sayfaya Dön
          </button>
        </div>
      </div>

    </div>
  );
}
