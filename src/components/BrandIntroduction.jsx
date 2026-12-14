import React from 'react';
import { Sparkles, Compass, Moon } from 'lucide-react';
import { BRAND } from '../data/brandContent';

export default function BrandIntroduction() {
  return (
    <section id="brand-intro" className="relative py-28 overflow-hidden border-t border-starlight-gold/10">
      {/* Background radial glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cosmic-purple/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Visual Column: Hero Emblem Artwork */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-starlight-gold/30 shadow-2xl group">
              <img
                src="/assets/branding/hero-emblem.jpg"
                alt="SEBA DARK Celestial Emblem"
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
              
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-obsidian/85 backdrop-blur-md border border-starlight-gold/20">
                <div className="flex items-center gap-2 text-starlight-gold text-xs tracking-widest uppercase mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Kozmik Felsefe</span>
                </div>
                <p className="font-serif italic text-sm text-moonlight-ivory">
                  "{BRAND.philosophy}"
                </p>
              </div>
            </div>
          </div>

          {/* Right Text Column: Exact Editorial Brand Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
              <span className="w-8 h-[1px] bg-starlight-gold/60" />
              <span>✦ SEBA DARK HİKÂYESİ</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide leading-tight">
              Kendi Evrenini Keşfet
            </h2>

            {/* Exact Brand Introduction Paragraphs */}
            <div className="space-y-4 text-base sm:text-lg text-moonlight-soft/90 leading-relaxed font-light">
              <p className="border-l-2 border-starlight-gold/50 pl-4 italic font-serif text-starlight-light/95 text-lg sm:text-xl">
                "Her insanın içinde keşfedilmeyi bekleyen bir evren vardır. Her doğum haritası kendine özgü bir hikâye, her yaşam döngüsü yeni bir farkındalık, her deneyim ise kendimizi tanımaya açılan başka bir kapıdır."
              </p>
              
              <p className="text-nebula-gray/90 text-sm sm:text-base leading-relaxed pt-2">
                "SEBA DARK, yapay zekâ ve astrolojiyi bir araya getirerek seni kendi evreninin derinliklerine davet eden kişisel bir keşif platformudur."
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-starlight-gold/15">
              <div className="p-4 rounded-xl bg-cosmic-plum/40 border border-starlight-gold/15">
                <div className="text-starlight-gold text-xs tracking-wider uppercase mb-1 font-semibold flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Kişiselleştirilmiş</span>
                </div>
                <p className="text-xs text-nebula-gray">
                  Doğum anındaki tam astronomik koordinatlarla bireysel harita sentezi.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-cosmic-plum/40 border border-starlight-gold/15">
                <div className="text-starlight-gold text-xs tracking-wider uppercase mb-1 font-semibold flex items-center gap-1.5">
                  <Moon className="w-3.5 h-3.5" />
                  <span>Döngüsel Farkındalık</span>
                </div>
                <p className="text-xs text-nebula-gray">
                  Geçmiş, şimdi ve geleceğin kozmik ritimlerini bütünsel anlama.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
