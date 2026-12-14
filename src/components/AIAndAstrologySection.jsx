import React from 'react';
import { Cpu, Orbit, Brain, Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function AIAndAstrologySection() {
  return (
    <section className="relative py-28 overflow-hidden border-t border-starlight-gold/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            <span>✦ İLERİ TEKNOLOJİ VE KOZMOLOJİ ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide">
            Astroloji ve Yapay Zekânın Buluştuğu Nokta
          </h2>
          <p className="text-sm sm:text-base text-nebula-gray font-light">
            Geleneksel astrolojinin sezgisel derinliği ile yapay zekânın devasa veri işleme gücünü tek bir potada eritiyoruz.
          </p>
        </div>

        {/* 2-Column Comparison & Synergy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: Astronomical Precision */}
          <div className="cosmic-card rounded-3xl p-8 border border-starlight-gold/25 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cosmic-purple/50 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold">
                <Orbit className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-moonlight-ivory tracking-wide">
                Hassas Astronomik Hesaplama
              </h3>
              <p className="text-sm text-nebula-gray leading-relaxed font-light">
                Doğduğun anda gökyüzü hangi geometriye sahipti? NASA ve JPL efemeris standartlarında çalışan algoritmalarımız; 10 temel gökcismi, asteroidler, Ay düğümleri ve 12 ev çizgisini saniyeler ve yay dakikaları hassasiyetinde belirler.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-moonlight-soft/80">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>Placidus, Equal ve Whole Sign ev sistemleri</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>Gezegen hızları, istasyoner ve retro faz analizleri</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>Mikro orb toleranslarıyla kusursuz açı geometrisi</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-starlight-gold/15 text-[11px] text-starlight-gold/70 font-mono">
              0.001° Matematiksel Kesinlik
            </div>
          </div>

          {/* Card 2: Neural AI Synthesis */}
          <div className="cosmic-card rounded-3xl p-8 border border-starlight-gold/25 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cosmic-purple/50 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-moonlight-ivory tracking-wide">
                Kişiselleştirilmiş Nöral Yorumlama
              </h3>
              <p className="text-sm text-nebula-gray leading-relaxed font-light">
                Yalnızca izole burç falları sunmak yerine; haritandaki yüzlerce çelişkili ve destekleyici açıyı bir insan zihninin asla yapamayacağı hızda sentezleyen derin öğrenme modeli. Her yorum yalnızca sana ait bir başyapıttır.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-moonlight-soft/80">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>Bütünsel psikolojik ve ruhsal arketipler</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>Özgün kariyer ve ilişki senaryoları analizi</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>Karanlıkta yol gösteren empatik ve bilge yapay zekâ</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-starlight-gold/15 text-[11px] text-starlight-gold/70 font-mono">
              Doğal Dil & Sembolik Akıl Yürütme
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
