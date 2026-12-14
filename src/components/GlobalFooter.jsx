import React, { useState } from 'react';
import { Compass, Sparkles, Heart, Bot, Calendar, ShieldCheck, Mail, MapPin, Hash, Layers, Info, X } from 'lucide-react';

const LEGAL_MODALS = {
  privacy: {
    title: 'Gizlilik Politikası (Privacy Policy)',
    body: 'SEBA DARK gizliliğinize en üst düzeyde saygı duyar. Doğum tarihi, doğum saati, konum koordinatları ve isim bilgileriniz yalnızca tarayıcınızda yerel olarak astronomik ve numerolojik hesaplamalar için işlenir. Kişisel verileriniz üçüncü taraf reklam ağlarına satılmaz veya dış sunuculara aktarılmaz.'
  },
  terms: {
    title: 'Kullanım Şartları (Terms of Use)',
    body: 'SEBA DARK platformundaki doğum haritası, numeroloji ve yapay zekâ sentez içerikleri yalnızca kişisel gelişim, farkındalık ve felsefi keşif amacı taşır. Tıbbi, hukuki veya finansal yatırım tavsiyesi yerine geçmez. Platformu kullanarak içeriklerin sembolik rehberlik niteliğinde olduğunu kabul etmiş olursunuz.'
  },
  kvkk: {
    title: 'KVKK Aydınlatma Metni',
    body: '6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında; platformda girdiğiniz tüm profil ve analiz verileri cihazınızdaki yerel depolama alanında (localStorage) tutulur. Profilim sayfasından dilediğiniz zaman verilerinizi güncelleyebilir veya tarayıcı önbelleğini temizleyerek kalıcı olarak silebilirsiniz.'
  }
};

