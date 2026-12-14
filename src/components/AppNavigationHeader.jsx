import React from 'react';
import { Compass, Sparkles, Bot, Calendar, Heart, User, Home, Hash, Layers, Info } from 'lucide-react';

export default function AppNavigationHeader({ currentScreen, onNavigate, userProfile, savedCount = 0 }) {
  const navItems = [
    { id: 'home', label: 'Ana Sayfa', icon: Home },
    { id: 'natal-chart', label: 'Doğum Haritam', icon: Compass },
    { id: 'journey', label: 'Yolculuğum', icon: Sparkles },
    { id: 'numerology', label: 'Numeroloji', icon: Hash },
    { id: 'unified', label: 'Kozmik Sentez', icon: Layers },
    { id: 'ai-astrologer', label: 'AI Astroloğum', icon: Bot },
    { id: 'daily', label: 'Günlük', icon: Calendar },
    { id: 'about', label: 'Hakkımızda', icon: Info },
    { id: 'saved', label: 'Kaydedilenler', icon: Heart, badge: savedCount },
    { id: 'profile', label: 'Profilim', icon: User }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-obsidian/90 backdrop-blur-md border-b border-starlight-gold/20 py-3 px-4 sm:px-8 shadow-2xl transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Brand Logo & Back to Fullscreen Homepage Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
            title="Kozmik Ana Sayfaya Dön"
          >
            <div className="w-8 h-8 rounded-full border border-starlight-gold/40 flex items-center justify-center transition-all group-hover:border-starlight-gold group-hover:shadow-[0_0_15px_rgba(216,189,138,0.4)]">
              <span className="font-serif text-starlight-gold text-sm font-semibold">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-[0.2em] text-moonlight-ivory group-hover:text-starlight-gold transition-colors font-medium">
                SEBA DARK
              </span>
              <span className="text-[9px] text-starlight-gold/80 font-mono tracking-widest hidden sm:block -mt-1">
                Shine in Your Own Time.
              </span>
            </div>
          </button>
        </div>

        {/* Center: Nav Items List */}
        <nav className="hidden xl:flex items-center space-x-1 sm:space-x-1.5 text-xs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-starlight-gold text-obsidian font-bold shadow-[0_0_12px_rgba(216,189,138,0.3)]'
                    : 'text-moonlight-ivory/80 hover:text-starlight-gold hover:bg-cosmic-purple/30'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? 'bg-obsidian text-starlight-gold' : 'bg-starlight-gold/20 text-starlight-gold'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: User Profile Chip */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('profile')}
            className="px-3 py-1.5 rounded-full bg-cosmic-plum/70 border border-starlight-gold/30 hover:border-starlight-gold text-xs text-moonlight-ivory flex items-center gap-2 transition-all shadow-md"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-medium">{userProfile?.name || 'Star Soul'}</span>
          </button>
        </div>

      </div>

      {/* Mobile & Tablet Horizontal Scroll Menu */}
      <div className="xl:hidden flex items-center gap-2 pt-2.5 overflow-x-auto no-scrollbar text-xs">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`px-3 py-1 rounded-lg whitespace-nowrap flex items-center gap-1.5 ${
                isActive
                  ? 'bg-starlight-gold text-obsidian font-bold'
                  : 'text-moonlight-ivory/80 bg-cosmic-plum/50 border border-starlight-gold/15'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
