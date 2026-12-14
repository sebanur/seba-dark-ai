import React, { useState } from 'react';
import {
  ChevronDown,
  ArrowRight,
  Compass,
  Sparkles,
  Bot,
  Calendar,
  User,
  Hash,
  Layers,
  Info,
  Menu,
  X
} from 'lucide-react';

export default function FullscreenHomepage({ onNavigate, onBackToWelcome }) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (screen) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(screen);
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-obsidian text-moonlight-ivory select-none flex flex-col justify-between">
      
      {/* 1. Enhanced High-Resolution Fullscreen Cosmic Background Artwork */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-obsidian">
        <img
          src="/assets/branding/homepage-bg-hd.jpg"
          alt="SEBA DARK Cosmic Universe"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-[76%_18%] sm:object-[72%_32%] lg:object-center contrast-[1.03] saturate-[1.04]"
        />

        {/* Subtle Starlight Atmospheric Depth & Responsive Text Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/55 to-transparent sm:from-obsidian/85 sm:via-obsidian/40 lg:from-obsidian/65 lg:via-obsidian/20 lg:to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-obsidian/45 lg:from-obsidian/70 lg:via-transparent lg:to-obsidian/25 pointer-events-none" />
        {/* Soft Cosmic Plum Aura behind left hero copy */}
        <div className="absolute -left-24 top-1/4 w-[420px] h-[420px] rounded-full bg-cosmic-purple/25 blur-[130px] pointer-events-none" />
      </div>

      {/* 2. Top Navigation Header */}
      <header className="relative z-30 w-full px-5 sm:px-10 lg:px-14 py-5 sm:py-7 flex items-center justify-between">
        
        {/* Brand Logo (Left) */}
        <button
          onClick={onBackToWelcome}
          className="group text-left flex items-center gap-2 focus:outline-none"
          title="Açılış ekranına dön (Welcome Page)"
        >
          <span className="font-serif text-xl sm:text-2xl tracking-[0.22em] text-moonlight-ivory group-hover:text-starlight-gold transition-colors font-medium drop-shadow-[0_2px_10px_rgba(8,10,18,0.9)]">
            SEBA DARK
          </span>
        </button>

        {/* Center / Right Navigation Links (Desktop & Tablet >= md) */}
        <nav className="hidden md:flex items-center space-x-5 lg:space-x-9 text-xs lg:text-sm font-sans tracking-wide">
          
          {/* Astroloji Dropdown */}
          <div className="relative" onMouseLeave={() => setActiveDropdown(null)}>
            <button
              onClick={() => setActiveDropdown(activeDropdown === 'astro' ? null : 'astro')}
              onMouseEnter={() => setActiveDropdown('astro')}
              className="text-moonlight-ivory/90 hover:text-starlight-gold transition-colors flex items-center gap-1.5 py-1 font-normal"
            >
              <span>Astroloji</span>
              <ChevronDown className="w-3.5 h-3.5 text-moonlight-ivory/60" />
            </button>

            {activeDropdown === 'astro' && (
              <div className="absolute top-full left-0 pt-2 w-60 z-40">
                <div className="bg-obsidian/95 border border-starlight-gold/25 rounded-xl p-2 shadow-2xl backdrop-blur-md space-y-1">
                  <button
                    onClick={() => handleNav('natal-chart')}
                    className="w-full text-left px-3 py-2 text-xs rounded-lg text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 transition-colors flex items-center gap-2"
                  >
                    <Compass className="w-3.5 h-3.5 text-starlight-gold" />
                    <span>Doğum Haritam</span>
                  </button>
                  <button
                    onClick={() => handleNav('daily')}
                    className="w-full text-left px-3 py-2 text-xs rounded-lg text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 transition-colors flex items-center gap-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-starlight-gold" />
                    <span>Günlük Astroloji & Transitler</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Analizler Dropdown */}
          <div className="relative" onMouseLeave={() => setActiveDropdown(null)}>
            <button
              onClick={() => setActiveDropdown(activeDropdown === 'analiz' ? null : 'analiz')}
              onMouseEnter={() => setActiveDropdown('analiz')}
              className="text-moonlight-ivory/90 hover:text-starlight-gold transition-colors flex items-center gap-1.5 py-1 font-normal"
            >
              <span>Analizler</span>
              <ChevronDown className="w-3.5 h-3.5 text-moonlight-ivory/60" />
            </button>

            {activeDropdown === 'analiz' && (
              <div className="absolute top-full left-0 pt-2 w-64 z-40">
                <div className="bg-obsidian/95 border border-starlight-gold/25 rounded-xl p-2 shadow-2xl backdrop-blur-md space-y-1">
                  <button
                    onClick={() => handleNav('journey')}
                    className="w-full text-left px-3 py-2 text-xs rounded-lg text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 transition-colors flex items-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-starlight-gold" />
                    <span>Kişisel Yolculuğum (Zaman Çizelgesi)</span>
                  </button>

                  <button
                    onClick={() => handleNav('numerology')}
                    className="w-full text-left px-3 py-2 text-xs rounded-lg text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 transition-colors flex items-center gap-2"
                  >
                    <Hash className="w-3.5 h-3.5 text-starlight-gold" />
                    <span>Numeroloji (Pisagor Hesaplama)</span>
                  </button>

                  <button
                    onClick={() => handleNav('unified')}
                    className="w-full text-left px-3 py-2 text-xs rounded-lg text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 transition-colors flex items-center gap-2"
                  >
                    <Layers className="w-3.5 h-3.5 text-starlight-gold" />
                    <span>Kişisel Keşif (Kozmik Sentez)</span>
                  </button>

                  <button
                    onClick={() => handleNav('ai-astrologer')}
                    className="w-full text-left px-3 py-2 text-xs rounded-lg text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 transition-colors flex items-center gap-2"
                  >
                    <Bot className="w-3.5 h-3.5 text-starlight-gold" />
                    <span>AI Astroloğum</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Numeroloji Link */}
          <button
            onClick={() => handleNav('numerology')}
            className="text-moonlight-ivory/90 hover:text-starlight-gold transition-colors font-normal"
          >
            Numeroloji
          </button>

          {/* Kozmik Sentez Link */}
          <button
            onClick={() => handleNav('unified')}
            className="text-moonlight-ivory/90 hover:text-starlight-gold transition-colors font-normal"
          >
            Kozmik Sentez
          </button>

          {/* Günlük Gökyüzü */}
          <button
            onClick={() => handleNav('daily')}
            className="hidden lg:inline-block text-moonlight-ivory/90 hover:text-starlight-gold transition-colors font-normal"
          >
            Günlük Gökyüzü
          </button>

          {/* Hakkımızda */}
          <button
            onClick={() => handleNav('about')}
            className="text-moonlight-ivory/90 hover:text-starlight-gold transition-colors font-normal"
          >
            Hakkımızda
          </button>
        </nav>

        {/* Far Right Actions: Profile + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => handleNav('profile')}
            className="border border-moonlight-ivory/35 hover:border-starlight-gold px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs text-moonlight-ivory/95 hover:text-starlight-gold transition-all duration-300 flex items-center gap-2 bg-obsidian/45 backdrop-blur-md shadow-sm"
          >
            <User className="w-3.5 h-3.5 text-starlight-gold" />
            <span>Profilim</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border border-starlight-gold/30 bg-obsidian/55 backdrop-blur-md text-moonlight-ivory hover:text-starlight-gold transition-colors"
            aria-label="Menüyü Aç"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-4 right-4 z-40 rounded-2xl bg-obsidian/95 border border-starlight-gold/30 p-4 backdrop-blur-xl shadow-2xl space-y-1.5 text-xs">
          <button
            onClick={() => handleNav('natal-chart')}
            className="w-full text-left px-3 py-2.5 rounded-xl text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 flex items-center gap-2.5"
          >
            <Compass className="w-4 h-4 text-starlight-gold" />
            <span>Doğum Haritam</span>
          </button>
          <button
            onClick={() => handleNav('numerology')}
            className="w-full text-left px-3 py-2.5 rounded-xl text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 flex items-center gap-2.5"
          >
            <Hash className="w-4 h-4 text-starlight-gold" />
            <span>Numeroloji Profilim</span>
          </button>
          <button
            onClick={() => handleNav('unified')}
            className="w-full text-left px-3 py-2.5 rounded-xl text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 flex items-center gap-2.5"
          >
            <Layers className="w-4 h-4 text-starlight-gold" />
            <span>Kişisel Keşif (Kozmik Sentez)</span>
          </button>
          <button
            onClick={() => handleNav('journey')}
            className="w-full text-left px-3 py-2.5 rounded-xl text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 flex items-center gap-2.5"
          >
            <Sparkles className="w-4 h-4 text-starlight-gold" />
            <span>Kişisel Yolculuğum</span>
          </button>
          <button
            onClick={() => handleNav('ai-astrologer')}
            className="w-full text-left px-3 py-2.5 rounded-xl text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 flex items-center gap-2.5"
          >
            <Bot className="w-4 h-4 text-starlight-gold" />
            <span>AI Astroloğum</span>
          </button>
          <button
            onClick={() => handleNav('daily')}
            className="w-full text-left px-3 py-2.5 rounded-xl text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 flex items-center gap-2.5"
          >
            <Calendar className="w-4 h-4 text-starlight-gold" />
            <span>Günlük Rehberlik & Transitler</span>
          </button>
          <button
            onClick={() => handleNav('about')}
            className="w-full text-left px-3 py-2.5 rounded-xl text-moonlight-ivory hover:text-starlight-gold hover:bg-cosmic-purple/40 flex items-center gap-2.5 border-t border-starlight-gold/15 pt-3 mt-1"
          >
            <Info className="w-4 h-4 text-starlight-gold" />
            <span>Hakkımızda (About Us)</span>
          </button>
        </div>
      )}

      {/* 3. Hero Main Content (Positioned on Left Side) */}
      <div className="relative z-20 w-full px-6 sm:px-12 lg:px-16 my-auto py-8 sm:py-10 max-w-3xl">
        <div className="space-y-3.5 sm:space-y-5">
          
          {/* Main Brand Heading */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[76px] tracking-[0.14em] text-moonlight-ivory font-normal leading-[1.05] drop-shadow-[0_4px_24px_rgba(8,10,18,0.95)]">
            SEBA DARK
          </h1>

          {/* Slogan */}
          <h2 className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-starlight-light font-light tracking-wide drop-shadow-[0_2px_16px_rgba(8,10,18,0.9)]">
            Shine in Your Own Time.
          </h2>

          {/* Philosophy Statement */}
          <div className="pt-1.5 sm:pt-3 max-w-md">
            <p className="font-sans text-sm sm:text-base md:text-lg text-moonlight-soft/90 leading-relaxed font-light drop-shadow-[0_2px_10px_rgba(8,10,18,0.9)]">
              Stay in the Darkness Long Enough,
              <br />
              and You&apos;ll Begin to See.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-3 sm:pt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleNav('natal-chart')}
              className="group border border-starlight-gold/55 hover:border-starlight-gold px-6 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm tracking-wider text-moonlight-ivory hover:text-starlight-gold bg-obsidian/55 hover:bg-cosmic-purple/60 backdrop-blur-md transition-all duration-300 flex items-center gap-2.5 shadow-[0_0_24px_rgba(216,189,138,0.18)]"
            >
              <span>Doğum Haritası</span>
              <ArrowRight className="w-4 h-4 text-starlight-gold transform group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleNav('numerology')}
              className="group border border-starlight-gold/35 hover:border-starlight-gold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm tracking-wider text-starlight-gold hover:text-moonlight-ivory bg-cosmic-plum/55 hover:bg-cosmic-purple/70 backdrop-blur-md transition-all duration-300 flex items-center gap-2"
            >
              <Hash className="w-4 h-4 text-starlight-gold" />
              <span>Numeroloji</span>
            </button>

            <button
              onClick={() => handleNav('unified')}
              className="group border border-moonlight-ivory/20 hover:border-starlight-gold/60 px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm tracking-wider text-moonlight-ivory/85 hover:text-starlight-gold bg-obsidian/45 hover:bg-cosmic-purple/50 backdrop-blur-md transition-all duration-300 flex items-center gap-2"
            >
              <Layers className="w-4 h-4 text-starlight-gold/80" />
              <span>Kozmik Sentez</span>
            </button>
          </div>

        </div>
      </div>

      {/* 4. Bottom 4 Feature Items / Badges */}
      <footer className="relative z-20 w-full px-5 sm:px-10 lg:px-14 pb-6 sm:pb-9 pt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 max-w-6xl mx-auto items-end">
          
          {/* Item 1: Doğum Haritası ve Detaylı Analiz */}
          <button
            onClick={() => handleNav('natal-chart')}
            className="group flex flex-col items-center text-center cursor-pointer focus:outline-none transition-transform hover:-translate-y-1 p-2 rounded-xl hover:bg-obsidian/35"
          >
            <div className="w-7 h-7 mb-1.5 flex items-center justify-center text-starlight-gold/90 group-hover:text-starlight-gold group-hover:scale-110 transition-all">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="w-6 h-6">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <span className="text-xs sm:text-sm font-medium text-moonlight-ivory group-hover:text-starlight-gold transition-colors leading-tight">
              Doğum Haritası
            </span>
            <span className="text-[11px] sm:text-xs text-nebula-gray font-light mt-0.5">
              ve Detaylı Analiz
            </span>
          </button>

          {/* Item 2: Kişisel Yolculuk ve Zaman Çizelgesi */}
          <button
            onClick={() => handleNav('journey')}
            className="group flex flex-col items-center text-center cursor-pointer focus:outline-none transition-transform hover:-translate-y-1 p-2 rounded-xl hover:bg-obsidian/35"
          >
            <div className="w-7 h-7 mb-1.5 flex items-center justify-center text-starlight-gold/90 group-hover:text-starlight-gold group-hover:scale-110 transition-all">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="w-6 h-6">
                <path d="M12 3c0 4.97-4.03 9-9 9 4.97 0 9 4.03 9 9 0-4.97 4.03-9 9-9-4.97 0-9-4.03-9-9z" />
                <circle cx="18" cy="6" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <span className="text-xs sm:text-sm font-medium text-moonlight-ivory group-hover:text-starlight-gold transition-colors leading-tight">
              Kişisel Yolculuk
            </span>
            <span className="text-[11px] sm:text-xs text-nebula-gray font-light mt-0.5">
              ve Zaman Çizelgesi
            </span>
          </button>

          {/* Item 3: Yapay Zekâ Astroloğu */}
          <button
            onClick={() => handleNav('ai-astrologer')}
            className="group flex flex-col items-center text-center cursor-pointer focus:outline-none transition-transform hover:-translate-y-1 p-2 rounded-xl hover:bg-obsidian/35"
          >
            <div className="w-7 h-7 mb-1.5 flex items-center justify-center text-starlight-gold/90 group-hover:text-starlight-gold group-hover:scale-110 transition-all">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="w-6 h-6">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </div>
            <span className="text-xs sm:text-sm font-medium text-moonlight-ivory group-hover:text-starlight-gold transition-colors leading-tight">
              Yapay Zekâ
            </span>
            <span className="text-[11px] sm:text-xs text-nebula-gray font-light mt-0.5">
              Astroloğu
            </span>
          </button>

          {/* Item 4: Güncel Astroloji ve Öngörüler */}
          <button
            onClick={() => handleNav('daily')}
            className="group flex flex-col items-center text-center cursor-pointer focus:outline-none transition-transform hover:-translate-y-1 p-2 rounded-xl hover:bg-obsidian/35"
          >
            <div className="w-7 h-7 mb-1.5 flex items-center justify-center text-starlight-gold/90 group-hover:text-starlight-gold group-hover:scale-110 transition-all">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="w-6 h-6">
                <path d="M12 3v18M12 21c-4.5 0-8-3.5-8-8 0-4 4-9 8-10 4 1 8 6 8 10 0 4.5-3.5 8-8 8z" />
                <path d="M12 14c-2.5 0-4.5-2-4.5-4.5 0-2 2-4.5 4.5-5 2.5.5 4.5 3 4.5 5 0 2.5-2 4.5-4.5 4.5z" />
              </svg>
            </div>
            <span className="text-xs sm:text-sm font-medium text-moonlight-ivory group-hover:text-starlight-gold transition-colors leading-tight">
              Güncel Astroloji
            </span>
            <span className="text-[11px] sm:text-xs text-nebula-gray font-light mt-0.5">
              ve Öngörüler
            </span>
          </button>

        </div>
      </footer>

    </div>
  );
}
