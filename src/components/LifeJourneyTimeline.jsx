import React, { useState } from 'react';
import { Clock, Sparkles, CheckCircle2, ChevronRight, Compass, ShieldAlert } from 'lucide-react';

export default function LifeJourneyTimeline() {
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'past' | 'present' | 'future'
  const [selectedPhase, setSelectedPhase] = useState('2020-2030');

  const timelinePhases = [
    {
      id: '1999-2011',
      years: '1999 – 2011',
      title: 'Keşif ve Öğrenme Dönemi',
      age: '0 – 12 Yaş',
      category: 'past',
      status: 'Tamamlandı',
      theme: 'Kökler, Aile ve Dünyayı Tanıma',
      description: 'Çocukluk evresi; Ay ve 4. ev dinamiklerinin baskın olduğu, duygusal güvenliğin ve ilk temel merakın inşa edildiği biçimlendirici süreç.',
      astrologicalTransit: 'İlk Jüpiter Dönüşü (12 Yaş)'
    },
    {
      id: '2011-2020',
      years: '2011 – 2020',
      title: 'Kendini Arama Süreci',
      age: '13 – 22 Yaş',
      category: 'past',
      status: 'Tamamlandı',
      theme: 'Kimlik Arayışı ve Sosyal Bağımsızlık',
      description: 'Merkür ve Venüs odaklı iletişim patlaması; içsel değerlerin, bireyselleşmenin ve ilk bağımsız yaşam kararlarının filizlendiği dönem.',
      astrologicalTransit: 'Uranüs Sekstili ve İkinci Jüpiter Döngüsü'
    },
    {
      id: '2020-2030',
      years: '2020 – 2030',
      title: 'Dönüşüm ve Güçlenme',
      age: '23 – 33 Yaş',
      category: 'present',
      status: 'Aktif Döngü',
      highlighted: true,
      theme: 'Satürn Dönüşü, Kariyer İnşası ve Derin Olgunlaşma',
      description: 'Hayatının en kritik yapılandırma dönemi. Satürn Dönüşü (28-30 yaş) ile çocuksu beklentiler yerini gerçek güce, kalıcı kariyer başarılarına ve otantik bir yaşam felsefesine bırakıyor.',
      astrologicalTransit: 'Satürn Dönüşü (Saturn Return - 28-30 Yaş)'
    },
    {
      id: '2030-plus',
      years: '2030+',
      title: 'Başarı ve İstikrar',
      age: '33+ Yaş',
      category: 'future',
      status: 'Gelecek Rota',
      theme: 'Liderlik, Miras Bırakma ve Ruhsal Bütünlük',
      description: 'Kazanılan tecrübelerin meyve verdiği, toplumda otorite ve saygı kazanılan, ruhsal bilgelikle harmanlanmış zirve yaşam fazı.',
      astrologicalTransit: 'Uranüs Karşıtlığı ve Kiron Şifalanması'
    }
  ];

  const filteredPhases = timelinePhases.filter((p) => {
    if (activeFilter === 'past') return p.category === 'past';
    if (activeFilter === 'present') return p.category === 'present';
    if (activeFilter === 'future') return p.category === 'future';
    return true;
  });

  const activePhaseData = timelinePhases.find((p) => p.id === selectedPhase) || timelinePhases[2];

  return (
    <section id="life-journey" className="relative py-28 overflow-hidden bg-obsidian-light/30 border-t border-starlight-gold/10">
      {/* Background celestial orbit line */}
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-starlight-gold/20 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
            <Clock className="w-3.5 h-3.5" />
            <span>✦ YAŞAM YOLCULUĞU VE ZAMAN ÇİZELGESİ ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide">
            Kozmik Zaman Çizelgesi
          </h2>
          <p className="text-sm sm:text-base text-nebula-gray font-light">
            Hayat rastlantılardan ibaret değildir; her evrenin, gezegenlerin döngüsel ritimleriyle senkronize işleyen bir zamanlaması vardır.
          </p>

          {/* Filter Pills */}
          <div className="inline-flex p-1 rounded-full bg-cosmic-plum/80 border border-starlight-gold/25 mt-4">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                activeFilter === 'all'
                  ? 'bg-starlight-gold text-obsidian font-semibold'
                  : 'text-nebula-gray hover:text-moonlight-ivory'
              }`}
            >
              Tümü
            </button>
            <button
              onClick={() => setActiveFilter('past')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                activeFilter === 'past'
                  ? 'bg-starlight-gold text-obsidian font-semibold'
                  : 'text-nebula-gray hover:text-moonlight-ivory'
              }`}
            >
              Geçmiş
            </button>
            <button
              onClick={() => setActiveFilter('present')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                activeFilter === 'present'
                  ? 'bg-starlight-gold text-obsidian font-semibold'
                  : 'text-nebula-gray hover:text-moonlight-ivory'
              }`}
            >
              Bugün
            </button>
            <button
              onClick={() => setActiveFilter('future')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                activeFilter === 'future'
                  ? 'bg-starlight-gold text-obsidian font-semibold'
                  : 'text-nebula-gray hover:text-moonlight-ivory'
              }`}
            >
              Gelecek
            </button>
          </div>
        </div>

        {/* Timeline Grid (Matching Uploaded Mockup) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Timeline List */}
          <div className="lg:col-span-6 space-y-4">
            {filteredPhases.map((phase) => {
              const isSelected = selectedPhase === phase.id;
              return (
                <div
                  key={phase.id}
                  onClick={() => setSelectedPhase(phase.id)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border relative ${
                    isSelected
                      ? 'bg-cosmic-plum/90 border-starlight-gold shadow-[0_0_25px_rgba(216,189,138,0.2)]'
                      : 'cosmic-card border-starlight-gold/15 hover:border-starlight-gold/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-sm font-semibold text-starlight-gold">
                      {phase.years}
                    </span>
                    <span
                      className={`text-[10px] tracking-wider uppercase px-2.5 py-0.5 rounded-full font-medium ${
                        phase.highlighted
                          ? 'bg-starlight-gold text-obsidian font-bold animate-pulse'
                          : 'bg-white/5 text-nebula-gray'
                      }`}
                    >
                      {phase.status}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl text-moonlight-ivory tracking-wide mb-1">
                    {phase.title}
                  </h3>
                  
                  <div className="flex items-center justify-between text-xs text-nebula-gray font-light">
                    <span>{phase.age}</span>
                    <span className="text-starlight-gold/70 flex items-center gap-1">
                      <span>Detayları İncele</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: In-Depth Astrological Inspection */}
          <div className="lg:col-span-6">
            <div className="cosmic-card rounded-3xl p-7 border border-starlight-gold/30 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-starlight-gold/15">
                <div>
                  <span className="text-[11px] font-mono text-starlight-gold tracking-widest uppercase">
                    {activePhaseData.years} • {activePhaseData.age}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-moonlight-ivory mt-1">
                    {activePhaseData.title}
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-cosmic-purple/60 border border-starlight-gold/40 flex items-center justify-center text-starlight-gold shadow-lg">
                  <Sparkles className="w-6 h-6" />
                </div>
              </div>

              {/* Theme & Astrological Transit */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-obsidian-card/80 border border-starlight-gold/20">
                  <div className="text-[11px] uppercase tracking-wider text-starlight-gold font-semibold mb-1">
                    ✦ Başlıca Kozmik Geçiş
                  </div>
                  <div className="text-sm font-medium text-moonlight-ivory">
                    {activePhaseData.astrologicalTransit}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-cosmic-plum/50 border border-starlight-gold/15">
                  <div className="text-[11px] uppercase tracking-wider text-nebula-gray font-semibold mb-1">
                    Dönem Teması
                  </div>
                  <div className="text-sm text-moonlight-soft font-light">
                    {activePhaseData.theme}
                  </div>
                </div>

                <div className="text-sm text-nebula-gray leading-relaxed font-light pt-2">
                  {activePhaseData.description}
                </div>
              </div>

              {/* Special Saturn Return Callout if active */}
              {activePhaseData.highlighted && (
                <div className="mt-6 p-4 rounded-xl bg-starlight-gold/10 border border-starlight-gold/40 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-starlight-gold flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-moonlight-ivory/90 leading-relaxed">
                    <span className="font-semibold text-starlight-gold">Satürn Dönüşü Rehberliği: </span>
                    Bu evre hayatın sana "Kendi zamanında parla" dediği kırılma noktasıdır. Yüzleştiğin sorumluluklar gelecekteki sarsılmaz kaleni oluşturur.
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
