import React from 'react';
import { Compass, Sparkles, Flame } from 'lucide-react';
import { BRAND } from '../data/brandContent';

export default function BrandManifesto() {
  const icons = {
    mission: Compass,
    vision: Sparkles,
    purpose: Flame
  };

  return (
    <section id="manifesto" className="relative py-28 overflow-hidden bg-obsidian-light/40 border-t border-starlight-gold/10">
      {/* Background ambient lighting */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[800px] h-[300px] bg-cosmic-purple/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
            <span>✦ MANİFESTO ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide">
            Kozmik Bir Uyanış Manifestosu
          </h2>
          <p className="text-sm sm:text-base text-nebula-gray font-light">
            SEBA DARK yalnızca burçları yorumlayan bir araç değil; insanın kendi içsel galaksisini tanıması için inşa edilmiş dijital bir tapınaktır.
          </p>
        </div>

        {/* 3 Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BRAND.pillars.map((pillar, idx) => {
            const Icon = icons[pillar.id] || Sparkles;
            return (
              <div
                key={pillar.id}
                className="cosmic-card rounded-2xl p-8 flex flex-col justify-between border border-starlight-gold/20 relative group hover:-translate-y-1.5 transition-all duration-500 overflow-hidden"
              >
                {/* Subtle cosmic corner accent */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-starlight-gold/10 to-transparent pointer-events-none" />

                <div>
                  {/* Top Tag & Number */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-starlight-gold/80 border border-starlight-gold/30 px-3 py-1 rounded-full bg-cosmic-plum/60">
                      {pillar.tag}
                    </span>
                    <span className="font-serif text-starlight-gold/40 text-xl font-light">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/40 flex items-center justify-center text-starlight-gold group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(216,189,138,0.3)] transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-2xl text-moonlight-ivory tracking-wide group-hover:text-starlight-gold transition-colors">
                      {pillar.title}
                    </h3>
                  </div>

                  {/* Exact Turkish Description */}
                  <p className="text-sm text-moonlight-soft/85 leading-relaxed font-light text-justify">
                    "{pillar.description}"
                  </p>
                </div>

                {/* Bottom Astrological Accent */}
                <div className="pt-6 mt-6 border-t border-starlight-gold/10 flex items-center justify-between text-xs text-starlight-gold/60 font-serif">
                  <span className="tracking-widest uppercase text-[10px]">SEBA DARK Evreni</span>
                  <span className="text-base text-starlight-gold">{pillar.symbol}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
