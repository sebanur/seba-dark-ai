import React from 'react';
import { Briefcase, TrendingUp, Sparkles, Award, Globe, Cpu, Palette } from 'lucide-react';

export default function CareerWealthSection() {
  return (
    <section id="career" className="relative py-28 overflow-hidden border-t border-starlight-gold/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>✦ KARİYER & PARA ANALİZİ ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide">
            Potansiyelini Başarıya Dönüştür
          </h2>
          <p className="text-sm sm:text-base text-nebula-gray font-light">
            Tepe Noktası (MC) ve finansal evlerinin sunduğu kozmik ipuçlarıyla kariyer yolculuğunu stratejik ve bilinçli planla.
          </p>
        </div>

        {/* Career & Wealth Interactive Showcase (Matching Mobile Mockup) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Atmospheric Golden Portal Card (Direct from Mockup) */}
          <div className="lg:col-span-6 relative">
            <div className="cosmic-card rounded-3xl p-8 border border-starlight-gold/30 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[460px]">
              
              {/* Cosmic Portal Background Art */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-cosmic-purple/40 to-transparent opacity-90 pointer-events-none" />
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-starlight-gold/20 rounded-full blur-3xl pointer-events-none" />

              {/* Portal Graphic Representation */}
              <div className="relative z-10 flex flex-col items-center justify-center my-6">
                <div className="relative w-36 h-48 rounded-t-full border border-starlight-gold/40 bg-gradient-to-b from-starlight-gold/30 to-cosmic-plum/60 flex items-center justify-center shadow-[0_0_30px_rgba(216,189,138,0.3)]">
                  {/* Glowing celestial star */}
                  <div className="w-8 h-8 rounded-full bg-starlight-gold animate-ping opacity-75" />
                  <div className="absolute w-5 h-5 rounded-full bg-moonlight-ivory shadow-[0_0_20px_#D8BD8A]" />
                  {/* Subtle steps */}
                  <div className="absolute bottom-2 left-4 right-4 h-[1px] bg-starlight-gold/60" />
                  <div className="absolute bottom-5 left-6 right-6 h-[1px] bg-starlight-gold/40" />
                  <div className="absolute bottom-8 left-8 right-8 h-[1px] bg-starlight-gold/30" />
                </div>
              </div>

              {/* Mockup Quote & Natural Talents */}
              <div className="relative z-10 space-y-4 text-center">
                <p className="text-sm sm:text-base text-moonlight-ivory font-light leading-relaxed">
                  "Doğal yeteneklerin; <span className="text-starlight-gold font-medium">analiz, iletişim ve teknoloji</span> alanlarında öne çıkıyor."
                </p>

                {/* Career Potential Bar */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex items-center justify-between text-xs text-starlight-gold font-medium">
                    <span>Kariyer Potansiyelin</span>
                    <span className="font-mono text-base font-bold text-moonlight-ivory">%92</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-obsidian border border-starlight-gold/30 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-starlight-gold/60 via-starlight-gold to-moonlight-ivory w-[92%] shadow-[0_0_12px_rgba(216,189,138,0.6)]" />
                  </div>
                </div>

                {/* 3 Pill Badges */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <span className="px-3 py-1 rounded-full text-[11px] bg-cosmic-plum/90 border border-starlight-gold/30 text-starlight-gold flex items-center gap-1.5">
                    <Palette className="w-3 h-3" />
                    <span>Yaratıcı projeler</span>
                  </span>
                  <span className="px-3 py-1 rounded-full text-[11px] bg-cosmic-plum/90 border border-starlight-gold/30 text-starlight-gold flex items-center gap-1.5">
                    <Cpu className="w-3 h-3" />
                    <span>Teknoloji ve inovasyon</span>
                  </span>
                  <span className="px-3 py-1 rounded-full text-[11px] bg-cosmic-plum/90 border border-starlight-gold/30 text-starlight-gold flex items-center gap-1.5">
                    <Globe className="w-3 h-3" />
                    <span>Uluslararası fırsatlar</span>
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: In-Depth Astrological Houses Breakdown */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* 10th House (MC) */}
            <div className="cosmic-card p-5 rounded-2xl border border-starlight-gold/20 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-starlight-gold text-xs font-semibold uppercase">
                  <Award className="w-4 h-4" />
                  <span>10. Ev (Tepe Noktası - MC)</span>
                </div>
                <span className="text-xs font-mono text-starlight-gold/70">Toplumsal Zirve</span>
              </div>
              <h4 className="font-serif text-lg text-moonlight-ivory">
                Stratejik Liderlik & Özgün İtibar
              </h4>
              <p className="text-xs sm:text-sm text-nebula-gray leading-relaxed font-light">
                Kariyer tepe noktan, rutin işler yerine vizyoner, bağımsız ve ilham veren rollerde parlayacağını gösteriyor. Kendi zamanında parlamak için sabırlı adımlarla uzmanlık inşa etmelisin.
              </p>
            </div>

            {/* 2nd House (Maddi Değerler) */}
            <div className="cosmic-card p-5 rounded-2xl border border-starlight-gold/20 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-starlight-gold text-xs font-semibold uppercase">
                  <TrendingUp className="w-4 h-4" />
                  <span>2. Ev (Gelir & Bereket Döngüsü)</span>
                </div>
                <span className="text-xs font-mono text-starlight-gold/70">Öz Değer</span>
              </div>
              <h4 className="font-serif text-lg text-moonlight-ivory">
                Yaratıcı Zeka ile Finansal Genişleme
              </h4>
              <p className="text-xs sm:text-sm text-nebula-gray leading-relaxed font-light">
                Para akışın, başkalarını taklit etmekten değil; sahip olduğun özgün yetenekleri teknoloji ve estetikle birleştirdiğin projelerden besleniyor.
              </p>
            </div>

            {/* 8. Ev & Jüpiter Döngüsü */}
            <div className="cosmic-card p-5 rounded-2xl border border-starlight-gold/20 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-starlight-gold text-xs font-semibold uppercase">
                  <Sparkles className="w-4 h-4" />
                  <span>8. Ev (Ortak Kaynaklar & Dönüşüm)</span>
                </div>
                <span className="text-xs font-mono text-starlight-gold/70">Kolektif Güç</span>
              </div>
              <h4 className="font-serif text-lg text-moonlight-ivory">
                Yatırımlar & Ortaklı Büyüme
              </h4>
              <p className="text-xs sm:text-sm text-nebula-gray leading-relaxed font-light">
                Ortaklıklar ve uzun vadeli yatırımlarda sezgilerin en büyük rehberin. Krizleri fırsata çevirme refleksin doğuştan güçlü.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
