import React from 'react';

export default function SimpleFooter() {
  return (
    <footer className="relative bg-obsidian-light/60 border-t border-starlight-gold/15 py-10 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        
        {/* Brand & Slogan */}
        <div className="flex flex-col items-center sm:items-start gap-1">
          <div className="flex items-center gap-2">
            <span className="font-serif text-starlight-gold text-base">✦</span>
            <span className="font-serif text-lg tracking-[0.2em] text-moonlight-ivory">SEBA DARK</span>
          </div>
          <p className="text-xs text-nebula-gray font-light">
            Shine in Your Own Time. • Kendi zamanında parla.
          </p>
        </div>

        {/* Minimal Copyright & Links */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-xs text-nebula-gray font-light">
          <span>© {new Date().getFullYear()} SEBA DARK. Tüm hakları saklıdır.</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-starlight-gold transition-colors">Gizlilik</a>
            <a href="#" className="hover:text-starlight-gold transition-colors">Kullanım Şartları</a>
            <a href="#" className="hover:text-starlight-gold transition-colors">İletişim</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
