import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, Compass, Bot, Heart, Briefcase, ChevronDown } from 'lucide-react';
import { BRAND } from '../data/brandContent';

export default function Navbar({ onOpenBirthChart, onOpenAI, onOpenMembership }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [astrologyDropdown, setAstrologyDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian/90 backdrop-blur-md border-b border-starlight-gold/15 shadow-lg shadow-black/50 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand Logo & Celestial Emblem */}
        <a href="#" className="flex items-center gap-3.5 group">
          <div className="relative w-8 h-8 rounded-full border border-starlight-gold/40 flex items-center justify-center transition-all duration-500 group-hover:border-starlight-gold group-hover:shadow-[0_0_12px_rgba(216,189,138,0.5)]">
            <span className="font-serif text-starlight-gold text-sm tracking-wider font-semibold">S</span>
            {/* Subtle orbital ring */}
            <div className="absolute inset-[-4px] rounded-full border border-starlight-gold/20 -rotate-12 transition-transform duration-700 group-hover:rotate-45" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg tracking-[0.22em] text-moonlight-ivory group-hover:text-starlight-gold transition-colors font-medium">
              SEBA DARK
            </span>
            <span className="text-[9px] tracking-[0.25em] text-starlight-gold/80 uppercase font-light -mt-1 hidden sm:block">
              {BRAND.sloganEn}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm">
          {/* Astroloji Dropdown */}
          <div className="relative" onMouseLeave={() => setAstrologyDropdown(false)}>
            <button
              onClick={() => setAstrologyDropdown(!astrologyDropdown)}
              onMouseEnter={() => setAstrologyDropdown(true)}
              className="text-moonlight-ivory/80 hover:text-starlight-gold transition-colors flex items-center gap-1.5 py-2 font-medium"
            >
              <span>Astroloji</span>
              <ChevronDown className="w-3.5 h-3.5 text-starlight-gold/60" />
            </button>

            {astrologyDropdown && (
              <div className="absolute top-full left-0 w-64 pt-2">
                <div className="cosmic-card rounded-xl p-3 border border-starlight-gold/20 shadow-2xl space-y-1">
                  <button
                    onClick={() => {
                      onOpenBirthChart();
                      setAstrologyDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs text-moonlight-ivory/90 hover:text-starlight-gold hover:bg-cosmic-purple/40 transition-colors flex items-center gap-2.5"
                  >
                    <Compass className="w-4 h-4 text-starlight-gold" />
                    <div>
                      <div className="font-medium">Doğum Haritası</div>
                      <div className="text-[10px] text-nebula-gray">Astronomik Placidus hesaplaması</div>
                    </div>
                  </button>
                  <a
                    href="#life-journey"
                    onClick={() => setAstrologyDropdown(false)}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs text-moonlight-ivory/90 hover:text-starlight-gold hover:bg-cosmic-purple/40 transition-colors flex items-center gap-2.5"
                  >
                    <Sparkles className="w-4 h-4 text-starlight-gold" />
                    <div>
                      <div className="font-medium">Yaşam Döngüleri</div>
                      <div className="text-[10px] text-nebula-gray">Satürn dönüşü ve zaman çizelgesi</div>
                    </div>
                  </a>
                  <a
                    href="#synastry"
                    onClick={() => setAstrologyDropdown(false)}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs text-moonlight-ivory/90 hover:text-starlight-gold hover:bg-cosmic-purple/40 transition-colors flex items-center gap-2.5"
                  >
                    <Heart className="w-4 h-4 text-starlight-gold" />
                    <div>
                      <div className="font-medium">Sinastri & İlişkiler</div>
                      <div className="text-[10px] text-nebula-gray">Ruhsal uyum ve çekim analizi</div>
                    </div>
                  </a>
                  <a
                    href="#career"
                    onClick={() => setAstrologyDropdown(false)}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs text-moonlight-ivory/90 hover:text-starlight-gold hover:bg-cosmic-purple/40 transition-colors flex items-center gap-2.5"
                  >
                    <Briefcase className="w-4 h-4 text-starlight-gold" />
                    <div>
                      <div className="font-medium">Kariyer & Para</div>
                      <div className="text-[10px] text-nebula-gray">MC tepe noktası ve bolluk potansiyeli</div>
                    </div>
                  </a>
                </div>
              </div>
            )}
          </div>

          <a href="#discover" className="text-moonlight-ivory/80 hover:text-starlight-gold transition-colors font-medium">
            Analizler
          </a>
          <a href="#manifesto" className="text-moonlight-ivory/80 hover:text-starlight-gold transition-colors font-medium">
            Hakkımızda
          </a>
          <button
            onClick={onOpenAI}
            className="text-moonlight-ivory/80 hover:text-starlight-gold transition-colors font-medium flex items-center gap-1.5"
          >
            <Bot className="w-4 h-4 text-starlight-gold" />
            <span>AI Astrolog</span>
          </button>
        </div>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenMembership}
            className="text-xs tracking-wider text-starlight-gold border border-starlight-gold/40 px-3.5 py-1.5 rounded-full hover:bg-starlight-gold/10 transition-colors uppercase font-medium"
          >
            VIP Deneyim
          </button>
          <button
            onClick={onOpenBirthChart}
            className="btn-gold px-5 py-2 rounded-full text-xs tracking-wider uppercase font-semibold flex items-center gap-2 shadow-[0_0_15px_rgba(216,189,138,0.25)]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Keşfe Başla</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-moonlight-ivory hover:text-starlight-gold transition-colors p-2"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-obsidian-light/95 border-b border-starlight-gold/20 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3 text-base">
            <button
              onClick={() => {
                onOpenBirthChart();
                setMobileMenuOpen(false);
              }}
              className="text-left text-moonlight-ivory hover:text-starlight-gold flex items-center gap-2.5 py-2 border-b border-white/5"
            >
              <Compass className="w-4 h-4 text-starlight-gold" />
              <span>Doğum Haritası Hesapla</span>
            </button>
            <a
              href="#discover"
              onClick={() => setMobileMenuOpen(false)}
              className="text-moonlight-ivory hover:text-starlight-gold py-2 border-b border-white/5"
            >
              Analizler ve Özellikler
            </a>
            <a
              href="#life-journey"
              onClick={() => setMobileMenuOpen(false)}
              className="text-moonlight-ivory hover:text-starlight-gold py-2 border-b border-white/5"
            >
              Yaşam Yolculuğu
            </a>
            <a
              href="#manifesto"
              onClick={() => setMobileMenuOpen(false)}
              className="text-moonlight-ivory hover:text-starlight-gold py-2 border-b border-white/5"
            >
              Misyon & Vizyon
            </a>
            <button
              onClick={() => {
                onOpenAI();
                setMobileMenuOpen(false);
              }}
              className="text-left text-moonlight-ivory hover:text-starlight-gold flex items-center gap-2.5 py-2 border-b border-white/5"
            >
              <Bot className="w-4 h-4 text-starlight-gold" />
              <span>Yapay Zekâ Astroloğu</span>
            </button>
          </div>
          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                onOpenBirthChart();
                setMobileMenuOpen(false);
              }}
              className="w-full btn-gold py-3 rounded-xl text-center text-xs tracking-wider uppercase font-semibold"
            >
              Keşfe Başla
            </button>
            <button
              onClick={() => {
                onOpenMembership();
                setMobileMenuOpen(false);
              }}
              className="w-full text-xs text-starlight-gold py-2.5 rounded-xl border border-starlight-gold/30 text-center uppercase tracking-wider"
            >
              Premium Üyelik Planları
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
