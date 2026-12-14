import React, { useState } from 'react';
import {
  Sparkles,
  Layers,
  Compass,
  Hash,
  ArrowRight,
  Bookmark,
  Check,
  Printer,
  HelpCircle,
  TrendingUp,
  Flame,
  Shield,
  Lightbulb,
  Heart
} from 'lucide-react';
import { generateUnifiedAnalysis } from '../utils/unifiedEngine';
import { calculateCurrentTransits } from '../utils/transitEngine';

export default function UnifiedAnalysisPageView({
  userProfile,
  userChart,
  numerologyData,
  onSaveInsight,
  onNavigate
}) {
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('synergies'); // 'synergies' | 'cycles' | 'themes' | 'action'

  // Transits data for real-time sky alignment
  const transitsData = calculateCurrentTransits(userChart);

  // Generate unified cross-system synthesis
  const analysis = generateUnifiedAnalysis(userChart, numerologyData, transitsData);

  // Handle Save full unified analysis to Saved Insights
  const handleSaveAll = () => {
    if (!analysis) return;
    onSaveInsight({
      id: `unified-${Date.now()}`,
      title: 'Kozmik Sentez: Astroloji + Numeroloji',
      category: 'Kişisel Keşif',
      content: `${analysis.lifePathSunSynergy.title} • ${analysis.cycleTransitSynergy.title}. ${analysis.lifePathSunSynergy.analysis}`,
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  // If no profile / chart data, prompt user gracefully
  if (!userChart || !numerologyData || !analysis) {
    return (
      <div className="pt-28 pb-20 px-6 sm:px-10 max-w-4xl mx-auto text-center space-y-6">
        <div className="w-16 h-16 rounded-full border border-starlight-gold/40 mx-auto flex items-center justify-center bg-cosmic-purple/20">
          <Layers className="w-8 h-8 text-starlight-gold" />
        </div>
        <h2 className="font-serif text-3xl text-moonlight-ivory">
          Kişisel Sentez İçin Doğum Bilgilerin Gerekli
        </h2>
        <p className="text-nebula-gray max-w-md mx-auto text-sm leading-relaxed">
          Astroloji haritan ve pisagor numeroloji döngülerin bağımsız motorlarla hesaplandıktan sonra yapay zekâ bu iki sistemi senin için bir araya getirir.
        </p>
        <button
          onClick={() => onNavigate('natal-chart')}
          className="px-6 py-2.5 rounded-full bg-starlight-gold text-obsidian font-semibold text-xs tracking-wider uppercase hover:shadow-[0_0_20px_rgba(216,189,138,0.4)] transition-all"
        >
          Doğum Bilgilerimi Gir
        </button>
      </div>
    );
  }

  const {
    lifePathSunSynergy,
    soulUrgeMoonSynergy,
    personalityAscSynergy,
    cycleTransitSynergy,
    recurringThemes,
    creativeTensions,
    reflectionQuestions,
    actionSuggestions
  } = analysis;

  const sun = userChart.bigThree?.sun;
  const moon = userChart.bigThree?.moon;
  const asc = userChart.bigThree?.ascendant;
  const lp = numerologyData.lifePath;
  const py = numerologyData.cycles?.personalYear;

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-12">
      
      {/* 1. Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cosmic-purple/40 border border-starlight-gold/30 text-starlight-gold text-xs font-mono tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Astroloji ✦ Numeroloji ✦ Yapay Zekâ Sentezi</span>
        </div>
        
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-moonlight-ivory tracking-wide leading-tight">
          Kişisel Keşif & Kozmik Sentez
        </h1>

        <p className="text-sm sm:text-base text-nebula-gray font-light leading-relaxed">
          Doğum haritanın gökbilimsel konumları ile Pisagor numerolojisinin kutsal titreşimleri bağımsız hesaplandı; yapay zekâ katmanımız bu iki kadim dili senin benzersiz hikâyende birleştirdi.
        </p>

        {/* Action Buttons: Save & Print */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={handleSaveAll}
            className="px-4 py-2 rounded-xl bg-cosmic-plum/80 border border-starlight-gold/40 hover:border-starlight-gold text-xs text-starlight-gold font-medium flex items-center gap-2 transition-all shadow-md"
          >
            {savedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Analiz Kaydedildi</span>
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5" />
                <span>Sentezi Kaydet</span>
              </>
            )}
          </button>

          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-obsidian-card border border-starlight-gold/20 hover:border-starlight-gold text-xs text-moonlight-ivory/80 hover:text-moonlight-ivory font-medium flex items-center gap-2 transition-all"
          >
            <Printer className="w-3.5 h-3.5 text-starlight-gold" />
            <span>Yazdır / PDF</span>
          </button>
        </div>
      </div>

      {/* 2. Cosmic Blueprint Key Indicators Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        
        <div className="p-3.5 rounded-2xl bg-obsidian-card border border-starlight-gold/20 text-center space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-nebula-gray">Astroloji Güneş</span>
          <p className="font-serif text-lg text-starlight-gold font-medium">☉ {sun?.sign}</p>
          <span className="text-[10px] text-moonlight-ivory/60 block">{sun?.element} • {sun?.modality}</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-obsidian-card border border-starlight-gold/20 text-center space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-nebula-gray">Astroloji Ay</span>
          <p className="font-serif text-lg text-starlight-gold font-medium">☽ {moon?.sign}</p>
          <span className="text-[10px] text-moonlight-ivory/60 block">{moon?.element} Elementi</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-obsidian-card border border-starlight-gold/20 text-center space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-nebula-gray">Yükselen Burç</span>
          <p className="font-serif text-lg text-starlight-gold font-medium">⇡ {asc?.isUnknown ? 'Belirsiz' : asc?.sign}</p>
          <span className="text-[10px] text-moonlight-ivory/60 block">{asc?.isUnknown ? '12:00 Yaklaşık' : 'Dış Dünya Maskesi'}</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-obsidian-card border border-starlight-gold/20 text-center space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-nebula-gray">Hayat Yolu</span>
          <p className="font-serif text-lg text-starlight-gold font-medium">{lp?.value}</p>
          <span className="text-[10px] text-moonlight-ivory/60 block">{lp?.meta?.title}</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-obsidian-card border border-starlight-gold/20 text-center space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-nebula-gray">Kişisel Yıl</span>
          <p className="font-serif text-lg text-starlight-gold font-medium">{py?.value}. Yıl</p>
          <span className="text-[10px] text-moonlight-ivory/60 block">{py?.title}</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-obsidian-card border border-starlight-gold/20 text-center space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-nebula-gray">Ruh Güdüsü</span>
          <p className="font-serif text-lg text-starlight-gold font-medium">{numerologyData.nameNumbers?.soulUrge?.value || '—'}</p>
          <span className="text-[10px] text-moonlight-ivory/60 block">İçsel Kalp Arzusu</span>
        </div>

      </div>

      {/* Unified AI Executive Narrative */}
      {analysis.executiveSummary && (
        <div className="cosmic-card p-6 sm:p-7 rounded-3xl border border-starlight-gold/30 bg-gradient-to-r from-cosmic-plum/60 via-obsidian-card to-cosmic-purple/30 space-y-2.5">
          <div className="flex items-center gap-2 text-starlight-gold text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bütünsel AI Kozmik Özeti</span>
          </div>
          <p className="text-sm sm:text-base text-moonlight-ivory/95 leading-relaxed font-light">
            {analysis.executiveSummary}
          </p>
        </div>
      )}

      {/* 3. Navigation Tabs */}
      <div className="flex items-center justify-center gap-2 border-b border-starlight-gold/15 pb-4 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('synergies')}
          className={`px-4 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'synergies'
              ? 'bg-starlight-gold text-obsidian font-bold shadow-lg'
              : 'text-moonlight-ivory/70 hover:text-starlight-gold hover:bg-cosmic-purple/30'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Kozmik Sentezler (3 Çekirdek)</span>
        </button>

        <button
          onClick={() => setActiveTab('cycles')}
          className={`px-4 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'cycles'
              ? 'bg-starlight-gold text-obsidian font-bold shadow-lg'
              : 'text-moonlight-ivory/70 hover:text-starlight-gold hover:bg-cosmic-purple/30'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Zamanlama Senkronu</span>
        </button>

        <button
          onClick={() => setActiveTab('themes')}
          className={`px-4 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'themes'
              ? 'bg-starlight-gold text-obsidian font-bold shadow-lg'
              : 'text-moonlight-ivory/70 hover:text-starlight-gold hover:bg-cosmic-purple/30'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Ortak Temalar & Zıtlıklar</span>
        </button>

        <button
          onClick={() => setActiveTab('action')}
          className={`px-4 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'action'
              ? 'bg-starlight-gold text-obsidian font-bold shadow-lg'
              : 'text-moonlight-ivory/70 hover:text-starlight-gold hover:bg-cosmic-purple/30'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5" />
          <span>Yansıma Soruları & Aksiyonlar</span>
        </button>
      </div>

      {/* 4. Tab 1: Core Synergies */}
      {activeTab === 'synergies' && (
        <div className="space-y-6">
          
          {/* Card 1: Hayat Yolu & Güneş */}
          <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-card border border-starlight-gold/25 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cosmic-purple/20 blur-3xl pointer-events-none" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-starlight-gold/15 border border-starlight-gold/40 flex items-center justify-center text-starlight-gold font-serif text-lg">
                ☉
              </div>
              <div>
                <span className="text-[11px] text-starlight-gold font-mono tracking-wider uppercase block">
                  1. Çekirdek Sentez • Öz Benlik & Yaşam Rotası
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-moonlight-ivory">
                  {lifePathSunSynergy.title}
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-starlight-light">
                {lifePathSunSynergy.headline}
              </h4>
              <p className="text-sm text-nebula-gray leading-relaxed font-light">
                {lifePathSunSynergy.analysis}
              </p>
              {lifePathSunSynergy.synergyNote && (
                <div className="p-3.5 rounded-xl bg-cosmic-plum/50 border border-starlight-gold/15 text-xs text-starlight-gold/90 font-light">
                  ✦ {lifePathSunSynergy.synergyNote}
                </div>
              )}
            </div>
          </div>

          {/* Card 2: Ruh Güdüsü & Ay */}
          <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-card border border-starlight-gold/25 relative overflow-hidden shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-starlight-gold/15 border border-starlight-gold/40 flex items-center justify-center text-starlight-gold font-serif text-lg">
                ☽
              </div>
              <div>
                <span className="text-[11px] text-starlight-gold font-mono tracking-wider uppercase block">
                  2. Çekirdek Sentez • İçsel Arzular & Bilinçaltı Sığınağı
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-moonlight-ivory">
                  {soulUrgeMoonSynergy.title}
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-starlight-light">
                {soulUrgeMoonSynergy.headline}
              </h4>
              <p className="text-sm text-nebula-gray leading-relaxed font-light">
                {soulUrgeMoonSynergy.analysis}
              </p>
              {soulUrgeMoonSynergy.synergyNote && (
                <div className="p-3.5 rounded-xl bg-cosmic-plum/50 border border-starlight-gold/15 text-xs text-starlight-gold/90 font-light">
                  ✦ {soulUrgeMoonSynergy.synergyNote}
                </div>
              )}
            </div>
          </div>

          {/* Card 3: Kişilik Sayısı & Yükselen */}
          <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-card border border-starlight-gold/25 relative overflow-hidden shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-starlight-gold/15 border border-starlight-gold/40 flex items-center justify-center text-starlight-gold font-serif text-lg">
                ⇡
              </div>
              <div>
                <span className="text-[11px] text-starlight-gold font-mono tracking-wider uppercase block">
                  3. Çekirdek Sentez • Dış Dünya Algısı & Manyetik Aura
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-moonlight-ivory">
                  {personalityAscSynergy.title}
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-starlight-light">
                {personalityAscSynergy.headline}
              </h4>
              <p className="text-sm text-nebula-gray leading-relaxed font-light">
                {personalityAscSynergy.analysis}
              </p>
              {personalityAscSynergy.synergyNote && (
                <div className="p-3.5 rounded-xl bg-cosmic-plum/50 border border-starlight-gold/15 text-xs text-starlight-gold/90 font-light">
                  ✦ {personalityAscSynergy.synergyNote}
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* 5. Tab 2: Cosmic Timing Synchronization */}
      {activeTab === 'cycles' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-card border border-starlight-gold/25 space-y-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-starlight-gold" />
              <div>
                <span className="text-[11px] text-starlight-gold font-mono tracking-wider uppercase block">
                  Zamanlama Senkronu
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-moonlight-ivory">
                  {cycleTransitSynergy.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-nebula-gray leading-relaxed">
              {cycleTransitSynergy.analysis}
            </p>

            <div className="p-4 rounded-2xl bg-cosmic-purple/30 border border-starlight-gold/30">
              <span className="text-xs text-starlight-gold font-serif italic block mb-1">
                Kozmik Ritim Kuralı:
              </span>
              <p className="text-xs text-moonlight-ivory/90 leading-relaxed font-light">
                {cycleTransitSynergy.cosmicRhythm}
              </p>
            </div>

            {/* Current sky highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-obsidian/70 border border-starlight-gold/15 space-y-2">
                <span className="text-xs text-starlight-gold font-medium block">
                  Canlı Gezegen Transitleri
                </span>
                <p className="text-xs text-nebula-gray leading-relaxed font-light">
                  Şu an gökyüzünde Güneş {transitsData.currentPlanets[0].sign} ve Ay {transitsData.currentPlanets[1].sign} burcunda ilerliyor. Doğum haritandaki {transitsData.currentPlanets[1].activatedHouse}. ev alanı aktif.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-obsidian/70 border border-starlight-gold/15 space-y-2">
                <span className="text-xs text-starlight-gold font-medium block">
                  Numerolojik Kişisel Yıl ({py?.value})
                </span>
                <p className="text-xs text-nebula-gray leading-relaxed font-light">
                  {py?.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. Tab 3: Themes & Creative Tensions */}
      {activeTab === 'themes' && (
        <div className="space-y-8">
          
          {/* Recurring Themes */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl text-moonlight-ivory flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-starlight-gold" />
              <span>Her İki Sistemde Ortaklaşan Sembolik Temalar</span>
            </h3>
            <p className="text-xs text-nebula-gray font-light">
              Doğum haritandaki açı ve burç yerleşimleri ile Pisagor sayı haritandaki titreşimlerin işaret ettiği ortak güç alanları:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recurringThemes.map((theme, i) => (
                <div key={i} className="p-5 rounded-2xl bg-obsidian-card border border-starlight-gold/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-6 h-6 rounded-full bg-starlight-gold/20 text-starlight-gold text-xs flex items-center justify-center font-mono">
                      {i + 1}
                    </span>
                    <span className="text-[10px] text-starlight-gold/80 font-mono tracking-wider">
                      {theme.systems}
                    </span>
                  </div>
                  <h4 className="font-serif text-sm text-moonlight-ivory font-medium">
                    {theme.title}
                  </h4>
                  <p className="text-xs text-nebula-gray leading-relaxed font-light">
                    {theme.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Creative Tensions / Contradictions */}
          <div className="space-y-4 pt-4">
            <h3 className="font-serif text-xl text-moonlight-ivory flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Zıtlıklar ve Yaratıcı Gerilimler (İçsel Denge Eşikleri)</span>
            </h3>
            <p className="text-xs text-nebula-gray font-light">
              Astrolojik ve numerolojik yerleşimlerin görünürde çelişen ancak bir araya geldiklerinde en büyük tekamül yakıtını oluşturan kutupları:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {creativeTensions.map((tension, i) => (
                <div key={i} className="p-6 rounded-2xl bg-obsidian-card border border-amber-400/25 space-y-4">
                  <div className="flex items-center gap-2 text-amber-300 font-serif text-sm font-medium">
                    <span>✦</span>
                    <span>{tension.polarity}</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-obsidian/60 border border-starlight-gold/15">
                      <span className="text-starlight-gold font-medium block">Astroloji Tarafı:</span>
                      <span className="text-nebula-gray">{tension.astrologySide}</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-obsidian/60 border border-starlight-gold/15">
                      <span className="text-starlight-gold font-medium block">Numeroloji Tarafı:</span>
                      <span className="text-nebula-gray">{tension.numerologySide}</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-cosmic-plum/60 border border-starlight-gold/20 text-xs">
                    <span className="text-starlight-gold font-medium block mb-1">Denge ve Çözüm Anahtarı:</span>
                    <p className="text-moonlight-ivory/90 leading-relaxed font-light">
                      {tension.resolution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* 7. Tab 4: Reflection Questions & Action Steps */}
      {activeTab === 'action' && (
        <div className="space-y-8">
          
          {/* Reflection Questions */}
          <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-card border border-starlight-gold/25 space-y-5">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-starlight-gold" />
              <h3 className="font-serif text-xl text-moonlight-ivory">
                Kişiselleştirilmiş Öz Yansıma Soruları
              </h3>
            </div>
            <p className="text-xs text-nebula-gray font-light">
              Bu sorular geleceğini tahmin etmek için değil; zihninin ve ruhunun derinliklerine ayna tutmak için tasarlandı.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reflectionQuestions.map((q, i) => (
                <div key={i} className="p-4 rounded-xl bg-obsidian/80 border border-starlight-gold/15 flex items-start gap-3">
                  <span className="font-serif text-starlight-gold text-sm font-semibold">{i + 1}.</span>
                  <p className="text-xs text-moonlight-ivory/90 leading-relaxed font-light italic">
                    "{q}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Suggestions */}
          <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-card border border-starlight-gold/25 space-y-5">
            <div className="flex items-center gap-3">
              <Lightbulb className="w-5 h-5 text-starlight-gold" />
              <h3 className="font-serif text-xl text-moonlight-ivory">
                Pratik ve Gerçekçi Öz Gelişim Önerileri
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {actionSuggestions.map((item, i) => (
                <div key={i} className="p-5 rounded-2xl bg-cosmic-plum/50 border border-starlight-gold/20 space-y-2">
                  <span className="text-xs text-starlight-gold font-mono tracking-wider uppercase block">
                    {item.area}
                  </span>
                  <p className="text-xs text-moonlight-ivory/90 leading-relaxed font-light">
                    {item.action}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* 8. Bottom Brand Philosophy Callout */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-obsidian-card via-cosmic-purple/30 to-obsidian-card border border-starlight-gold/20 text-center space-y-2">
        <p className="font-serif italic text-starlight-gold text-sm tracking-wide">
          "Stay in the Darkness Long Enough, and You'll Begin to See."
        </p>
        <p className="text-xs text-nebula-gray font-light max-w-xl mx-auto">
          SEBA DARK sentezi bir kader yazgısı değil; sahip olduğun eşsiz potansiyelin haritasıdır. Kendi zamanında parlaman dileğiyle.
        </p>
      </div>

    </div>
  );
}
