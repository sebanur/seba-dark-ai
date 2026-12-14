import React from 'react';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';
import { BRAND } from '../data/brandContent';

export default function Footer({ onOpenBirthChart, onOpenAI }) {
  return (
    <footer className="relative bg-obsidian-card/90 border-t border-starlight-gold/20 pt-20 pb-12 overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cosmic-purple/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Col 1 & 2: Brand Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border border-starlight-gold/40 flex items-center justify-center">
                <span className="font-serif text-starlight-gold text-sm font-semibold">S</span>
              </div>
              <span className="font-serif text-xl tracking-[0.2em] text-moonlight-ivory">
                SEBA DARK
              </span>
            </div>

            <p className="font-serif italic text-starlight-gold text-sm tracking-wide">
              "{BRAND.philosophy}"
            </p>

            <p className="text-xs text-nebula-gray font-light max-w-sm leading-relaxed">
              Yapay zekâ ve astrolojinin buluştuğu kişisel keşif platformu. Her insanın içinde keşfedilmeyi bekleyen bir evren vardır.
            </p>

            <div className="pt-2 text-xs text-starlight-gold/80 font-mono tracking-wider">
              "{BRAND.sloganEn}" • "{BRAND.sloganTr}"
            </div>
          </div>

          {/* Col 3: Astroloji Araçları */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif text-sm text-moonlight-ivory tracking-widest uppercase mb-4 text-starlight-gold">
              Keşif Araçları
            </h4>
            <ul className="space-y-2.5 text-nebula-gray">
              <li>
                <button onClick={onOpenBirthChart} className="hover:text-starlight-gold transition-colors text-left">
                  Doğum Haritası Hesapla
                </button>
              </li>
              <li>
                <a href="#life-journey" className="hover:text-starlight-gold transition-colors">
                  Yaşam Yolculuğu & Satürn
                </a>
              </li>
              <li>
                <a href="#synastry" className="hover:text-starlight-gold transition-colors">
                  Sinastri Uyum Analizi
                </a>
              </li>
              <li>
                <a href="#career" className="hover:text-starlight-gold transition-colors">
                  Kariyer & Para Potansiyeli
                </a>
              </li>
              <li>
                <a href="#transits" className="hover:text-starlight-gold transition-colors">
                  Canlı Gezegen Geçişleri
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Platform & Kurumsal */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif text-sm text-moonlight-ivory tracking-widest uppercase mb-4 text-starlight-gold">
              Felsefe & Vizyon
            </h4>
            <ul className="space-y-2.5 text-nebula-gray">
              <li>
                <a href="#brand-intro" className="hover:text-starlight-gold transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#manifesto" className="hover:text-starlight-gold transition-colors">
                  Misyonumuz: Kendini Keşfet
                </a>
              </li>
              <li>
                <a href="#manifesto" className="hover:text-starlight-gold transition-colors">
                  Vizyonumuz: Geleceğe Işık Tut
                </a>
              </li>
              <li>
                <a href="#manifesto" className="hover:text-starlight-gold transition-colors">
                  Amacımız: Kendi Işığını Bul
                </a>
              </li>
              <li>
                <button onClick={onOpenAI} className="hover:text-starlight-gold transition-colors text-left">
                  Yapay Zekâ Astrolog Danışmanı
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Kozmik Bülten */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif text-sm text-moonlight-ivory tracking-widest uppercase mb-4 text-starlight-gold">
              Kozmik Döngü Bülteni
            </h4>
            <p className="text-nebula-gray leading-relaxed font-light">
              Yeniay, Dolunay ve önemli gezegen döngülerinde astrolojik farkındalık mektupları al.
            </p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="E-posta adresin..."
                className="w-full bg-obsidian border border-starlight-gold/25 rounded-xl px-3 py-2 text-xs text-moonlight-ivory focus:outline-none focus:border-starlight-gold"
              />
              <button
                onClick={() => alert("Kozmik döngü bültenine kaydınız alındı.")}
                className="btn-gold w-full py-2 rounded-xl text-xs uppercase tracking-wider font-semibold text-obsidian"
              >
                Abone Ol
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-starlight-gold/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-nebula-gray font-light">
          <div>
            © {new Date().getFullYear()} SEBA DARK. Tüm hakları saklıdır.
          </div>
          <div className="flex items-center gap-6 text-[11px]">
            <a href="#" className="hover:text-starlight-gold transition-colors">Gizlilik Sözleşmesi</a>
            <a href="#" className="hover:text-starlight-gold transition-colors">Kullanım Şartları</a>
            <a href="#" className="hover:text-starlight-gold transition-colors">Aydınlatma Metni</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