export default function GlobalFooter({ onNavigate }) {
  const [legalModalKey, setLegalModalKey] = useState(null);
  const activeModal = legalModalKey ? LEGAL_MODALS[legalModalKey] : null;

  return (
    <footer className="relative bg-obsidian-card/95 border-t border-starlight-gold/20 pt-16 pb-12 px-6 sm:px-10 lg:px-14 text-moonlight-ivory">
      
      {/* Background Subtle Radial Nebula Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-cosmic-purple/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Main Grid: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Brand & Philosophy (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border border-starlight-gold/40 flex items-center justify-center">
                <span className="font-serif text-starlight-gold text-sm font-semibold">S</span>
              </div>
              <span className="font-serif text-2xl tracking-[0.2em] text-moonlight-ivory">
                SEBA DARK
              </span>
            </div>

            <p className="font-serif italic text-starlight-gold text-sm tracking-wide">
              &ldquo;Stay in the Darkness Long Enough, and You&apos;ll Begin to See.&rdquo;
            </p>

            <p className="text-xs text-nebula-gray font-light max-w-sm leading-relaxed">
              Her insanın içinde keşfedilmeyi bekleyen bir evren vardır. SEBA DARK, yapay zekâ, hassas gökbilimsel hesaplamalar ve kadim Pisagor numerolojisini bir araya getirerek seni kendi evreninin derinliklerine davet eden kişisel bir keşif platformudur.
            </p>

            <div className="text-xs text-starlight-gold/80 font-mono tracking-widest uppercase pt-1">
              Shine in Your Own Time. • Kendi zamanında parla.
            </div>
          </div>

          {/* Column 2: Platform Navigation Links (4 Cols) */}
          <div className="lg:col-span-4 space-y-3 text-xs">
            <h4 className="font-serif text-sm text-starlight-gold tracking-widest uppercase font-medium mb-4">
              Kozmik Keşifler & Modüller
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-moonlight-soft/80">
              <button
                onClick={() => onNavigate('home')}
                className="hover:text-starlight-gold transition-colors text-left flex items-center gap-2"
              >
                <span>Ana Sayfa (Home)</span>
              </button>

              <button
                onClick={() => onNavigate('natal-chart')}
                className="hover:text-starlight-gold transition-colors text-left flex items-center gap-2"
              >
                <Compass className="w-3.5 h-3.5 text-starlight-gold" />
                <span>Doğum Haritam</span>
              </button>

              <button
                onClick={() => onNavigate('journey')}
                className="hover:text-starlight-gold transition-colors text-left flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-starlight-gold" />
                <span>Kişisel Yolculuğum</span>
              </button>

              <button
                onClick={() => onNavigate('numerology')}
                className="hover:text-starlight-gold transition-colors text-left flex items-center gap-2"
              >
                <Hash className="w-3.5 h-3.5 text-starlight-gold" />
                <span>Numeroloji Haritası</span>
              </button>

              <button
                onClick={() => onNavigate('unified')}
                className="hover:text-starlight-gold transition-colors text-left flex items-center gap-2"
              >
                <Layers className="w-3.5 h-3.5 text-starlight-gold" />
                <span>Kişisel Keşif (Sentez)</span>
              </button>

              <button
                onClick={() => onNavigate('ai-astrologer')}
                className="hover:text-starlight-gold transition-colors text-left flex items-center gap-2"
              >
                <Bot className="w-3.5 h-3.5 text-starlight-gold" />
                <span>AI Astroloğum</span>
              </button>

              <button
                onClick={() => onNavigate('daily')}
                className="hover:text-starlight-gold transition-colors text-left flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5 text-starlight-gold" />
                <span>Günlük Astroloji</span>
              </button>

              <button
                onClick={() => onNavigate('saved')}
                className="hover:text-starlight-gold transition-colors text-left flex items-center gap-2"
              >
                <Heart className="w-3.5 h-3.5 text-starlight-gold" />
                <span>Kaydedilen Analizler</span>
              </button>
            </div>
          </div>

          {/* Column 3: Corporate & Contact (3 Cols) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif text-sm text-starlight-gold tracking-widest uppercase font-medium mb-4">
              Kurumsal & İletişim
            </h4>
            <ul className="space-y-2.5 text-moonlight-soft/80">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-starlight-gold transition-colors text-left flex items-center gap-2"
                >
                  <Info className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>Hakkımızda (About Us)</span>
                </button>
              </li>
              <li>
                <a
                  href="mailto:contact@sebadark.com"
                  className="hover:text-starlight-gold transition-colors flex items-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>contact@sebadark.com</span>
                </a>
              </li>
              <li>
                <span className="text-nebula-gray flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>İstanbul • Londra • Kozmoloji Ağı</span>
                </span>
              </li>
            </ul>

            <div className="pt-3">
              <div className="p-3.5 rounded-xl bg-cosmic-plum/60 border border-starlight-gold/20 text-[11px] text-nebula-gray space-y-1">
                <span className="text-starlight-gold font-medium block">✦ Kendi Zamanında Parla</span>
                <span>Doğum haritan ve sayıların bir kader hapishanesi değil, sonsuz potansiyelinin haritasıdır.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Astrology & Numerology Disclaimer (Ethical & Non-Deterministic Legal Requirement) */}
        <div className="p-4 rounded-xl bg-obsidian-light/80 border border-starlight-gold/15 text-[11px] text-nebula-gray/90 leading-relaxed font-light">
          <div className="flex items-center gap-2 text-starlight-gold font-semibold uppercase tracking-wider text-[10px] mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Astroloji & Numeroloji Yasal Sorumluluk Reddi (Disclaimer)</span>
          </div>
          <p>
            SEBA DARK platformunda sunulan astrolojik ve numerolojik analizler, gökbilimsel efemeris ve Pisagor matematik kurallarına dayalı sembolik bir kişisel farkındalık ve gelişim rehberliğidir. Astroloji ve numeroloji bilimsel bir kehanet yöntemi değildir. Sistemimiz ölüm, kaza, hastalık teşhisi veya garantili finansal kazançlara dair kesin iddialarda bulunmaz. Tüm içerikler kullanıcının kendi hür iradesiyle değerlendireceği felsefi ve içsel keşif araçları niteliğindedir.
          </p>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-6 border-t border-starlight-gold/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-nebula-gray font-light">
          <div>
            © {new Date().getFullYear()} SEBA DARK. Tüm hakları saklıdır.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px]">
            <button onClick={() => setLegalModalKey('privacy')} className="hover:text-starlight-gold transition-colors">
              Gizlilik Politikası (Privacy Policy)
            </button>
            <button onClick={() => setLegalModalKey('terms')} className="hover:text-starlight-gold transition-colors">
              Kullanım Şartları (Terms of Use)
            </button>
            <button onClick={() => setLegalModalKey('kvkk')} className="hover:text-starlight-gold transition-colors">
              KVKK
            </button>
          </div>
        </div>

      </div>

      {/* Clean In-App Legal Info Modal */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModalKey(null)}
        >
          <div
            className="max-w-lg w-full cosmic-card rounded-2xl p-6 sm:p-7 border border-starlight-gold/40 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-starlight-gold/15 pb-3">
              <h3 className="font-serif text-xl text-starlight-gold">{activeModal.title}</h3>
              <button
                onClick={() => setLegalModalKey(null)}
                className="p-1.5 rounded-lg text-nebula-gray hover:text-moonlight-ivory"
                aria-label="Kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-moonlight-soft/90 leading-relaxed font-light">
              {activeModal.body}
            </p>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setLegalModalKey(null)}
                className="btn-gold px-5 py-2 rounded-full text-xs uppercase tracking-wider font-bold"
              >
                Anladım
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
