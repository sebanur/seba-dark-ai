import React, { useState } from 'react';
import { Heart, Sparkles, Flame, Users, ArrowRight, ShieldCheck, Check } from 'lucide-react';

export default function SynastryLoveSection() {
  const [partner1, setPartner1] = useState("Sebanur (Yay / Aslan)");
  const [partner2, setPartner2] = useState("Partner (Koç / Terazi)");
  const [compatibility, setCompatibility] = useState(87);

  return (
    <section id="synastry" className="relative py-28 overflow-hidden bg-obsidian-light/30 border-t border-starlight-gold/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
            <Heart className="w-3.5 h-3.5" />
            <span>✦ SİNASTRİ & İLİŞKİ DİNAMİKLERİ ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-moonlight-ivory tracking-wide">
            İki Evrenin Gökyüzündeki Dansı
          </h2>
          <p className="text-sm sm:text-base text-nebula-gray font-light">
            İlişkiler tesadüf değildir. İki haritanın gezegenleri karşılaştığında hangi kapıların açıldığını ve hangi alanlarda dengelenmeniz gerektiğini keşfedin.
          </p>
        </div>

        {/* Synastry Interactive Card (Direct from Mockup) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Intersecting Sacred Geometry Orbits & Circular %87 Score */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="cosmic-card rounded-3xl p-8 border border-starlight-gold/30 shadow-2xl relative overflow-hidden w-full max-w-md flex flex-col items-center text-center">
              
              {/* Intersecting Orbit Rings Visualizer */}
              <div className="relative w-64 h-48 flex items-center justify-center my-4">
                {/* Orbit 1 */}
                <div className="absolute left-6 w-36 h-36 rounded-full border border-starlight-gold/40 animate-orbit" />
                <div className="absolute left-6 w-36 h-36 rounded-full border border-starlight-gold/20 -rotate-45" />

                {/* Orbit 2 */}
                <div className="absolute right-6 w-36 h-36 rounded-full border border-cosmic-purple/80 border-t-starlight-gold/60 animate-orbit-reverse" />
                <div className="absolute right-6 w-36 h-36 rounded-full border border-starlight-gold/20 rotate-45" />

                {/* Center Sacred Intersecting Glow */}
                <div className="relative z-10 w-24 h-24 rounded-full bg-cosmic-plum/90 border border-starlight-gold flex flex-col items-center justify-center shadow-[0_0_25px_rgba(216,189,138,0.4)]">
                  <span className="text-[10px] text-starlight-gold/80 uppercase tracking-widest font-medium">Uyum Oranı</span>
                  <span className="font-serif text-3xl font-bold text-moonlight-ivory">%87</span>
                </div>
              </div>

              {/* Exact Mockup Text */}
              <div className="space-y-3 mt-2">
                <p className="font-serif text-lg text-moonlight-ivory">
                  "Birbirinizi tamamlayan çok güçlü bir bağa sahipsiniz."
                </p>
                <p className="text-xs text-nebula-gray font-light max-w-xs mx-auto">
                  Ateş ve Hava elementlerinin dengeli sentezi; yüksek zihinsel ilham, tutkulu macera arzusu ve güçlü ruhsal telepatik uyum.
                </p>
              </div>

              {/* Action Button */}
              <button className="btn-cosmic-ghost mt-6 px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold flex items-center gap-2 group">
                <span>Detaylı Sinastri Raporu</span>
                <ArrowRight className="w-3.5 h-3.5 text-starlight-gold group-hover:translate-x-1 transition-transform" />
              </button>

            </div>
          </div>

          {/* Right Column: Key Synastry Aspects */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Ay-Ay Duygusal Uyum */}
            <div className="cosmic-card p-5 rounded-2xl border border-starlight-gold/20 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-moonlight-ivory">
                    Ay & Ay Uyumu: Derin Ruhsal Güven
                  </h4>
                  <span className="text-xs font-mono text-starlight-gold">%94</span>
                </div>
                <p className="text-xs text-nebula-gray leading-relaxed font-light">
                  Birbirinizin duygusal ihtiyaçlarını kelimelere dökmeden hissedebilme yeteneği. Ev ortamında huzur ve duygusal sığınak sunan bir bağ.
                </p>
              </div>
            </div>

            {/* Venüs-Mars Tutku */}
            <div className="cosmic-card p-5 rounded-2xl border border-starlight-gold/20 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold flex-shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-moonlight-ivory">
                    Venüs & Mars: Manyetik Çekim ve Tutku
                  </h4>
                  <span className="text-xs font-mono text-starlight-gold">%89</span>
                </div>
                <p className="text-xs text-nebula-gray leading-relaxed font-light">
                  Fiziksel ve romantik kimyanın zamanla solmayıp aksine olgunlaşarak derinleştiği güçlü bir kutupsal çekim açısı.
                </p>
              </div>
            </div>

            {/* Merkür İletişim */}
            <div className="cosmic-card p-5 rounded-2xl border border-starlight-gold/20 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold flex-shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-moonlight-ivory">
                    Merkür & Jüpiter: Zihinsel Genişleme
                  </h4>
                  <span className="text-xs font-mono text-starlight-gold">%85</span>
                </div>
                <p className="text-xs text-nebula-gray leading-relaxed font-light">
                  Birlikte öğrenme, dünyayı gezme ve birbirinizin vizyonunu büyütme potansiyeli. Sohbetlerin asla tükenmediği bir zihinsel ortaklık.
                </p>
              </div>
            </div>

            {/* Satürn Karmik Bağ */}
            <div className="cosmic-card p-5 rounded-2xl border border-starlight-gold/20 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-cosmic-purple/50 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-moonlight-ivory">
                    Satürn Bağı: Karmik Sadakat ve Güven
                  </h4>
                  <span className="text-xs font-mono text-starlight-gold">%91</span>
                </div>
                <p className="text-xs text-nebula-gray leading-relaxed font-light">
                  Zorluklar karşısında dağılmayan, sorumluluk alan ve zamanın sınavlarına meydan okuyan köklü bir ruhsal sözleşme.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
