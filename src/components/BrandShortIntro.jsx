import React from 'react';
import { Sparkles } from 'lucide-react';

export default function BrandShortIntro() {
  return (
    <section className="relative py-20 px-6 sm:px-8 border-t border-starlight-gold/10">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>✦ SEBA DARK HAKKINDA</span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl text-moonlight-ivory tracking-wide leading-snug">
          "Her insanın içinde keşfedilmeyi bekleyen bir evren vardır."
        </h3>

        <div className="space-y-4 text-sm sm:text-base text-nebula-gray font-light leading-relaxed">
          <p>
            Her doğum haritası kendine özgü bir hikâye, her yaşam döngüsü yeni bir farkındalık, her deneyim ise kendimizi tanımaya açılan başka bir kapıdır.
          </p>
          <p className="text-moonlight-soft/90 italic font-serif text-base sm:text-lg">
            SEBA DARK, yapay zekâ ve astrolojiyi bir araya getirerek seni kendi evreninin derinliklerine davet eden kişisel bir keşif platformudur.
          </p>
        </div>

        <div className="pt-2">
          <span className="text-xs text-starlight-gold/70 font-mono tracking-widest uppercase">
            Shine in Your Own Time. • Kendi zamanında parla.
          </span>
        </div>

      </div>
    </section>
  );
}
