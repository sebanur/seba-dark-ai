import React from 'react';
import { Sparkles, ArrowDown, Compass } from 'lucide-react';

export default function SimpleHero({ onScrollToForm }) {
  return (
    <section className="relative pt-32 pb-16 flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Ambient Celestial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cosmic-purple/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] h-[200px] bg-starlight-gold/15 rounded-full blur-[90px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 flex flex-col items-center">
        
        {/* Brand Top Emblem Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cosmic-plum/70 border border-starlight-gold/30 text-starlight-gold text-xs tracking-[0.22em] uppercase mb-8 shadow-[0_0_15px_rgba(216,189,138,0.15)]">
          <Sparkles className="w-3.5 h-3.5 text-starlight-gold" />
          <span>✦ SEBA DARK • Shine in Your Own Time</span>
        </div>

        {/* Uploaded Emblem Artwork Banner */}
        <div className="relative w-full max-w-2xl mb-8 rounded-2xl overflow-hidden border border-starlight-gold/25 shadow-2xl group">
          <img
            src="/assets/branding/hero-emblem.jpg"
            alt="SEBA DARK Celestial Horizon"
            className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />
          
          <div className="absolute bottom-4 left-0 right-0 text-center px-4">
            <span className="font-serif italic text-xs sm:text-sm text-starlight-light/90 tracking-wider">
              "Stay in the Darkness Long Enough, and You'll Begin to See."
            </span>
          </div>
        </div>

        {/* Clear Required Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-moonlight-ivory tracking-[0.06em] font-normal leading-tight mb-4">
          Discover Your Own Universe.
        </h1>

        {/* Short Supporting Message */}
        <p className="text-base sm:text-xl text-starlight-gold/90 font-light max-w-2xl mx-auto leading-relaxed mb-8">
          Enter your birth details and discover the story written in your stars.
        </p>

        {/* Prominent CTA */}
        <button
          onClick={onScrollToForm}
          className="btn-gold px-9 py-4 rounded-full text-xs sm:text-sm tracking-[0.2em] uppercase font-bold flex items-center gap-3 shadow-[0_0_30px_rgba(216,189,138,0.35)] group"
        >
          <Compass className="w-4 h-4 text-obsidian" />
          <span>Create My Birth Chart</span>
          <ArrowDown className="w-4 h-4 text-obsidian group-hover:translate-y-1 transition-transform" />
        </button>

      </div>
    </section>
  );
}
