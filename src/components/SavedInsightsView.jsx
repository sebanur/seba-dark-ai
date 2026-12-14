import React, { useState } from 'react';
import { Heart, Trash2, Bookmark, Calendar, Sparkles, Compass, Bot } from 'lucide-react';

export default function SavedInsightsView({ savedInsights, onRemoveInsight, onNavigate }) {
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'Doğum Haritası', 'Numeroloji', 'Kişisel Keşif', 'Kişisel Yolculuk', 'AI Danışmanlığı', 'Günlük Astroloji'];

  const filteredItems = savedInsights.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <div className="relative pt-24 pb-20 px-4 sm:px-8 max-w-5xl mx-auto space-y-8 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="cosmic-card p-6 sm:p-8 rounded-3xl border border-starlight-gold/30 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold">
            <Heart className="w-3.5 h-3.5" />
            <span>✦ KİŞİSEL KOZMİK ARŞİV ✦</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-moonlight-ivory">
            Kaydedilen Analizler
          </h1>
          <p className="text-xs sm:text-sm text-nebula-gray font-light max-w-md">
            Doğum haritandan, yaşam çizelgenden ve AI astrolog sohbetlerinden favorilerine eklediğin rehberlik kayıtları.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-cosmic-plum/90 border border-starlight-gold/30 text-center min-w-[140px]">
          <span className="text-[10px] text-starlight-gold uppercase font-mono tracking-wider">Kayıt Sayısı</span>
          <div className="font-serif text-2xl font-bold text-moonlight-ivory">{savedInsights.length}</div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1.5 rounded-full whitespace-nowrap transition-all ${
              filter === cat
                ? 'bg-starlight-gold text-obsidian font-bold shadow-[0_0_12px_rgba(216,189,138,0.3)]'
                : 'text-nebula-gray hover:text-white bg-cosmic-plum/50 border border-starlight-gold/15'
            }`}
          >
            {cat === 'all' ? `Tümü (${savedInsights.length})` : cat}
          </button>
        ))}
      </div>

      {/* Saved Items Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="cosmic-card p-6 rounded-2xl border border-starlight-gold/25 flex flex-col justify-between hover:border-starlight-gold/50 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-cosmic-plum border border-starlight-gold/25 text-starlight-gold">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-nebula-gray font-mono">{item.date}</span>
                    <button
                      onClick={() => onRemoveInsight(item.id)}
                      className="text-nebula-gray hover:text-red-400 p-1 rounded transition-colors"
                      title="Kaydı sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="font-serif text-lg text-moonlight-ivory">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-moonlight-soft/85 leading-relaxed font-light">
                  {item.content}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-starlight-gold/10 flex items-center justify-between text-[11px] text-starlight-gold/70">
                <span>SEBA DARK Arşivi</span>
                <span className="text-starlight-gold">✦</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="cosmic-card rounded-3xl p-12 text-center border border-starlight-gold/20 space-y-4">
          <div className="w-12 h-12 rounded-full border border-starlight-gold/30 flex items-center justify-center text-starlight-gold mx-auto">
            <Bookmark className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-xl text-moonlight-ivory">
            Henüz Kaydedilmiş Analiz Bulunmuyor
          </h3>
          <p className="text-xs text-nebula-gray font-light max-w-sm mx-auto">
            Doğum Haritanı incelerken, Yaşam Çizelgendeki dönüm noktalarını keşfederken veya AI Astrolog ile sohbet ederken dilediğin yorumları kaydedebilirsin.
          </p>
          <button
            onClick={() => onNavigate('natal-chart')}
            className="btn-gold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold inline-flex items-center gap-2 mt-2"
          >
            <Compass className="w-4 h-4 text-obsidian" />
            <span>Doğum Haritana Git</span>
          </button>
        </div>
      )}

    </div>
  );
}
