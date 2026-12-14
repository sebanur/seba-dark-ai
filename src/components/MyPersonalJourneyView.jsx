import React, { useState, useEffect } from 'react';
import { calculatePersonalJourney } from '../utils/journeyEngine';
import { Clock, ShieldAlert, Bookmark, Check, Hash, Sparkles } from 'lucide-react';

export default function MyPersonalJourneyView({ userProfile, userChart, numerologyData, onSaveInsight }) {
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'past' | 'current' | 'future'
  const journeyData = calculatePersonalJourney(
    userProfile?.birthDate || '1996-12-14',
    userChart,
    numerologyData
  );
  const { birthYear, formattedAge, activeCycle, activePinnacle, timeline } = journeyData;

  const [selectedCycleId, setSelectedCycleId] = useState(activeCycle?.id || 'saturn-return');
  const [savedSuccess, setSavedSuccess] = useState(null);

  useEffect(() => {
    if (activeCycle?.id) {
      setSelectedCycleId(activeCycle.id);
    }
  }, [userProfile?.birthDate]);

  const filteredTimeline = timeline.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.status === activeFilter;
  });

  const selectedCycle = timeline.find((c) => c.id === selectedCycleId) || activeCycle;

  const handleSave = (cycle) => {
    onSaveInsight({
      id: `journey-${cycle.id}-${Date.now()}`,
      title: `${cycle.title} (${cycle.ageRange})`,
      category: 'Kişisel Yolculuk',
      content: `${cycle.stage}: ${cycle.description} — Tavsiye: ${cycle.advice}`,
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
    });
    setSavedSuccess(cycle.id);
    setTimeout(() => setSavedSuccess(null), 2500);
  };

  return (
    <div className="relative pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto space-y-8 animate-fadeIn">
      
      {/* Top Banner: Current Age & Active Life Stage */}
      <div className="cosmic-card p-6 sm:p-8 rounded-3xl border border-starlight-gold/30 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
              <Clock className="w-3.5 h-3.5" />
              <span>✦ YAŞAM DÖNGÜLERİ VE ZAMAN ÇİZELGESİ ✦</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-moonlight-ivory">
              Kişisel Yaşam Yolculuğun
            </h1>
            <p className="text-sm text-nebula-gray font-light max-w-xl">
              Doğduğun andaki gezegenlerin döngüsel ritimleri ve numerolojik zirve dönemlerin, hayatının farklı evrelerinde belirli olgunlaşma eşiklerini işaret eder.
            </p>
          </div>

          {/* Age & Current Phase Badge */}
          <div className="p-4 sm:p-5 rounded-2xl bg-cosmic-plum/90 border border-starlight-gold/40 text-center min-w-[230px] shadow-lg">
            <span className="text-[10px] text-starlight-gold uppercase tracking-widest font-mono">
              Şu Anki Yaşın
            </span>
            <div className="font-serif text-2xl sm:text-3xl font-bold text-moonlight-ivory mt-0.5">
              {formattedAge}
            </div>
            <div className="mt-2 text-xs font-semibold text-starlight-gold px-2.5 py-1 rounded-full bg-starlight-gold/15 border border-starlight-gold/30">
              {activeCycle.stage}
            </div>
          </div>
        </div>

        {/* Active Numerology Pinnacle & Personal Year Strip */}
        {(activePinnacle || numerologyData?.cycles?.personalYear) && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activePinnacle && (
              <div className="p-4 rounded-2xl bg-obsidian/70 border border-starlight-gold/20 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-starlight-gold/15 border border-starlight-gold/35 flex items-center justify-center font-serif text-xl font-bold text-starlight-gold shrink-0">
                  {activePinnacle.value}
                </div>
                <div className="text-xs">
                  <div className="text-starlight-gold font-mono uppercase text-[10px]">
                    Aktif Numerolojik Zirve • {activePinnacle.ageRange}
                  </div>
                  <div className="text-moonlight-ivory font-medium mt-0.5">
                    {activePinnacle.title}: {activePinnacle.meta?.title}
                  </div>
                </div>
              </div>
            )}

            {numerologyData?.cycles?.personalYear && (
              <div className="p-4 rounded-2xl bg-obsidian/70 border border-starlight-gold/20 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/35 flex items-center justify-center font-serif text-xl font-bold text-starlight-gold shrink-0">
                  {numerologyData.cycles.personalYear.value}
                </div>
                <div className="text-xs">
                  <div className="text-starlight-gold font-mono uppercase text-[10px]">
                    {numerologyData.cycles.personalYear.year} Kişisel Yıl Döngün
                  </div>
                  <div className="text-moonlight-ivory font-medium mt-0.5">
                    {numerologyData.cycles.personalYear.title}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Filter Navigation */}
        <div className="mt-7 pt-6 border-t border-starlight-gold/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-nebula-gray mr-2 hidden sm:inline">Döngüleri Filtrele:</span>
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-1.5 rounded-full font-medium transition-all ${
                activeFilter === 'all'
                  ? 'bg-starlight-gold text-obsidian font-bold'
                  : 'text-nebula-gray hover:text-white bg-cosmic-plum/40'
              }`}
            >
              Tüm Döngüler ({timeline.length})
            </button>
            <button
              onClick={() => setActiveFilter('past')}
              className={`px-3.5 py-1.5 rounded-full font-medium transition-all ${
                activeFilter === 'past'
                  ? 'bg-starlight-gold text-obsidian font-bold'
                  : 'text-nebula-gray hover:text-white bg-cosmic-plum/40'
              }`}
            >
              Geçmiş Fazlar
            </button>
            <button
              onClick={() => setActiveFilter('current')}
              className={`px-3.5 py-1.5 rounded-full font-medium transition-all ${
                activeFilter === 'current'
                  ? 'bg-starlight-gold text-obsidian font-bold'
                  : 'text-nebula-gray hover:text-white bg-cosmic-plum/40'
              }`}
            >
              Şu Anki Dönem (Aktif)
            </button>
            <button
              onClick={() => setActiveFilter('future')}
              className={`px-3.5 py-1.5 rounded-full font-medium transition-all ${
                activeFilter === 'future'
                  ? 'bg-starlight-gold text-obsidian font-bold'
                  : 'text-nebula-gray hover:text-white bg-cosmic-plum/40'
              }`}
            >
              Gelecek Eşikler
            </button>
          </div>

          <div className="text-[11px] text-starlight-gold/70 font-mono">
            Doğum Yılı: {birthYear} • Gezegen Döngüleri
          </div>
        </div>
      </div>

      {/* Main Timeline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Timeline List */}
        <div className="lg:col-span-6 space-y-4">
          {filteredTimeline.length > 0 ? (
            filteredTimeline.map((cycle) => {
              const isSelected = selectedCycle.id === cycle.id;
              return (
                <div
                  key={cycle.id}
                  onClick={() => setSelectedCycleId(cycle.id)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border relative ${
                    isSelected
                      ? 'bg-cosmic-plum/95 border-starlight-gold shadow-[0_0_25px_rgba(216,189,138,0.25)]'
                      : 'cosmic-card border-starlight-gold/15 hover:border-starlight-gold/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-cosmic-purple/60 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold font-serif text-sm">
                        {cycle.symbol}
                      </span>
                      <span className="font-mono text-xs font-semibold text-starlight-gold">
                        {cycle.yearsSpan}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] tracking-wider uppercase px-2.5 py-0.5 rounded-full font-medium ${
                        cycle.isCurrent
                          ? 'bg-starlight-gold text-obsidian font-bold animate-pulse'
                          : cycle.status === 'past'
                          ? 'bg-white/10 text-nebula-gray'
                          : 'bg-cosmic-purple/50 text-starlight-light/80 border border-starlight-gold/20'
                      }`}
                    >
                      {cycle.isCurrent ? 'Aktif Faz' : cycle.status === 'past' ? 'Tamamlandı' : 'Gelecek Rota'}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg text-moonlight-ivory mb-1">
                    {cycle.title}
                  </h3>
                  <div className="text-xs text-nebula-gray font-light">
                    {cycle.ageRange} • {cycle.stage}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="cosmic-card p-8 rounded-2xl border border-starlight-gold/20 text-center space-y-2 text-xs text-nebula-gray">
              <Sparkles className="w-5 h-5 text-starlight-gold mx-auto" />
              <p>Şu an iki büyük gezegen dönümü arasındaki geçiş evresindesin. Yaklaşan eşikleri görmek için &ldquo;Gelecek Eşikler&rdquo; veya &ldquo;Tüm Döngüler&rdquo; filtresini seçebilirsin.</p>
            </div>
          )}
        </div>

        {/* Right Column: Detailed Astrological Inspection of Selected Cycle */}
        <div className="lg:col-span-6">
          <div className="cosmic-card rounded-3xl p-7 sm:p-8 border border-starlight-gold/30 shadow-2xl relative space-y-6">
            
            <div className="flex items-start justify-between border-b border-starlight-gold/15 pb-5">
              <div>
                <span className="text-[11px] font-mono text-starlight-gold tracking-widest uppercase">
                  {selectedCycle.yearsSpan} • {selectedCycle.ageRange}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-moonlight-ivory mt-1">
                  {selectedCycle.title}
                </h3>
                <div className="text-xs text-starlight-gold/80 mt-1">
                  {selectedCycle.stage}
                </div>
              </div>

              <button
                onClick={() => handleSave(selectedCycle)}
                className="btn-cosmic-ghost p-2.5 rounded-xl text-starlight-gold hover:text-white transition-colors"
                title="Bu analizi kaydet"
              >
                {savedSuccess === selectedCycle.id ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Bookmark className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Astrological Aspect & Theme */}
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-obsidian-card/90 border border-starlight-gold/20 space-y-1.5">
                <div className="text-[11px] uppercase tracking-wider text-starlight-gold font-semibold">
                  ✦ Kozmik Mekanizma & Göksel Açı
                </div>
                <div className="text-xs sm:text-sm font-medium text-moonlight-ivory">
                  {selectedCycle.astrologicalTheme}
                </div>
                {selectedCycle.natalPlacement && (
                  <div className="text-[11px] font-mono text-starlight-gold/80 pt-1">
                    Haritandaki Konum: {selectedCycle.natalPlacement}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wider text-nebula-gray font-semibold">
                  Gelişimsel & Ruhsal Anlam
                </div>
                <p className="text-xs sm:text-sm text-moonlight-soft/90 leading-relaxed font-light">
                  {selectedCycle.description}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-cosmic-plum/70 border border-starlight-gold/25 space-y-1">
                <div className="text-[11px] text-starlight-gold uppercase tracking-wider font-semibold">
                  ✦ SEBA DARK Felsefi Rehberliği
                </div>
                <p className="text-xs text-moonlight-soft italic font-serif leading-relaxed">
                  &ldquo;{selectedCycle.advice}&rdquo;
                </p>
              </div>
            </div>

            {/* Saturn Return Highlight if selected */}
            {selectedCycle.isMajorTurningPoint && (
              <div className="p-4 rounded-xl bg-starlight-gold/10 border border-starlight-gold/40 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-starlight-gold flex-shrink-0 mt-0.5" />
                <div className="text-xs text-moonlight-ivory/90 leading-relaxed">
                  <span className="font-semibold text-starlight-gold">Büyük Satürn Dönüşü Rehberi: </span>
                  Bu dönem hayatının sana &ldquo;Kendi zamanında parla&rdquo; dediği en büyük olgunlaşma eşiğidir. Ertelediğin sorumlulukları kucakladığında, hayatının en güçlü 30 yıllık temelini inşa edersin.
                </div>
              </div>
            )}

            <div className="text-[11px] text-nebula-gray/80 pt-2 border-t border-starlight-gold/10">
              * Not: Astroloji kesinleşmiş kehanet değil, gelişimsel döngülerin sembolik ve psikolojik haritasıdır.
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
