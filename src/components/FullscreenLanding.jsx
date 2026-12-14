import React from 'react';
import { Sparkles } from 'lucide-react';

export default function FullscreenLanding({ onEnter }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onEnter();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onEnter}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 w-full h-[100dvh] overflow-hidden bg-obsidian z-50 cursor-pointer select-none transition-opacity duration-700 ease-in-out focus:outline-none"
      title="Evrene adım atmak için tıklayın / Click anywhere to enter"
    >
      {/* Enhanced High-Resolution Opening Artwork */}
      <img
        src="/assets/branding/landing-welcome-hd.jpg"
        alt="SEBA DARK Opening Screen"
        loading="eager"
        decoding="async"
        className="w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Subtle Edge Vignette for Mobile & High-Res Balance */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/35 pointer-events-none" />

      {/* Subtle Glowing Starlight Tap Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 pointer-events-none text-center w-full px-4">
        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-obsidian/80 border border-starlight-gold/35 text-starlight-gold text-[10px] sm:text-xs tracking-[0.22em] uppercase backdrop-blur-md shadow-[0_0_24px_rgba(216,189,138,0.28)] animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-starlight-gold shrink-0" />
          <span>Giriş Yapmak İçin Tıklayın ✦ Click to Enter</span>
        </div>
      </div>
    </div>
  );
}
