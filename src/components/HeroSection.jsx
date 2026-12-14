import React from 'react';
import { Sparkles, ArrowRight, Compass, Clock, Bot, Eye } from 'lucide-react';
import { BRAND } from '../data/brandContent';

export default function HeroSection({ onOpenBirthChart, onOpenAI }) {
  return (
    <section className="relative min-h-screen pt-28 pb-20 flex flex-col items-center justify-center overflow-hidden">
      {/* Ambient Celestial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-cosmic-purple/30 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[350px] h-[250px] bg-starlight-gold/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center">
        {/* Subtle Brand Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cosmic-plum/70 border border-starlight-gold/30 text-starlight-gold text-xs tracking-[0.2em] uppercase mb-8 shadow-[0_0_15px_rgba(216,189,138,0.15)] animate-float">
          <span className="w-1.5 h-1.5 rounded-full bg-starlight-gold animate-ping" />
          <span>Kozmik Bilgelik & Nöral Astroloji</span>
        </div>

        {/* Main Brand Title & Emblem */}
        <div className="relative mb-4 flex flex-col items-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-starlight-gold text-2xl font-serif">✦</span>
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-[0.16em] text-moonlight-ivory font-normal leading-tight">
              SEBA DARK
            </h1>
            <span className="text-starlight-gold text-2xl font-serif">✦</span>
          </div>

          {/* Slogans */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-starlight-gold font-serif text-lg sm:text-2xl tracking-[0.12em] font-light mt-1">
            <span>"{BRAND.sloganEn}"</span>
            <span className="hidden sm:inline text-starlight-gold/40">•</span>
            <span className="text-moonlight-ivory/80 text-base sm:text-xl font-sans tracking-wide">
              "{BRAND.sloganTr}"
            </span>
          </div>
        </div>

        {/* Brand Introduction Lead */}
        <div className="max-w-2xl mx-auto mt-6 space-y-3">
          <p className="font-serif text-xl sm:text-2xl text-moonlight-ivory tracking-wide leading-relaxed font-normal">
            "Her insanın içinde keşfedilmeyi bekleyen bir evren vardır."
          </p>
          <p className="text-sm sm:text-base text-nebula-gray font-light max-w-xl mx-auto leading-relaxed">
            Yapay zekâ ve astrolojinin buluştuğu kişisel keşif yolculuğuna hoş geldin.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-9">
          <button
            onClick={onOpenBirthChart}
            className="btn-gold px-8 py-3.5 rounded-full text-xs sm:text-sm tracking-[0.18em] uppercase font-bold flex items-center gap-3 shadow-[0_0_30px_rgba(216,189,138,0.35)] group"
          >
            <Sparkles className="w-4 h-4 text-obsidian" />
            <span>Keşfe Başla</span>
            <ArrowRight className="w-4 h-4 text-obsidian group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#brand-intro"
            className="btn-cosmic-ghost px-8 py-3.5 rounded-full text-xs sm:text-sm tracking-[0.18em] uppercase font-medium flex items-center gap-2"
          >
            <Eye className="w-4 h-4 text-starlight-gold" />
            <span>SEBA DARK'ı Tanı</span>
          </a>
        </div>

        {/* Laptop Web Experience Mockup Showcase (Using uploaded asset) */}
        <div className="mt-14 w-full max-w-5xl relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-starlight-gold/20 via-cosmic-purple/40 to-starlight-gold/20 rounded-2xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-700" />
          <div className="relative rounded-2xl overflow-hidden border border-starlight-gold/30 bg-obsidian-card/90 shadow-2xl">
            {/* Top Device Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-starlight-gold/15 bg-obsidian-light/80 text-xs text-nebula-gray">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                <span className="ml-3 text-[11px] text-starlight-gold/70 font-mono tracking-wider">sebadark.com</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] tracking-wider uppercase text-starlight-gold/60 font-medium">
                <span>Astronomik Yapay Zekâ Konsolu</span>
              </div>
            </div>

            {/* Laptop Showcase Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian">
              <img
                src="/assets/branding/laptop-showcase.jpg"
                alt="SEBA DARK Web Deneyimi"
                className="w-full h-full object-cover object-center transform group-hover:scale-[1.01] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />

              {/* In-Mockup Interactive Floating Pill */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 px-5 py-2.5 rounded-full bg-obsidian/90 border border-starlight-gold/40 shadow-2xl backdrop-blur-md">
                <span className="text-starlight-gold text-xs font-serif italic">"Stay in the Darkness Long Enough, and You'll Begin to See."</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Bottom Quick Navigation Cards matching the laptop mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 w-full max-w-5xl">
          <button
            onClick={onOpenBirthChart}
            className="cosmic-card p-4 rounded-xl text-left border border-starlight-gold/20 hover:border-starlight-gold/50 transition-all flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-lg bg-cosmic-purple/40 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold group-hover:scale-110 transition-transform">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-moonlight-ivory group-hover:text-starlight-gold transition-colors">
                Doğum Haritası
              </div>
              <div className="text-[11px] text-nebula-gray">ve Detaylı Analiz</div>
            </div>
          </button>

          <a
            href="#life-journey"
            className="cosmic-card p-4 rounded-xl text-left border border-starlight-gold/20 hover:border-starlight-gold/50 transition-all flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-lg bg-cosmic-purple/40 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold group-hover:scale-110 transition-transform">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-moonlight-ivory group-hover:text-starlight-gold transition-colors">
                Kişisel Yolculuk
              </div>
              <div className="text-[11px] text-nebula-gray">ve Zaman Çizelgesi</div>
            </div>
          </a>

          <button
            onClick={onOpenAI}
            className="cosmic-card p-4 rounded-xl text-left border border-starlight-gold/20 hover:border-starlight-gold/50 transition-all flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-lg bg-cosmic-purple/40 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold group-hover:scale-110 transition-transform">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-moonlight-ivory group-hover:text-starlight-gold transition-colors">
                Yapay Zekâ
              </div>
              <div className="text-[11px] text-nebula-gray">Astroloğu Asistanı</div>
            </div>
          </button>

          <a
            href="#transits"
            className="cosmic-card p-4 rounded-xl text-left border border-starlight-gold/20 hover:border-starlight-gold/50 transition-all flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-lg bg-cosmic-purple/40 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-moonlight-ivory group-hover:text-starlight-gold transition-colors">
                Güncel Astroloji
              </div>
              <div className="text-[11px] text-nebula-gray">ve Öngörüler</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
