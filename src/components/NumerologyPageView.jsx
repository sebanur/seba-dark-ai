import React, { useState, useEffect } from 'react';
import { calculateCompleteNumerology } from '../utils/numerologyEngine';
import { Sparkles, Hash, Calculator, ShieldCheck, Bookmark, Check, User, Info, ArrowRight, HelpCircle } from 'lucide-react';

export default function NumerologyPageView({ userProfile, onUpdateProfile, onSaveInsight }) {
  const [fullNameInput, setFullNameInput] = useState(userProfile?.fullName || userProfile?.name || 'Sebanur');
  const [savedSuccess, setSavedSuccess] = useState(null);
  const [activeTab, setActiveTab] = useState('core'); // 'core' | 'cycles' | 'pinnacles' | 'challenges'

  useEffect(() => {
    const profileName = userProfile?.fullName || userProfile?.name;
    if (profileName) {
      setFullNameInput(profileName);
    }
  }, [userProfile?.fullName, userProfile?.name]);

  const numerology = calculateCompleteNumerology(
    userProfile?.birthDate || '1996-12-14',
    fullNameInput
  );

  const handleUpdateName = (e) => {
    e.preventDefault();
    if (onUpdateProfile) {
      onUpdateProfile({
        ...userProfile,
        fullName: fullNameInput
      });
    }
  };

  const handleSaveNumber = (title, numData) => {
    onSaveInsight({
      id: `num-${title}-${Date.now()}`,
      title: `${title} (${numData.value})`,
      category: 'Numeroloji',
      content: `${numData.meta.title} — ${numData.meta.summary} (Güçlü Yönler: ${numData.meta.strengths})`,
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
    });
    setSavedSuccess(title);
    setTimeout(() => setSavedSuccess(null), 2500);
  };

  return (
    <div className="relative pt-24 pb-20 px-4 sm:px-8 max-w-6xl mx-auto space-y-8 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="cosmic-card p-6 sm:p-8 rounded-3xl border border-starlight-gold/30 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
              <Hash className="w-3.5 h-3.5" />
              <span>✦ PİSAGOR NUMEROLOJİ MOTORU ✦</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-moonlight-ivory">
              Kişisel Numeroloji Analizin
            </h1>
            <p className="text-sm text-nebula-gray font-light max-w-xl">
              Evren sayılar üzerine kuruludur. Doğum tarihin ve isminin Pisagor sayısal titreşimleriyle gizli potansiyelini, hayat yolunu ve kişisel döngülerini keşfet.
            </p>
          </div>

          {/* Life Path Highlight Badge */}
          <div className="p-4 sm:p-5 rounded-2xl bg-cosmic-plum/90 border border-starlight-gold/40 text-center min-w-[200px] shadow-lg">
            <span className="text-[10px] text-starlight-gold uppercase tracking-widest font-mono">
              Hayat Yolu Sayın
            </span>
            <div className="font-serif text-4xl sm:text-5xl font-bold text-moonlight-ivory mt-0.5">
              {numerology.lifePath.value}
            </div>
            <div className="mt-1 text-xs text-starlight-gold font-medium">
              {numerology.lifePath.meta.title}
            </div>
          </div>
        </div>

        {/* Optional Full Name Input Form with Privacy Reassurance */}
        <div className="mt-8 pt-6 border-t border-starlight-gold/15">
          <form onSubmit={handleUpdateName} className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex-1 w-full">
              <div className="flex items-center justify-between text-xs mb-1">
                <label className="text-moonlight-ivory font-medium flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-starlight-gold" />
                  <span>Tam Adın ve Soyadın (İsteğe Bağlı)</span>
                </label>
                <span className="text-nebula-gray text-[11px] italic">
                  İfade, Ruh Güdüsü ve Kişilik sayıları için gereklidir
                </span>
              </div>
              <input
                type="text"
                placeholder="Kimlikte yazan tam adın ve soyadın..."
                value={fullNameInput}
                onChange={(e) => setFullNameInput(e.target.value)}
                className="w-full bg-obsidian/80 border border-starlight-gold/25 focus:border-starlight-gold rounded-xl px-4 py-2.5 text-xs sm:text-sm text-moonlight-ivory focus:outline-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="btn-gold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold whitespace-nowrap self-end sm:self-auto sm:mt-5"
            >
              Hesapla
            </button>
          </form>

          <div className="flex items-center gap-2 mt-2 text-[11px] text-nebula-gray/80 font-light">
            <ShieldCheck className="w-3.5 h-3.5 text-starlight-gold/80" />
            <span>Kişisel Veri Güvenliği: İsminiz yalnızca yerel Pisagor matematiksel analizi için kullanılır; asla sunucularda depolanmaz veya satılmaz.</span>
          </div>

          {/* Pythagorean Letter Breakdown & Karmic Debt Strip */}
          {numerology.nameNumbers && numerology.nameNumbers.letterBreakdown.length > 0 && (
            <div className="mt-4 pt-4 border-t border-starlight-gold/10 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="text-starlight-gold font-mono uppercase tracking-wider">
                  Pisagor Harf Matrisi ({numerology.nameNumbers.letterCount} Harf)
                </span>
                <span className="text-nebula-gray">
                  Altın: Sesli Harfler (Ruh Güdüsü) • Fildişi: Sessiz Harfler (Kişilik)
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {numerology.nameNumbers.letterBreakdown.map((item, idx) => (
                  <div
                    key={idx}
                    className={`w-8 py-1 rounded-lg border text-center font-mono text-[11px] ${
                      item.isVowel
                        ? 'bg-starlight-gold/15 border-starlight-gold/50 text-starlight-gold font-bold'
                        : 'bg-obsidian/70 border-starlight-gold/15 text-moonlight-ivory/85'
                    }`}
                  >
                    <div>{item.char}</div>
                    <div className="text-[9px] opacity-80">{item.val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {numerology.karmicDebts && numerology.karmicDebts.length > 0 && (
            <div className="mt-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-semibold">
                ✦ Karmik Borç İzleri Tespit Edildi
              </div>
              {numerology.karmicDebts.map((kd, idx) => (
                <div key={idx} className="text-xs text-moonlight-soft/90 font-light">
                  <span className="text-amber-300 font-medium">{kd.source} ({kd.code}):</span> {kd.lesson}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-starlight-gold/20 pb-3 text-xs overflow-x-auto">
        <button
          onClick={() => setActiveTab('core')}
          className={`px-5 py-2 rounded-xl font-medium transition-all ${
            activeTab === 'core'
              ? 'bg-starlight-gold text-obsidian font-bold shadow-[0_0_15px_rgba(216,189,138,0.3)]'
              : 'text-nebula-gray hover:text-moonlight-ivory'
          }`}
        >
          Temel Çekirdek Sayılar (Core Numbers)
        </button>
        <button
          onClick={() => setActiveTab('cycles')}
          className={`px-5 py-2 rounded-xl font-medium transition-all ${
            activeTab === 'cycles'
              ? 'bg-starlight-gold text-obsidian font-bold shadow-[0_0_15px_rgba(216,189,138,0.3)]'
              : 'text-nebula-gray hover:text-moonlight-ivory'
          }`}
        >
          Kişisel Yıl, Ay & Gün Döngüleri
        </button>
        <button
          onClick={() => setActiveTab('pinnacles')}
          className={`px-5 py-2 rounded-xl font-medium transition-all ${
            activeTab === 'pinnacles'
              ? 'bg-starlight-gold text-obsidian font-bold shadow-[0_0_15px_rgba(216,189,138,0.3)]'
              : 'text-nebula-gray hover:text-moonlight-ivory'
          }`}
        >
          4 Zirve Dönemi (Pinnacles)
        </button>
        <button
          onClick={() => setActiveTab('challenges')}
          className={`px-5 py-2 rounded-xl font-medium transition-all ${
            activeTab === 'challenges'
              ? 'bg-starlight-gold text-obsidian font-bold shadow-[0_0_15px_rgba(216,189,138,0.3)]'
              : 'text-nebula-gray hover:text-moonlight-ivory'
          }`}
        >
          4 Meydan Okuma Sınavı (Challenges)
        </button>
      </div>

      {/* Tab 1: Core Numbers */}
      {activeTab === 'core' && (
        <div className="space-y-6">
          <div className="text-xs text-nebula-gray flex items-center justify-between">
            <span>Doğum Tarihi ve İsimden Türetilen 6 Temel Sayı</span>
            <span className="text-starlight-gold">Pisagor Metodolojisi</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. Life Path Number */}
            <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/30 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-cosmic-plum text-starlight-gold border border-starlight-gold/20">
                    Doğum Tarihinden (Değişmez)
                  </span>
                  <button
                    onClick={() => handleSaveNumber('Hayat Yolu Sayısı', numerology.lifePath)}
                    className="text-nebula-gray hover:text-starlight-gold transition-colors"
                  >
                    {savedSuccess === 'Hayat Yolu Sayısı' ? <Check className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex items-baseline gap-3 my-2">
                  <span className="font-serif text-4xl font-bold text-moonlight-ivory">{numerology.lifePath.value}</span>
                  <span className="font-serif text-xl text-starlight-gold">{numerology.lifePath.meta.title}</span>
                </div>

                <div className="text-[11px] font-mono text-starlight-gold/80 mb-3 bg-obsidian/60 p-2 rounded-lg border border-white/5">
                  Hesaplama: {numerology.lifePath.formula}
                </div>

                <p className="text-xs sm:text-sm text-moonlight-soft leading-relaxed font-light mb-3">
                  {numerology.lifePath.meta.summary}
                </p>

                <div className="space-y-1.5 text-xs">
                  <div>
                    <span className="text-starlight-gold font-medium">Güçlü Yönler: </span>
                    <span className="text-nebula-gray">{numerology.lifePath.meta.strengths}</span>
                  </div>
                  <div>
                    <span className="text-red-400 font-medium">Gölge Sınavlar: </span>
                    <span className="text-nebula-gray">{numerology.lifePath.meta.challenges}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-starlight-gold/15 text-[11px] text-starlight-gold italic font-serif">
                ✦ {numerology.lifePath.meta.spiritualAdvice}
              </div>
            </div>

            {/* 2. Birthday Number */}
            <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/25 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-cosmic-plum text-starlight-gold border border-starlight-gold/20">
                    Doğduğun Günden
                  </span>
                  <button
                    onClick={() => handleSaveNumber('Doğum Günü Sayısı', numerology.birthday)}
                    className="text-nebula-gray hover:text-starlight-gold transition-colors"
                  >
                    {savedSuccess === 'Doğum Günü Sayısı' ? <Check className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex items-baseline gap-3 my-2">
                  <span className="font-serif text-4xl font-bold text-moonlight-ivory">{numerology.birthday.value}</span>
                  <span className="font-serif text-xl text-starlight-gold">Doğum Günü Sayısı ({numerology.birthday.day})</span>
                </div>

                <div className="text-[11px] font-mono text-starlight-gold/80 mb-3 bg-obsidian/60 p-2 rounded-lg border border-white/5">
                  Hesaplama: {numerology.birthday.formula}
                </div>

                <p className="text-xs sm:text-sm text-moonlight-soft leading-relaxed font-light mb-3">
                  Doğum günü sayısı, hayata gelirken yanında getirdiğin özel armağanı ve içgüdüsel yeteneğini temsil eder. {numerology.birthday.meta.summary}
                </p>

                <div className="space-y-1.5 text-xs">
                  <div>
                    <span className="text-starlight-gold font-medium">Doğal Yetenek: </span>
                    <span className="text-nebula-gray">{numerology.birthday.meta.strengths}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-starlight-gold/15 text-[11px] text-starlight-gold italic font-serif">
                ✦ {numerology.birthday.meta.spiritualAdvice}
              </div>
            </div>

            {/* 3. Expression / Destiny Number (Name-Based) */}
            {numerology.nameNumbers && (
              <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/25 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-starlight-gold/15 text-starlight-gold border border-starlight-gold/30">
                      Tam İsimden (İfade / Kader)
                    </span>
                    <button
                      onClick={() => handleSaveNumber('İfade / Kader Sayısı', numerology.nameNumbers.expression)}
                      className="text-nebula-gray hover:text-starlight-gold transition-colors"
                    >
                      {savedSuccess === 'İfade / Kader Sayısı' ? <Check className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex items-baseline gap-3 my-2">
                    <span className="font-serif text-4xl font-bold text-moonlight-ivory">{numerology.nameNumbers.expression.value}</span>
                    <span className="font-serif text-xl text-starlight-gold">{numerology.nameNumbers.expression.meta.title}</span>
                  </div>

                  <div className="text-[11px] font-mono text-starlight-gold/80 mb-3 bg-obsidian/60 p-2 rounded-lg border border-white/5">
                    {numerology.nameNumbers.expression.formula}
                  </div>

                  <p className="text-xs sm:text-sm text-moonlight-soft leading-relaxed font-light mb-3">
                    İfade Sayısı (Kader Sayısı), hayat sahnesine çıktığında sahip olduğun toplam potansiyeli ve toplumda bırakacağın izi simgeler.
                  </p>

                  <div className="space-y-1.5 text-xs">
                    <div>
                      <span className="text-starlight-gold font-medium">Kader Potansiyeli: </span>
                      <span className="text-nebula-gray">{numerology.nameNumbers.expression.meta.strengths}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-starlight-gold/15 text-[11px] text-starlight-gold italic font-serif">
                  ✦ {numerology.nameNumbers.expression.meta.spiritualAdvice}
                </div>
              </div>
            )}

            {/* 4. Soul Urge Number (Name Vowels) */}
            {numerology.nameNumbers && (
              <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/25 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-cosmic-purple/60 text-starlight-gold border border-starlight-gold/30">
                      Sesli Harflerden (Ruh Güdüsü)
                    </span>
                    <button
                      onClick={() => handleSaveNumber('Ruh Güdüsü Sayısı', numerology.nameNumbers.soulUrge)}
                      className="text-nebula-gray hover:text-starlight-gold transition-colors"
                    >
                      {savedSuccess === 'Ruh Güdüsü Sayısı' ? <Check className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex items-baseline gap-3 my-2">
                    <span className="font-serif text-4xl font-bold text-moonlight-ivory">{numerology.nameNumbers.soulUrge.value}</span>
                    <span className="font-serif text-xl text-starlight-gold">{numerology.nameNumbers.soulUrge.meta.title}</span>
                  </div>

                  <div className="text-[11px] font-mono text-starlight-gold/80 mb-3 bg-obsidian/60 p-2 rounded-lg border border-white/5">
                    {numerology.nameNumbers.soulUrge.formula}
                  </div>

                  <p className="text-xs sm:text-sm text-moonlight-soft leading-relaxed font-light mb-3">
                    Ruh Güdüsü (Kalp Arzusu), kimse görmediğinde kalbinin en derininde arzuladığı şeyi ve seni gerçekten neyin mutlu ettiğini gösterir.
                  </p>

                  <div className="space-y-1.5 text-xs">
                    <div>
                      <span className="text-starlight-gold font-medium">Kalp Motivasyonu: </span>
                      <span className="text-nebula-gray">{numerology.nameNumbers.soulUrge.meta.strengths}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-starlight-gold/15 text-[11px] text-starlight-gold italic font-serif">
                  ✦ {numerology.nameNumbers.soulUrge.meta.spiritualAdvice}
                </div>
              </div>
            )}

            {/* 5. Personality Number (Name Consonants) */}
            {numerology.nameNumbers && (
              <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/25 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-cosmic-plum text-starlight-gold border border-starlight-gold/20">
                      Sessiz Harflerden (Kişilik)
                    </span>
                    <button
                      onClick={() => handleSaveNumber('Kişilik Sayısı', numerology.nameNumbers.personality)}
                      className="text-nebula-gray hover:text-starlight-gold transition-colors"
                    >
                      {savedSuccess === 'Kişilik Sayısı' ? <Check className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex items-baseline gap-3 my-2">
                    <span className="font-serif text-4xl font-bold text-moonlight-ivory">{numerology.nameNumbers.personality.value}</span>
                    <span className="font-serif text-xl text-starlight-gold">{numerology.nameNumbers.personality.meta.title}</span>
                  </div>

                  <div className="text-[11px] font-mono text-starlight-gold/80 mb-3 bg-obsidian/60 p-2 rounded-lg border border-white/5">
                    {numerology.nameNumbers.personality.formula}
                  </div>

                  <p className="text-xs sm:text-sm text-moonlight-soft leading-relaxed font-light mb-3">
                    Kişilik Sayısı, dış dünyanın seni ilk algıladığı auranı, sosyal vitrinini ve sergilediğin ilk izlenimi belirler.
                  </p>
                </div>

                <div className="pt-3 border-t border-starlight-gold/15 text-[11px] text-starlight-gold italic font-serif">
                  ✦ {numerology.nameNumbers.personality.meta.spiritualAdvice}
                </div>
              </div>
            )}

            {/* 6. Maturity Number */}
            {numerology.maturity && (
              <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/25 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-starlight-gold/20 text-starlight-gold border border-starlight-gold/30">
                      Hayat Yolu + İfade Toplamı
                    </span>
                    <button
                      onClick={() => handleSaveNumber('Olgunluk Sayısı', numerology.maturity)}
                      className="text-nebula-gray hover:text-starlight-gold transition-colors"
                    >
                      {savedSuccess === 'Olgunluk Sayısı' ? <Check className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex items-baseline gap-3 my-2">
                    <span className="font-serif text-4xl font-bold text-moonlight-ivory">{numerology.maturity.value}</span>
                    <span className="font-serif text-xl text-starlight-gold">{numerology.maturity.meta.title}</span>
                  </div>

                  <div className="text-[11px] font-mono text-starlight-gold/80 mb-3 bg-obsidian/60 p-2 rounded-lg border border-white/5">
                    {numerology.maturity.formula}
                  </div>

                  <p className="text-xs sm:text-sm text-moonlight-soft leading-relaxed font-light mb-3">
                    Olgunluk Sayısı, 40-45 yaşlarından sonra baskınlaşan, iki ana enerjinin birleştiği nihai ruhsal hedefi ve ikinci yaşam evresini gösterir.
                  </p>
                </div>

                <div className="pt-3 border-t border-starlight-gold/15 text-[11px] text-starlight-gold italic font-serif">
                  ✦ {numerology.maturity.meta.spiritualAdvice}
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Tab 2: Personal Cycles */}
      {activeTab === 'cycles' && (
        <div className="space-y-6">
          <div className="text-xs text-nebula-gray flex items-center justify-between">
            <span>Yıl, Ay ve Gün Sayısal Ritimleri ({numerology.cycles.targetDateFormatted})</span>
            <span className="text-starlight-gold">Döngüsel Akış</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Personal Year */}
            <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/40 flex flex-col justify-between space-y-4 shadow-xl">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold px-2.5 py-0.5 rounded-full bg-starlight-gold/15 border border-starlight-gold/30">
                  {numerology.cycles.personalYear.year} Yılı Enerjisi
                </span>

                <div className="flex items-baseline gap-2 my-3">
                  <span className="font-serif text-5xl font-bold text-moonlight-ivory">{numerology.cycles.personalYear.value}</span>
                  <span className="text-sm font-semibold text-starlight-gold">. Kişisel Yıl</span>
                </div>

                <div className="text-[11px] font-mono text-starlight-gold/80 mb-3 bg-obsidian/60 p-2 rounded-lg border border-white/5">
                  {numerology.cycles.personalYear.formula}
                </div>

                <p className="text-xs sm:text-sm text-moonlight-soft leading-relaxed font-light">
                  {numerology.cycles.personalYear.theme}
                </p>
              </div>

              <div className="pt-3 border-t border-starlight-gold/15 text-[11px] text-starlight-gold">
                9 Yıllık Epik Yaşam Döngüsü
              </div>
            </div>

            {/* Personal Month */}
            <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/25 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold px-2.5 py-0.5 rounded-full bg-cosmic-plum border border-starlight-gold/20">
                  Bu Ayın Ruhu
                </span>

                <div className="flex items-baseline gap-2 my-3">
                  <span className="font-serif text-5xl font-bold text-moonlight-ivory">{numerology.cycles.personalMonth.value}</span>
                  <span className="text-sm font-semibold text-starlight-gold">. Kişisel Ay</span>
                </div>

                <div className="text-[11px] font-mono text-starlight-gold/80 mb-3 bg-obsidian/60 p-2 rounded-lg border border-white/5">
                  {numerology.cycles.personalMonth.formula}
                </div>

                <p className="text-xs sm:text-sm text-moonlight-soft leading-relaxed font-light">
                  {numerology.cycles.personalMonth.theme}
                </p>
              </div>

              <div className="pt-3 border-t border-starlight-gold/15 text-[11px] text-starlight-gold/70">
                Aylık Odak Alanı
              </div>
            </div>

            {/* Personal Day */}
            <div className="cosmic-card rounded-2xl p-6 border border-starlight-gold/25 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold px-2.5 py-0.5 rounded-full bg-cosmic-plum border border-starlight-gold/20">
                  Günün Titreşimi
                </span>

                <div className="flex items-baseline gap-2 my-3">
                  <span className="font-serif text-5xl font-bold text-moonlight-ivory">{numerology.cycles.personalDay.value}</span>
                  <span className="text-sm font-semibold text-starlight-gold">. Kişisel Gün</span>
                </div>

                <div className="text-[11px] font-mono text-starlight-gold/80 mb-3 bg-obsidian/60 p-2 rounded-lg border border-white/5">
                  {numerology.cycles.personalDay.formula}
                </div>

                <p className="text-xs sm:text-sm text-moonlight-soft leading-relaxed font-light">
                  {numerology.cycles.personalDay.theme}
                </p>
              </div>

              <div className="pt-3 border-t border-starlight-gold/15 text-[11px] text-starlight-gold/70">
                Günlük Tavır & İrade
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Tab 3: Pinnacles */}
      {activeTab === 'pinnacles' && (
        <div className="space-y-6">
          <div className="text-xs text-nebula-gray flex items-center justify-between">
            <span>Yaşam Boyu 4 Büyük Zirve (Pinnacle) Evresi</span>
            <span className="text-starlight-gold">Ruhsal Yükselişler</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {numerology.pinnacles.map((p) => (
              <div
                key={p.num}
                className={`cosmic-card rounded-2xl p-5 border flex flex-col justify-between space-y-3 ${
                  p.isActive ? 'border-starlight-gold bg-cosmic-plum/85 shadow-[0_0_20px_rgba(216,189,138,0.2)]' : 'border-starlight-gold/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 text-xs text-starlight-gold font-mono mb-1">
                    <span>{p.title}</span>
                    <span className="px-2 py-0.5 rounded bg-cosmic-purple/60 border border-starlight-gold/20 whitespace-nowrap">{p.ageRange}</span>
                  </div>
                  {p.isActive && (
                    <span className="inline-block text-[9px] font-mono uppercase px-2 py-0.5 rounded-full bg-starlight-gold text-obsidian font-bold mb-1">
                      Aktif Zirve Dönemi
                    </span>
                  )}

                  <div className="flex items-baseline gap-2 my-2">
                    <span className="font-serif text-3xl font-bold text-moonlight-ivory">{p.value}</span>
                    <span className="text-xs text-starlight-gold font-serif">{p.meta.title}</span>
                  </div>

                  <p className="text-xs text-moonlight-soft/85 leading-relaxed font-light">
                    {p.theme}
                  </p>
                </div>

                <div className="pt-2 border-t border-starlight-gold/15 text-[11px] text-nebula-gray italic">
                  {p.meta.spiritualAdvice}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Challenges */}
      {activeTab === 'challenges' && (
        <div className="space-y-6">
          <div className="text-xs text-nebula-gray flex items-center justify-between">
            <span>Karmik Gelişim Eşikleri & Meydan Okumalar</span>
            <span className="text-starlight-gold">Karakter İnşası</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {numerology.challenges.map((c) => (
              <div
                key={c.num}
                className={`cosmic-card rounded-2xl p-6 border ${
                  c.isMain ? 'border-starlight-gold/50 bg-cosmic-plum/80 shadow-lg' : 'border-starlight-gold/20'
                } space-y-2`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-starlight-gold">{c.title}</span>
                  {c.isMain && (
                    <span className="px-2 py-0.5 rounded-full bg-starlight-gold text-obsidian text-[10px] font-bold">
                      Ana Yaşam Sınavı
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-3 my-1">
                  <span className="font-serif text-3xl font-bold text-moonlight-ivory">{c.value}</span>
                  <span className="text-xs font-mono text-starlight-gold">. Meydan Okuma Sayısı</span>
                </div>

                <p className="text-xs sm:text-sm text-moonlight-soft leading-relaxed font-light">
                  {c.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
