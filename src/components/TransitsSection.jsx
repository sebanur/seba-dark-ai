import React from 'react';
import { Orbit, Moon, Sun, AlertTriangle, ShieldCheck, Sparkles, Compass } from 'lucide-react';

export default function TransitsSection({ onOpenBirthChart }) {
  const currentTransits = [
    {
      planet: "Ay",
      symbol: "☽",
      sign: "Terazi",
      degree: "18°",
      energy: "%78 Duygusal Denge",
      vibe: "İlişkilerde adalet, zarafet ve diplomatik uzlaşı arayışı öne çıkıyor.",
      badge: "Duygu Odaklı"
    },
    {
      planet: "Güneş",
      symbol: "☉",
      sign: "Yay",
      degree: "08°",
      energy: "Genişleme & Vizyon",
      vibe: "Yüksek hedefler, hakikat arayışı ve ufukların ötesine bakma isteği yüksek.",
      badge: "Kozmik Işık"
    },
    {
      planet: "Merkür",
      symbol: "☿",
      sign: "Yay (Durağan / Retro)",
      degree: "21°",
      energy: "Zihinsel İçselleşme",
      vibe: "Önemli sözleşmeleri iki kez gözden geçirme ve eski projeleri toparlama zamanı.",
      badge: "Retro Uyarısı"
    },
    {
      planet: "Satürn",
      symbol: "♄",
      sign: "Balık",
      degree: "12°",
      energy: "Ruhsal Disiplin",
      vibe: "Hayalleri somut kurallara dökme ve sezgileri yapılandırma dönemi.",
      badge: "Karmik Sınav"
    }
  ];

  return (
    <section id="transits" className="relative py-28 overflow-hidden bg-obsidian-light/30 border-t border-starlight-gold/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
            <Orbit className="w-3.5 h-3.5" />
            <span>✦ CANLI GÖKYÜZÜ TRANSİTLERİ ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide">
            Şu An Gökyüzünde Neler Oluyor?
          </h2>
          <p className="text-sm sm:text-base text-nebula-gray font-light">
            Gezegenlerin şu anki geçişleri senin doğum haritandaki evleri nasıl tetikliyor? Günlük göksel hava durumu.
          </p>
        </div>

        {/* 4 Current Planet Transit Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentTransits.map((item, idx) => (
            <div
              key={idx}
              className="cosmic-card p-6 rounded-2xl border border-starlight-gold/20 flex flex-col justify-between hover:border-starlight-gold/50 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold font-serif text-xl">
                    {item.symbol}
                  </div>
                  <span className="text-[10px] tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-cosmic-plum border border-starlight-gold/20 text-starlight-gold/90 font-medium">
                    {item.badge}
                  </span>
                </div>

                <div className="text-xs font-mono text-starlight-gold mb-1">
                  {item.planet} in {item.sign} ({item.degree})
                </div>

                <div className="font-serif text-lg text-moonlight-ivory mb-2">
                  {item.energy}
                </div>

                <p className="text-xs text-nebula-gray font-light leading-relaxed">
                  {item.vibe}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-starlight-gold/10 text-[11px] text-starlight-gold/60 flex items-center justify-between">
                <span>Canlı Transit</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </div>
            </div>
          ))}
        </div>

        {/* Action Callout */}
        <div className="mt-12 p-6 rounded-3xl cosmic-card border border-starlight-gold/30 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-xl text-moonlight-ivory">
              Bu transitler senin doğum haritanı nasıl etkiliyor?
            </h4>
            <p className="text-xs sm:text-sm text-nebula-gray font-light">
              Doğum haritanı girerek gezegen geçişlerinin senin hangi hayat alanına denk geldiğini hemen öğren.
            </p>
          </div>
          <button
            onClick={onOpenBirthChart}
            className="btn-gold px-6 py-3 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap shadow-[0_0_15px_rgba(216,189,138,0.3)]"
          >
            Transit Haritamı Gör
          </button>
        </div>

      </div>
    </section>
  );
}
