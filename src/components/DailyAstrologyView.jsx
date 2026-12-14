import React, { useState } from 'react';
import { calculateCurrentTransits } from '../utils/transitEngine';
import { Calendar, Orbit, Moon, Sparkles, Bookmark, Check, Hash } from 'lucide-react';

export default function DailyAstrologyView({ userProfile, userChart, numerologyData, onSaveInsight }) {
  const transits = calculateCurrentTransits(userChart);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const sunTransit = transits.currentPlanets[0];
  const moonTransit = transits.currentPlanets[1];
  const mercuryTransit = transits.currentPlanets[2];

  const personalDay = numerologyData?.cycles?.personalDay;
  const personalMonth = numerologyData?.cycles?.personalMonth;
  const personalYear = numerologyData?.cycles?.personalYear;

  const handleSaveDaily = () => {
    onSaveInsight({
      id: `daily-${Date.now()}`,
      title: `Günlük Rehberlik (${transits.dateFormatted})`,
      category: 'Günlük Astroloji',
      content: `${transits.generalForecast.headline}: ${transits.generalForecast.summary}${
        personalDay ? ` | Kişisel Gün ${personalDay.value}: ${personalDay.theme}` : ''
      }`,
      date: transits.dateFormatted
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="relative pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto space-y-8 animate-fadeIn">
      
      {/* Top Banner with Today's Date & Cosmic Rhythm */}
      <div className="cosmic-card p-6 sm:p-8 rounded-3xl border border-starlight-gold/30 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>✦ GÜNLÜK REHBERLİK & CANLI GÖKYÜZÜ EFEMERİSİ ✦</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-moonlight-ivory">
              Günlük Astroloji & Kişisel Rehberlik
            </h1>
            <p className="text-sm text-nebula-gray font-light max-w-xl">
              Gökyüzünün gerçek zamanlı gezegen geçişlerini, doğum haritandaki tetiklenen evleri ve bugünün Kişisel Gün numerolojik titreşimini tek ekranda keşfet.
            </p>
          </div>

          {/* Date & Moon Phase Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-cosmic-plum/90 border border-starlight-gold/40 text-center min-w-[230px] shadow-lg">
            <span className="text-[10px] text-starlight-gold uppercase tracking-widest font-mono">
              Bugünün Tarihi
            </span>
            <div className="font-serif text-xl sm:text-2xl font-bold text-moonlight-ivory mt-0.5">
              {transits.dateFormatted}
            </div>
            <div className="mt-2 text-xs font-semibold text-starlight-gold px-2.5 py-1 rounded-full bg-starlight-gold/15 border border-starlight-gold/30 flex items-center justify-center gap-1.5">
              <Moon className="w-3.5 h-3.5" />
              <span>{transits.moonPhase} ({transits.moonIllumination})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Daily Numerology + Sky Guidance Banner */}
      {personalDay && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="cosmic-card p-5 rounded-2xl border border-starlight-gold/30 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-starlight-gold/15 border border-starlight-gold/40 flex items-center justify-center font-serif text-2xl font-bold text-starlight-gold shrink-0">
              {personalDay.value}
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-starlight-gold">
                Kişisel Gün Titreşimi
              </span>
              <div className="text-sm font-serif text-moonlight-ivory">{personalDay.title}</div>
              <p className="text-[11px] text-nebula-gray font-light leading-snug">{personalDay.theme}</p>
            </div>
          </div>

          <div className="cosmic-card p-5 rounded-2xl border border-starlight-gold/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cosmic-purple/40 border border-starlight-gold/30 flex items-center justify-center font-serif text-2xl font-bold text-starlight-gold shrink-0">
              {personalMonth.value}
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-starlight-gold">
                Kişisel Ay Ruhu
              </span>
              <div className="text-sm font-serif text-moonlight-ivory">{personalMonth.title}</div>
              <p className="text-[11px] text-nebula-gray font-light leading-snug">{personalMonth.theme}</p>
            </div>
          </div>

          <div className="cosmic-card p-5 rounded-2xl border border-starlight-gold/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cosmic-plum/70 border border-starlight-gold/30 flex items-center justify-center font-serif text-2xl font-bold text-starlight-gold shrink-0">
              {personalYear.value}
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-starlight-gold">
                {personalYear.year} Kişisel Yıl
              </span>
              <div className="text-sm font-serif text-moonlight-ivory">{personalYear.title}</div>
              <p className="text-[11px] text-nebula-gray font-light leading-snug">{personalYear.theme}</p>
            </div>
          </div>
        </div>
      )}

      {/* 2-Column: General Daily Influences vs. Personalized Daily Impact */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (6 Cols): General Astrological Influences of the Day */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="cosmic-card rounded-3xl p-6 sm:p-7 border border-starlight-gold/25 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono tracking-wider uppercase text-starlight-gold border border-starlight-gold/25 px-2.5 py-0.5 rounded-full bg-cosmic-plum">
                Kolektif Gökyüzü İklimi
              </span>
              <button
                onClick={handleSaveDaily}
                className="btn-cosmic-ghost p-2 rounded-lg text-starlight-gold hover:text-white transition-colors"
                title="Günün yorumunu kaydet"
              >
                {savedSuccess ? <Check className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
              </button>
            </div>

            <h3 className="font-serif text-2xl text-moonlight-ivory">
              {transits.generalForecast.headline}
            </h3>

            <p className="text-sm text-moonlight-soft/90 leading-relaxed font-light">
              {transits.generalForecast.summary}
            </p>

            <div className="pt-3 border-t border-starlight-gold/15 flex items-center justify-between text-xs text-nebula-gray">
              <span>Günün Kozmik Uyum Skoru</span>
              <span className="font-mono text-starlight-gold font-bold text-sm">%{transits.generalForecast.rhythmScore}</span>
            </div>
          </div>

          {/* Current Planetary Placements List (All 10 Planets + North Node) */}
          <div className="cosmic-card rounded-3xl p-6 border border-starlight-gold/25 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-starlight-gold font-semibold">
                <Orbit className="w-4 h-4" />
                <span>Anlık Gezegen Konumları (Kepler Efemerisi)</span>
              </div>
              <span className="text-[10px] font-mono text-nebula-gray">Canlı</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {transits.currentPlanets.map((p) => (
                <div key={p.id} className="p-3 rounded-xl bg-obsidian/70 border border-starlight-gold/15 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-starlight-gold font-serif text-sm w-4">{p.symbol}</span>
                    <div>
                      <div className="font-medium text-moonlight-ivory">{p.name}</div>
                      <div className="text-[10px] text-nebula-gray">{p.activatedHouse}. Ev</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-starlight-gold font-mono">
                      {p.signSymbol} {p.sign}
                    </div>
                    <div className="text-[10px] text-nebula-gray font-mono flex items-center justify-end gap-1">
                      <span>{p.formattedDegree}</span>
                      {p.isRetro && p.id !== 'northNode' && (
                        <span className="px-1 rounded bg-red-500/20 text-red-300 text-[9px] font-bold">Rx</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (6 Cols): Personalized Daily Interpretations Based on User's Natal Chart */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="cosmic-card rounded-3xl p-6 sm:p-7 border border-starlight-gold/40 shadow-2xl relative overflow-hidden space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono tracking-wider uppercase text-starlight-gold border border-starlight-gold/40 px-3 py-0.5 rounded-full bg-starlight-gold/15 font-semibold">
                Sana Özel Günlük Rehberlik
              </span>
              <span className="text-xs text-nebula-gray font-serif">
                {userProfile?.name || 'Star Soul'} Haritası
              </span>
            </div>

            <h3 className="font-serif text-2xl text-moonlight-ivory">
              Gezegen Geçişleri Evlerini Nasıl Etkiliyor?
            </h3>

            {/* Activated House Insights */}
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-cosmic-plum/70 border border-starlight-gold/20 space-y-1">
                <div className="text-xs font-semibold text-starlight-gold flex items-center justify-between">
                  <span>☉ Transit Güneş ({sunTransit.sign}): {sunTransit.activatedHouse}. Evinde</span>
                  <span className="font-mono text-[10px]">{sunTransit.formattedDegree}</span>
                </div>
                <p className="text-xs text-moonlight-soft font-light leading-relaxed">
                  Yaşam enerjisi haritandaki {sunTransit.activatedHouse}. evin konularını aydınlatıyor. Kişisel hedeflerine odaklanmak ve {sunTransit.element} elementinin canlılığıyla adım atmak için uygun bir berraklık içindesin.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-cosmic-plum/70 border border-starlight-gold/20 space-y-1">
                <div className="text-xs font-semibold text-starlight-gold flex items-center justify-between">
                  <span>☽ Transit Ay ({moonTransit.sign}): {moonTransit.activatedHouse}. Evinde</span>
                  <span className="font-mono text-[10px]">{moonTransit.formattedDegree}</span>
                </div>
                <p className="text-xs text-moonlight-soft font-light leading-relaxed">
                  Duygusal radarın şu an {moonTransit.activatedHouse}. ev dinamiklerine odaklı. {moonTransit.sign} doğasının getirdiği {moonTransit.element.toLowerCase()} enerjisiyle empati ve iç huzuru ön planda tutmak günün verimini artıracaktır.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-cosmic-plum/70 border border-starlight-gold/20 space-y-1">
                <div className="text-xs font-semibold text-starlight-gold flex items-center justify-between">
                  <span>
                    ☿ Transit Merkür ({mercuryTransit.sign}): {mercuryTransit.activatedHouse}. Evinde ({mercuryTransit.isRetro ? 'Retro' : 'Direkt'})
                  </span>
                  <span className="font-mono text-[10px]">{mercuryTransit.formattedDegree}</span>
                </div>
                <p className="text-xs text-moonlight-soft font-light leading-relaxed">
                  {mercuryTransit.isRetro
                    ? 'Merkür retrosu zihinsel projelerde yarım kalmış detayları gözden geçirmek ve sözleşmeleri iki kez kontrol etmek için idealdir.'
                    : 'Merkür’ün direkt hareketi iletişim, öğrenme ve net kararlar alma konusunda zihnini destekliyor.'}
                </p>
              </div>
            </div>

            {/* Real-Time Transit-to-Natal Aspects */}
            {transits.transitAspects && transits.transitAspects.length > 0 && (
              <div className="p-4 rounded-xl bg-obsidian/80 border border-starlight-gold/20 space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-starlight-gold">
                  ✦ Bugünün Doğum Haritana Açıları
                </div>
                <div className="space-y-1.5">
                  {transits.transitAspects.slice(0, 4).map((ta, idx) => (
                    <div key={idx} className="text-xs flex items-center justify-between text-moonlight-soft/90">
                      <span>
                        <span className="text-starlight-gold">{ta.transitSymbol}</span> {ta.transitPlanet} {ta.aspectSymbol}{' '}
                        <span className="text-starlight-gold">{ta.natalSymbol}</span> Natal {ta.natalPlanet}
                      </span>
                      <span className="text-[10px] font-mono text-nebula-gray">
                        {ta.aspectName} ({ta.orb}°)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-starlight-gold/10 border border-starlight-gold/30 text-xs text-moonlight-ivory/90 leading-relaxed font-light">
              <span className="font-semibold text-starlight-gold">✦ Günün Bütünsel Tavsiyesi: </span>
              {personalDay
                ? `Kişisel Gün ${personalDay.value} (${personalDay.title}) enerjisini ${moonTransit.activatedHouse}. ev temalarınla birleştir; kendi zamanında ve ritminde ilerle.`
                : '"Stay in the darkness long enough, and you\'ll begin to see." Dış dünyanın gürültüsüne değil, kendi evreninin dinginliğine güven.'}
            </div>
          </div>

          {/* Upcoming Celestial Events Calendar */}
          <div className="cosmic-card rounded-3xl p-6 border border-starlight-gold/25 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-starlight-gold font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Yaklaşan Önemli Göksel Olaylar</span>
            </div>

            <div className="space-y-2.5">
              {transits.upcomingEvents.map((evt, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-obsidian-light/80 border border-starlight-gold/15 flex items-start justify-between gap-3 text-xs">
                  <div>
                    <div className="font-semibold text-moonlight-ivory flex items-center gap-2">
                      <span>{evt.title}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-cosmic-purple/60 text-starlight-gold border border-starlight-gold/20">
                        {evt.type}
                      </span>
                    </div>
                    <div className="text-[11px] text-nebula-gray mt-0.5">{evt.impact}</div>
                  </div>
                  <span className="font-mono text-starlight-gold text-[11px] whitespace-nowrap">{evt.date}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
