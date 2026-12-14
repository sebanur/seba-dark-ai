import React, { useState, useEffect } from 'react';
import { Sparkles, User, Compass } from 'lucide-react';

export default function SimpleHeader({ onGoHome, onGoChart, hasChart, onOpenLogin }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian/90 backdrop-blur-md border-b border-starlight-gold/15 py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button onClick={onGoHome} className="flex items-center gap-3 group text-left">
          <div className="w-8 h-8 rounded-full border border-starlight-gold/40 flex items-center justify-center transition-all duration-500 group-hover:border-starlight-gold group-hover:shadow-[0_0_15px_rgba(216,189,138,0.4)]">
            <span className="font-serif text-starlight-gold text-sm font-semibold">S</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg tracking-[0.22em] text-moonlight-ivory group-hover:text-starlight-gold transition-colors font-medium">
              SEBA DARK
            </span>
            <span className="text-[9px] tracking-[0.25em] text-starlight-gold/80 uppercase font-light -mt-1 hidden sm:block">
              Shine in Your Own Time.
            </span>
          </div>
        </button>

        {/* Minimal Navigation Links */}
        <nav className="flex items-center space-x-6 sm:space-x-8 text-xs tracking-wider">
          <button
            onClick={onGoHome}
            className="text-moonlight-ivory/80 hover:text-starlight-gold transition-colors uppercase font-medium"
          >
            Ana Sayfa
          </button>

          <button
            onClick={onGoChart}
            className={`transition-colors uppercase font-medium flex items-center gap-1.5 ${
              hasChart
                ? 'text-starlight-gold font-semibold'
                : 'text-moonlight-ivory/80 hover:text-starlight-gold'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-starlight-gold" />
            <span>Doğum Haritam</span>
          </button>

          <button
            onClick={onOpenLogin}
            className="text-starlight-gold border border-starlight-gold/30 hover:border-starlight-gold px-4 py-1.5 rounded-full hover:bg-starlight-gold/10 transition-colors uppercase font-medium flex items-center gap-1.5"
          >
            <User className="w-3.5 h-3.5" />
            <span>Giriş Yap</span>
          </button>
        </nav>

      </div>
    </header>
  );
}
