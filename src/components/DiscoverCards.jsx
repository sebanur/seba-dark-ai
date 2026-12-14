import React from 'react';
import {
  CircleDot,
  UserCheck,
  HeartHandshake,
  TrendingUp,
  Home,
  Clock,
  Infinity as InfinityIcon,
  Orbit,
  Bot,
  ArrowRight
} from 'lucide-react';
import { BRAND } from '../data/brandContent';

export default function DiscoverCards({ onOpenBirthChart, onOpenAI }) {
  const iconMap = {
    CircleDot,
    UserCheck,
    HeartHandshake,
    TrendingUp,
    Home,
    Clock,
    Infinity: InfinityIcon,
    Orbit,
    Bot
  };

  const handleCardClick = (id) => {
    if (id === 'natal-chart' || id === 'personal-analysis') {
      onOpenBirthChart();
    } else if (id === 'ai-astrologer') {
      onOpenAI();
    } else if (id === 'life-journey') {
      const el = document.getElementById('life-journey');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'love-relationships') {
      const el = document.getElementById('synastry');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'career-wealth') {
      const el = document.getElementById('career');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onOpenBirthChart();
    }
  };

  return (
    <section id="discover" className="relative py-28 overflow-hidden border-t border-starlight-gold/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
            <span>✦ DİJİTAL KOZMOLOJİ ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide">
            Kendi Evreninin Kapılarını Arala
          </h2>
          <p className="text-sm sm:text-base text-nebula-gray font-light">
            Gökyüzünün derinliklerinden gelen kadim sembolleri, modern yapay zekânın analitik gücüyle harmanlayan 9 temel keşif alanı.
          </p>
        </div>

        {/* 9 Capability Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRAND.capabilities.map((item) => {
            const Icon = iconMap[item.icon] || CircleDot;
            return (
              <div
                key={item.id}
                onClick={() => handleCardClick(item.id)}
                className="cosmic-card rounded-2xl p-7 flex flex-col justify-between border border-starlight-gold/20 hover:border-starlight-gold/60 cursor-pointer group transition-all duration-300 relative overflow-hidden"
              >
                {/* Background soft ambient gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />

                <div className="relative z-10">
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-cosmic-purple/60 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold group-hover:scale-110 group-hover:border-starlight-gold transition-all duration-300 shadow-lg">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] tracking-wider uppercase font-medium px-2.5 py-1 rounded-full bg-cosmic-plum/80 text-starlight-gold/90 border border-starlight-gold/25">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="font-serif text-2xl text-moonlight-ivory tracking-wide mb-1.5 group-hover:text-starlight-gold transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-xs text-starlight-gold/80 font-medium mb-3.5 tracking-wide">
                    {item.tagline}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-nebula-gray leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                {/* Bottom CTA trigger */}
                <div className="relative z-10 pt-5 mt-5 border-t border-starlight-gold/10 flex items-center justify-between text-xs text-starlight-gold/70 group-hover:text-starlight-gold transition-colors">
                  <span className="tracking-wider uppercase text-[11px] font-medium">Modülü Başlat</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
