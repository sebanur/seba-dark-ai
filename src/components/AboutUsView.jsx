import React from 'react';
import { Compass, Sparkles, Flame, Hash, Layers, Bot, ShieldCheck, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/brandContent';

export default function AboutUsView({ onNavigate }) {
  const pillarIcons = {
    mission: Compass,
    vision: Sparkles,
    purpose: Flame
  };

  return (
    <div className="relative pt-24 pb-20 px-4 sm:px-8 max-w-6xl mx-auto space-y-12 animate-fadeIn">
      
      {/* 1. Hero Philosophy Banner */}
      <div className="cosmic-card p-7 sm:p-10 rounded-3xl border border-starlight-gold/30 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
              <span>✦ HAKKIMIZDA • ABOUT SEBA DARK ✦</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide leading-tight">
              Kendi Evreninin Derinliklerine Yolculuk
            </h1>

            <p className="font-serif italic text-lg sm:text-xl text-starlight-light border-l-2 border-starlight-gold/50 pl-4 leading-relaxed">
              &ldquo;{BRAND.philosophy}&rdquo;
            </p>

            <div className="space-y-3 text-sm sm:text-base text-moonlight-soft/85 leading-relaxed font-light">
              {BRAND.introduction.split('\n\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('natal-chart')}
                className="btn-gold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-obsidian" />
                <span>Doğum Haritamı Keşfet</span>
                <ArrowRight className="w-4 h-4 text-obsidian" />
              </button>
              <button
                onClick={() => onNavigate('unified')}
                className="btn-cosmic-ghost px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-medium inline-flex items-center gap-2"
              >
                <Layers className="w-4 h-4 text-starlight-gold" />
                <span>Kozmik Sentez</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-starlight-gold/30 shadow-2xl">
              <img
                src="/assets/branding/hero-emblem.jpg"
                alt="SEBA DARK Kozmik Amblem"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-obsidian/85 backdrop-blur-md border border-starlight-gold/25">
                <div className="text-[11px] font-mono text-starlight-gold uppercase tracking-widest">
                  {BRAND.sloganEn} • {BRAND.sloganTr}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Mission, Vision, Purpose Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BRAND.pillars.map((pillar, idx) => {
          const Icon = pillarIcons[pillar.id] || Sparkles;
          return (
            <div
              key={pillar.id}
              className="cosmic-card rounded-2xl p-7 border border-starlight-gold/25 flex flex-col justify-between space-y-5"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-starlight-gold border border-starlight-gold/30 px-3 py-1 rounded-full bg-cosmic-plum/70">
                    {pillar.tag}
                  </span>
                  <span className="font-serif text-starlight-gold/45 text-lg">0{idx + 1}</span>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/40 flex items-center justify-center text-starlight-gold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif text-2xl text-moonlight-ivory">{pillar.title}</h2>
                </div>

                <p className="text-xs sm:text-sm text-moonlight-soft/85 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-4 border-t border-starlight-gold/10 flex items-center justify-between text-xs text-starlight-gold/70 font-serif">
                <span>SEBA DARK Manifestosu</span>
                <span>{pillar.symbol}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Dual Independent Calculation Architecture */}
      <div className="cosmic-card p-7 sm:p-9 rounded-3xl border border-starlight-gold/25 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-starlight-gold">
            ✦ MİMARİ YAKLAŞIMIMIZ ✦
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-moonlight-ivory">
            İki Bağımsız Motor, Tek Bir Bütünsel Bilgelik
          </h2>
          <p className="text-xs sm:text-sm text-nebula-gray font-light">
            SEBA DARK, astroloji ve numerolojiyi birbirine karıştırmadan ayrı ayrı matematiksel kesinlikle hesaplar; ardından yapay zekâ sentez katmanıyla ortak anlamları ve yaratıcı gerilimleri görünür kılar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-2xl bg-obsidian/75 border border-starlight-gold/20 space-y-2.5">
            <div className="flex items-center gap-2 text-starlight-gold font-semibold text-xs uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              <span>1. Astronomik Efemeris Motoru</span>
            </div>
            <p className="text-xs text-nebula-gray leading-relaxed font-light">
              Kepler yörünge elemanları, Jülyen Günü, gerçek Placidus ev sistematiği, retro hız analizi ve Ptolemaik açılarla doğduğun anın gökyüzünü hesaplar.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-obsidian/75 border border-starlight-gold/20 space-y-2.5">
            <div className="flex items-center gap-2 text-starlight-gold font-semibold text-xs uppercase tracking-wider">
              <Hash className="w-4 h-4" />
              <span>2. Pisagor Numeroloji Motoru</span>
            </div>
            <p className="text-xs text-nebula-gray leading-relaxed font-light">
              Üstat Sayılar (11, 22, 33) ve Karmik Borç izlerini koruyarak Hayat Yolu, İfade, Ruh Güdüsü, Kişilik, Olgunluk, 4 Zirve ve 4 Meydan Okuma sayısını çıkarır.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-obsidian/75 border border-starlight-gold/20 space-y-2.5">
            <div className="flex items-center gap-2 text-starlight-gold font-semibold text-xs uppercase tracking-wider">
              <Bot className="w-4 h-4" />
              <span>3. Bütünsel AI Sentez Katmanı</span>
            </div>
            <p className="text-xs text-nebula-gray leading-relaxed font-light">
              Her iki motorun doğrulanmış çıktılarını karşılaştırarak ortaklaşan temaları, içsel zıtlıkları ve günlük aksiyon önerilerini kişisel bir dille yorumlar.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Ethical Commitment */}
      <div className="p-6 rounded-2xl bg-cosmic-plum/50 border border-starlight-gold/25 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="w-11 h-11 rounded-xl bg-starlight-gold/15 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="space-y-1 text-xs">
          <div className="text-starlight-gold font-semibold uppercase tracking-wider">
            Etik ve Özgür İrade İlkesi
          </div>
          <p className="text-moonlight-soft/85 font-light leading-relaxed">
            SEBA DARK kaderci kehanetler veya korku odaklı öngörüler sunmaz. Astroloji ve numeroloji burada kendini daha derin tanımak, kör noktalarını fark etmek ve kendi zamanında parlamak için kullanılan bir içsel ayna görevini görür.
          </p>
        </div>
      </div>

    </div>
  );
}
