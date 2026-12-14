import React, { useState } from 'react';
import { Sparkles, Check, Crown, X, Shield, ArrowRight } from 'lucide-react';

export default function MembershipModal({ isOpen, onClose }) {
  const [billingCycle, setBillingCycle] = useState('yearly'); // 'monthly' | 'yearly'

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/85 backdrop-blur-xl overflow-y-auto">
      <div className="relative w-full max-w-4xl my-8 bg-obsidian-card border border-starlight-gold/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-starlight-gold/20 flex items-center justify-between bg-cosmic-plum/70">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-starlight-gold/40 flex items-center justify-center text-starlight-gold">
              <Crown className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-xl text-moonlight-ivory tracking-wide">
                ✦ SEBA DARK Üyelik Planları
              </h3>
              <p className="text-[11px] text-starlight-gold/80 font-light">
                Kendi Evreninin Kapılarını Sınırsızca Arala
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-starlight-gold/20 flex items-center justify-center text-nebula-gray hover:text-moonlight-ivory hover:border-starlight-gold transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Billing Switcher */}
          <div className="flex items-center justify-center">
            <div className="p-1 rounded-full bg-cosmic-plum border border-starlight-gold/25 flex items-center gap-1">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-starlight-gold text-obsidian font-semibold'
                    : 'text-nebula-gray hover:text-moonlight-ivory'
                }`}
              >
                Aylık Ödeme
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  billingCycle === 'yearly'
                    ? 'bg-starlight-gold text-obsidian font-semibold'
                    : 'text-nebula-gray hover:text-moonlight-ivory'
                }`}
              >
                <span>Yıllık (2 Ay Hediye)</span>
                <span className="text-[9px] uppercase px-1.5 py-0.2 rounded bg-red-500/80 text-white font-bold">
                  %25 İndirim
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Free Tier */}
            <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/20 flex flex-col justify-between">
              <div>
                <span className="text-[10px] tracking-widest uppercase font-mono text-starlight-gold/80 border border-starlight-gold/20 px-2.5 py-0.5 rounded-full bg-cosmic-plum">
                  Ücretsiz Kaşif
                </span>
                <div className="mt-4 mb-2">
                  <span className="font-serif text-3xl text-moonlight-ivory">0 ₺</span>
                  <span className="text-xs text-nebula-gray font-light"> / her zaman</span>
                </div>
                <p className="text-xs text-nebula-gray leading-relaxed mb-6 font-light">
                  Astrolojik evrenine ilk adımı atman için temel özellikler.
                </p>

                <ul className="space-y-3 text-xs text-moonlight-soft">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-starlight-gold" />
                    <span>Temel Doğum Haritası Çarkı</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-starlight-gold" />
                    <span>Büyük Üçlü (Güneş, Ay, Yükselen) Analizi</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-starlight-gold" />
                    <span>Günlük Ay Fazı ve Ruh Hali Takibi</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-nebula-gray">
                    <span className="w-4 text-center font-bold">✕</span>
                    <span>Günde sadece 3 AI Astrolog sorusu</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-nebula-gray">
                    <span className="w-4 text-center font-bold">✕</span>
                    <span>Sinastri ve Kariyer Raporları kilitli</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={onClose}
                className="btn-cosmic-ghost w-full py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold mt-8"
              >
                Ücretsiz Devam Et
              </button>
            </div>

            {/* Premium Tier */}
            <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/50 bg-cosmic-plum/60 shadow-[0_0_30px_rgba(216,189,138,0.2)] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 px-4 py-1 bg-starlight-gold text-obsidian text-[10px] uppercase font-bold tracking-widest rounded-bl-xl shadow-md">
                Tavsiye Edilen
              </div>

              <div>
                <span className="text-[10px] tracking-widest uppercase font-mono text-starlight-gold border border-starlight-gold/40 px-2.5 py-0.5 rounded-full bg-starlight-gold/15">
                  Dark Mystic VIP
                </span>
                <div className="mt-4 mb-2">
                  <span className="font-serif text-3xl text-moonlight-ivory">
                    {billingCycle === 'yearly' ? '189 ₺' : '249 ₺'}
                  </span>
                  <span className="text-xs text-starlight-gold font-light"> / ay</span>
                </div>
                <p className="text-xs text-starlight-light/80 leading-relaxed mb-6 font-light">
                  Tüm gezegen evleri, sınırsız AI ve kişisel zaman çizelgenin tam açılımı.
                </p>

                <ul className="space-y-3 text-xs text-moonlight-ivory">
                  <li className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-starlight-gold" />
                    <span className="font-medium">10 Gezegen, Asteroitler & 12 Ev Derin Analizi</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-starlight-gold" />
                    <span className="font-medium">7/24 Sınırsız AI Astrolog Sesli/Yazılı Danışmanlığı</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-starlight-gold" />
                    <span className="font-medium">Sinastri & Partner Uyum Haritası (%87 uyum analizi)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-starlight-gold" />
                    <span className="font-medium">Satürn Dönüşü & Kariyer Potansiyeli Rehberliği</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-starlight-gold" />
                    <span className="font-medium">Kişiselleştirilmiş 40 Sayfalık PDF Kozmik Kitapçık</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => {
                  alert("SEBA DARK VIP üyeliğiniz başarıyla başlatıldı! Kendi zamanında parla.");
                  onClose();
                }}
                className="btn-gold w-full py-3 rounded-xl text-xs uppercase tracking-wider font-bold mt-8 shadow-[0_0_15px_rgba(216,189,138,0.4)]"
              >
                VIP Keşfe Katıl
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
