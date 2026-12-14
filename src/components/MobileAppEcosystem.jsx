import React, { useState } from 'react';
import { Smartphone, Laptop, Sparkles, Check, ArrowRight, Eye } from 'lucide-react';
import { BRAND } from '../data/brandContent';

export default function MobileAppEcosystem({ onOpenBirthChart, onOpenAI }) {
  const [activeScreen, setActiveScreen] = useState('ecosystem'); // 'ecosystem' | 'design-system'

  return (
    <section id="ecosystem" className="relative py-28 overflow-hidden border-t border-starlight-gold/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
            <Smartphone className="w-3.5 h-3.5" />
            <span>✦ KUSURSUZ EKOSİSTEM ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide">
            Cebindeki Kozmik Evren
          </h2>
          <p className="text-sm sm:text-base text-nebula-gray font-light">
            Web ve mobil deneyimi tek bir ruhta birleştiren, her an yanında olan lüks dijital astroloji ekosistemi.
          </p>

          {/* Toggle between Ecosystem and Design System */}
          <div className="inline-flex p-1 rounded-full bg-cosmic-plum/80 border border-starlight-gold/25 mt-4">
            <button
              onClick={() => setActiveScreen('ecosystem')}
              className={`px-5 py-2 rounded-full text-xs font-medium transition-all ${
                activeScreen === 'ecosystem'
                  ? 'bg-starlight-gold text-obsidian font-bold shadow-[0_0_15px_rgba(216,189,138,0.3)]'
                  : 'text-nebula-gray hover:text-moonlight-ivory'
              }`}
            >
              Uygulama & Web Arayüzleri
            </button>
            <button
              onClick={() => setActiveScreen('design-system')}
              className={`px-5 py-2 rounded-full text-xs font-medium transition-all ${
                activeScreen === 'design-system'
                  ? 'bg-starlight-gold text-obsidian font-bold shadow-[0_0_15px_rgba(216,189,138,0.3)]'
                  : 'text-nebula-gray hover:text-moonlight-ivory'
              }`}
            >
              Tasarım Dili & Tipografi
            </button>
          </div>
        </div>

        {/* Big Interactive Asset Presentation Container */}
        <div className="relative group max-w-6xl mx-auto">
          <div className="absolute -inset-1 bg-gradient-to-r from-starlight-gold/20 via-cosmic-purple/40 to-starlight-gold/20 rounded-3xl blur-2xl opacity-60 group-hover:opacity-90 transition-opacity duration-700" />
          
          <div className="relative rounded-3xl overflow-hidden border border-starlight-gold/30 bg-obsidian-card/95 shadow-2xl">
            {/* Top Toolbar */}
            <div className="px-6 py-3.5 border-b border-starlight-gold/15 bg-obsidian-light/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-starlight-gold/60" />
                <span className="font-serif text-sm tracking-widest text-moonlight-ivory uppercase">
                  SEBA DARK ✦ {activeScreen === 'ecosystem' ? 'Mobil & Masaüstü Ekosistemi' : 'Görsel Tasarım Sistemi'}
                </span>
              </div>
              <div className="text-xs text-starlight-gold/80 font-mono tracking-wider hidden sm:block">
                #080A12 • #2A1B3F • #D8BD8A
              </div>
            </div>

            {/* Displaying Uploaded Assets Faithfully */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-obsidian overflow-hidden">
              <img
                src={
                  activeScreen === 'ecosystem'
                    ? '/assets/branding/platform-ecosystem.jpg'
                    : '/assets/branding/brand-design-system.jpg'
                }
                alt="SEBA DARK Ekosistem ve Tasarım Sistemi"
                className="w-full h-full object-cover object-center transform group-hover:scale-[1.01] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Bottom Info Bar */}
            <div className="p-6 bg-obsidian-light/90 border-t border-starlight-gold/15 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-cosmic-purple/60 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-moonlight-ivory">Doğum Haritası & Transitler</div>
                  <div className="text-[11px] text-nebula-gray">Tüm cihazlarda kesintisiz gerçek zamanlı senkronizasyon</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-cosmic-purple/60 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-moonlight-ivory">Yapay Zekâ Astroloğu</div>
                  <div className="text-[11px] text-nebula-gray">Sesli ve yazılı bilge rehber her an parmaklarının ucunda</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-cosmic-purple/60 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-moonlight-ivory">GFS Didot & Manrope</div>
                  <div className="text-[11px] text-nebula-gray">Uluslararası lüks teknoloji standardında tipografi</div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
