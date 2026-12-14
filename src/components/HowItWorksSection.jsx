import React from 'react';
import { Calendar, Compass, Sparkles, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/brandContent';

export default function HowItWorksSection({ onOpenBirthChart }) {
  const icons = [Calendar, Compass, Sparkles];

  return (
    <section id="how-it-works" className="relative py-28 overflow-hidden bg-obsidian-light/30 border-t border-starlight-gold/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
            <span>✦ ÜÇ ADIMDA DÖNÜŞÜM ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide">
            Keşif Yolculuğun Nasıl Başlar?
          </h2>
          <p className="text-sm sm:text-base text-nebula-gray font-light">
            Saniyeler içinde gökyüzünün doğduğun andaki kutsal haritasına ulaş ve yaşam döngülerini anlamlandır.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Subtle connecting horizontal line on desktop */}
          <div className="hidden md:block absolute top-1/2 left-1/6 right-1/6 h-[1px] bg-gradient-to-r from-starlight-gold/10 via-starlight-gold/30 to-starlight-gold/10 pointer-events-none -translate-y-6" />

          {BRAND.howItWorks.map((step, idx) => {
            const Icon = icons[idx] || Sparkles;
            return (
              <div
                key={step.step}
                className="cosmic-card rounded-2xl p-8 border border-starlight-gold/20 flex flex-col justify-between relative group hover:-translate-y-2 transition-all duration-500"
              >
                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-2xl font-light text-starlight-gold/60 group-hover:text-starlight-gold transition-colors">
                      {step.step}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold group-hover:scale-110 group-hover:border-starlight-gold transition-all shadow-lg">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-xl sm:text-2xl text-moonlight-ivory tracking-wide mb-3 group-hover:text-starlight-gold transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-nebula-gray leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-starlight-gold/10 flex items-center justify-between text-[11px] text-starlight-gold/60">
                  <span className="uppercase tracking-widest">Aşama {step.step}</span>
                  <span className="text-starlight-gold">✦</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Central Launch Trigger */}
        <div className="text-center mt-12">
          <button
            onClick={onOpenBirthChart}
            className="btn-gold px-8 py-3.5 rounded-full text-xs sm:text-sm tracking-[0.18em] uppercase font-bold inline-flex items-center gap-3 shadow-[0_0_25px_rgba(216,189,138,0.3)]"
          >
            <Compass className="w-4 h-4 text-obsidian" />
            <span>Kişisel Haritanı Şimdi Çıkar</span>
            <ArrowRight className="w-4 h-4 text-obsidian" />
          </button>
        </div>

      </div>
    </section>
  );
}
