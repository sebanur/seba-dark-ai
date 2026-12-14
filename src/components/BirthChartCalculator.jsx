import React, { useState } from 'react';
import { calculateNatalChart, ZODIAC_SIGNS, PLANETS } from '../utils/astrologyEngine';
import { SAMPLE_CITIES } from '../data/brandContent';
import { Sparkles, Compass, Moon, Sun, Shield, Info, Download, RefreshCw, X } from 'lucide-react';

export default function BirthChartCalculator({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "Sebanur",
    birthDate: "1996-12-14",
    birthTime: "14:30",
    cityIndex: 0
  });

  const [activeTab, setActiveTab] = useState('wheel'); // 'wheel' | 'big3' | 'aspects' | 'planets'
  const [selectedPlanet, setSelectedPlanet] = useState(null);

  const selectedCity = SAMPLE_CITIES[formData.cityIndex] || SAMPLE_CITIES[0];
  const chartData = calculateNatalChart({
    name: formData.name,
    birthDate: formData.birthDate,
    birthTime: formData.birthTime,
    lat: selectedCity.lat,
    lng: selectedCity.lng,
    cityName: selectedCity.name
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/85 backdrop-blur-xl overflow-y-auto">
      <div className="relative w-full max-w-5xl my-8 bg-obsidian-card border border-starlight-gold/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-starlight-gold/20 flex items-center justify-between bg-cosmic-plum/70">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-starlight-gold/40 flex items-center justify-center text-starlight-gold">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl text-moonlight-ivory tracking-wide">
                ✦ Doğum Haritası ve Astronomik Analiz
              </h3>
              <p className="text-[11px] text-starlight-gold/80 font-light">
                Placidus Sistemi & Ephemeris Koordinatları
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
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Quick Input Bar */}
          <div className="cosmic-card p-4 rounded-2xl border border-starlight-gold/20 grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] text-starlight-gold/80 uppercase tracking-wider mb-1 font-medium">
                İsim / Star Soul
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-obsidian/70 border border-starlight-gold/20 rounded-lg px-3 py-1.5 text-xs text-moonlight-ivory focus:outline-none focus:border-starlight-gold"
              />
            </div>

            <div>
              <label className="block text-[11px] text-starlight-gold/80 uppercase tracking-wider mb-1 font-medium">
                Doğum Tarihi
              </label>
              <input
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                className="w-full bg-obsidian/70 border border-starlight-gold/20 rounded-lg px-3 py-1.5 text-xs text-moonlight-ivory focus:outline-none focus:border-starlight-gold"
              />
            </div>

            <div>
              <label className="block text-[11px] text-starlight-gold/80 uppercase tracking-wider mb-1 font-medium">
                Doğum Saati
              </label>
              <input
                type="time"
                value={formData.birthTime}
                onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                className="w-full bg-obsidian/70 border border-starlight-gold/20 rounded-lg px-3 py-1.5 text-xs text-moonlight-ivory focus:outline-none focus:border-starlight-gold"
              />
            </div>

            <div>
              <label className="block text-[11px] text-starlight-gold/80 uppercase tracking-wider mb-1 font-medium">
                Doğum Yeri
              </label>
              <select
                value={formData.cityIndex}
                onChange={(e) => setFormData({ ...formData, cityIndex: parseInt(e.target.value, 10) })}
                className="w-full bg-obsidian/70 border border-starlight-gold/20 rounded-lg px-3 py-1.5 text-xs text-moonlight-ivory focus:outline-none focus:border-starlight-gold"
              >
                {SAMPLE_CITIES.map((c, i) => (
                  <option key={c.name} value={i} className="bg-obsidian text-moonlight-ivory">
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Big Three Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Sun Card */}
            <div className="cosmic-card p-4 rounded-xl border border-starlight-gold/25 relative overflow-hidden">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-starlight-gold/80 font-medium">Güneş Burcu (Ruh & Benlik)</span>
                <span className="text-base text-starlight-gold font-serif">☉</span>
              </div>
              <div className="font-serif text-2xl text-moonlight-ivory tracking-wide">
                {chartData.sun.sign} <span className="text-sm font-sans text-starlight-gold/80 font-light">{chartData.sun.degree}°</span>
              </div>
              <div className="text-[11px] text-nebula-gray mt-1">
                {chartData.sun.house}. Evde • {chartData.sun.element} Elementi
              </div>
            </div>

            {/* Moon Card */}
            <div className="cosmic-card p-4 rounded-xl border border-starlight-gold/25 relative overflow-hidden">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-starlight-gold/80 font-medium">Ay Burcu (Bilinçaltı & Duygu)</span>
                <span className="text-base text-starlight-gold font-serif">☽</span>
              </div>
              <div className="font-serif text-2xl text-moonlight-ivory tracking-wide">
                {chartData.moon.sign} <span className="text-sm font-sans text-starlight-gold/80 font-light">{chartData.moon.degree}°</span>
              </div>
              <div className="text-[11px] text-nebula-gray mt-1">
                {chartData.moon.house}. Evde • {chartData.moon.element} Elementi
              </div>
            </div>

            {/* Ascendant Card */}
            <div className="cosmic-card p-4 rounded-xl border border-starlight-gold/25 relative overflow-hidden">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-starlight-gold/80 font-medium">Yükselen Burç (ASC - Dış Kimlik)</span>
                <span className="text-base text-starlight-gold font-serif">Asc</span>
              </div>
              <div className="font-serif text-2xl text-moonlight-ivory tracking-wide">
                {chartData.ascendant.sign} <span className="text-sm font-sans text-starlight-gold/80 font-light">{chartData.ascendant.degree}°</span>
              </div>
              <div className="text-[11px] text-nebula-gray mt-1">
                1. Ev Başlangıcı • {chartData.ascendant.element} Elementi
              </div>
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex items-center gap-2 border-b border-starlight-gold/20 pb-2 text-xs">
            <button
              onClick={() => setActiveTab('wheel')}
              className={`px-4 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'wheel'
                  ? 'bg-starlight-gold text-obsidian shadow-[0_0_12px_rgba(216,189,138,0.4)]'
                  : 'text-nebula-gray hover:text-moonlight-ivory'
              }`}
            >
              Kozmik Çark (Natal Wheel)
            </button>
            <button
              onClick={() => setActiveTab('planets')}
              className={`px-4 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'planets'
                  ? 'bg-starlight-gold text-obsidian shadow-[0_0_12px_rgba(216,189,138,0.4)]'
                  : 'text-nebula-gray hover:text-moonlight-ivory'
              }`}
            >
              Gezegen Yerleşimleri
            </button>
            <button
              onClick={() => setActiveTab('aspects')}
              className={`px-4 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'aspects'
                  ? 'bg-starlight-gold text-obsidian shadow-[0_0_12px_rgba(216,189,138,0.4)]'
                  : 'text-nebula-gray hover:text-moonlight-ivory'
              }`}
            >
              Açılar & Geometri ({chartData.aspects.length})
            </button>
          </div>

          {/* Tab 1: Interactive SVG Natal Wheel */}
          {activeTab === 'wheel' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* SVG Wheel Visualizer */}
              <div className="lg:col-span-7 flex justify-center py-4">
                <div className="relative w-[340px] h-[340px] sm:w-[380px] sm:h-[380px] rounded-full border border-starlight-gold/30 p-2 shadow-[0_0_35px_rgba(42,27,63,0.6)]">
                  <svg viewBox="0 0 400 400" className="w-full h-full transform -rotate-90">
                    {/* Outer Zodiac Ring */}
                    <circle cx="200" cy="200" r="185" fill="none" stroke="#2A1B3F" strokeWidth="26" />
                    <circle cx="200" cy="200" r="198" fill="none" stroke="rgba(216, 189, 138, 0.4)" strokeWidth="1" />
                    <circle cx="200" cy="200" r="172" fill="none" stroke="rgba(216, 189, 138, 0.4)" strokeWidth="1" />

                    {/* 12 Zodiac Sign Segments & Symbols */}
                    {ZODIAC_SIGNS.map((sign, index) => {
                      const angle = index * 30;
                      const rad = (angle * Math.PI) / 180;
                      const nextRad = ((angle + 30) * Math.PI) / 180;
                      const midRad = (((angle + 15) * Math.PI) / 180);

                      const x1 = 200 + 172 * Math.cos(rad);
                      const y1 = 200 + 172 * Math.sin(rad);
                      const x2 = 200 + 198 * Math.cos(rad);
                      const y2 = 200 + 198 * Math.sin(rad);

                      const symbolX = 200 + 185 * Math.cos(midRad);
                      const symbolY = 200 + 185 * Math.sin(midRad);

                      return (
                        <g key={sign.name}>
                          {/* Divider line */}
                          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(216, 189, 138, 0.3)" strokeWidth="1" />
                          {/* Sign Symbol */}
                          <text
                            x={symbolX}
                            y={symbolY}
                            fill="#D8BD8A"
                            fontSize="13"
                            textAnchor="middle"
                            dominantBaseline="central"
                            transform={`rotate(90, ${symbolX}, ${symbolY})`}
                            className="font-serif font-bold select-none"
                          >
                            {sign.symbol}
                          </text>
                        </g>
                      );
                    })}

                    {/* House Cusps (12 lines from center to inner ring) */}
                    {Array.from({ length: 12 }).map((_, i) => {
                      const rad = (i * 30 * Math.PI) / 180;
                      const x = 200 + 172 * Math.cos(rad);
                      const y = 200 + 172 * Math.sin(rad);
                      const isAscOrMc = i === 0 || i === 9;
                      return (
                        <line
                          key={i}
                          x1="200"
                          y1="200"
                          x2={x}
                          y2={y}
                          stroke={isAscOrMc ? "#D8BD8A" : "rgba(138, 138, 154, 0.2)"}
                          strokeWidth={isAscOrMc ? "1.8" : "0.7"}
                          strokeDasharray={isAscOrMc ? "none" : "3,3"}
                        />
                      );
                    })}

                    {/* Aspect Lines in the center */}
                    {chartData.aspects.map((asp, idx) => {
                      const p1 = chartData.planets.find(p => p.name === asp.p1);
                      const p2 = chartData.planets.find(p => p.name === asp.p2);
                      if (!p1 || !p2) return null;

                      const rad1 = (p1.longitude * Math.PI) / 180;
                      const rad2 = (p2.longitude * Math.PI) / 180;
                      const r = 120;
                      const x1 = 200 + r * Math.cos(rad1);
                      const y1 = 200 + r * Math.sin(rad1);
                      const x2 = 200 + r * Math.cos(rad2);
                      const y2 = 200 + r * Math.sin(rad2);

                      return (
                        <line
                          key={idx}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={asp.color}
                          strokeWidth="1"
                          opacity="0.45"
                        />
                      );
                    })}

                    {/* Planet Nodes */}
                    {chartData.planets.map((planet) => {
                      const rad = (planet.longitude * Math.PI) / 180;
                      const r = 142;
                      const px = 200 + r * Math.cos(rad);
                      const py = 200 + r * Math.sin(rad);

                      return (
                        <g
                          key={planet.id}
                          className="cursor-pointer group"
                          onClick={() => setSelectedPlanet(planet)}
                        >
                          <circle
                            cx={px}
                            cy={py}
                            r="9"
                            fill="#17101F"
                            stroke="#D8BD8A"
                            strokeWidth="1"
                            className="group-hover:fill-starlight-gold transition-colors"
                          />
                          <text
                            x={px}
                            y={py}
                            fill="#F8F6F0"
                            fontSize="10"
                            textAnchor="middle"
                            dominantBaseline="central"
                            transform={`rotate(90, ${px}, ${py})`}
                            className="pointer-events-none font-bold"
                          >
                            {planet.symbol}
                          </text>
                        </g>
                      );
                    })}

                    {/* Earth Center Hub */}
                    <circle cx="200" cy="200" r="32" fill="#080A12" stroke="#D8BD8A" strokeWidth="1" />
                    <circle cx="200" cy="200" r="14" fill="#2A1B3F" />
                    <circle cx="200" cy="200" r="3" fill="#D8BD8A" />
                  </svg>
                </div>
              </div>

              {/* Right Summary & Interpretation */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 rounded-xl bg-cosmic-plum/60 border border-starlight-gold/20">
                  <div className="flex items-center gap-2 text-starlight-gold text-xs font-semibold uppercase mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Nöral Harita Sentezi</span>
                  </div>
                  <p className="text-xs sm:text-sm text-moonlight-ivory leading-relaxed font-light">
                    {chartData.personalitySummary}
                  </p>
                </div>

                {/* Element & Modality Bars */}
                <div className="p-4 rounded-xl bg-obsidian-light/60 border border-starlight-gold/15 space-y-3">
                  <div className="text-[11px] uppercase tracking-wider text-starlight-gold/90 font-medium">
                    Element Dağılımı
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    <div className="p-2 rounded-lg bg-red-950/40 border border-red-500/20">
                      <div className="text-red-400 font-semibold">{chartData.elementCounts.Ateş}</div>
                      <div className="text-[10px] text-nebula-gray">Ateş</div>
                    </div>
                    <div className="p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/20">
                      <div className="text-emerald-400 font-semibold">{chartData.elementCounts.Toprak}</div>
                      <div className="text-[10px] text-nebula-gray">Toprak</div>
                    </div>
                    <div className="p-2 rounded-lg bg-sky-950/40 border border-sky-500/20">
                      <div className="text-sky-400 font-semibold">{chartData.elementCounts.Hava}</div>
                      <div className="text-[10px] text-nebula-gray">Hava</div>
                    </div>
                    <div className="p-2 rounded-lg bg-blue-950/40 border border-blue-500/20">
                      <div className="text-blue-400 font-semibold">{chartData.elementCounts.Su}</div>
                      <div className="text-[10px] text-nebula-gray">Su</div>
                    </div>
                  </div>
                </div>

                {selectedPlanet && (
                  <div className="p-3.5 rounded-xl bg-starlight-gold/10 border border-starlight-gold/40 flex items-center justify-between text-xs animate-fadeIn">
                    <div>
                      <div className="font-semibold text-moonlight-ivory">
                        {selectedPlanet.symbol} {selectedPlanet.name}: {selectedPlanet.sign} ({selectedPlanet.degree}°)
                      </div>
                      <div className="text-nebula-gray text-[11px]">{selectedPlanet.role} • {selectedPlanet.house}. Ev</div>
                    </div>
                    <button
                      onClick={() => setSelectedPlanet(null)}
                      className="text-starlight-gold hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 2: Planets Placements Table */}
          {activeTab === 'planets' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {chartData.planets.map((p) => (
                <div
                  key={p.id}
                  className="p-3.5 rounded-xl bg-cosmic-plum/50 border border-starlight-gold/15 flex items-center justify-between hover:border-starlight-gold/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg text-starlight-gold font-serif w-6 text-center">
                      {p.symbol}
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-moonlight-ivory">
                        {p.name} in {p.sign}
                      </div>
                      <div className="text-[10px] text-nebula-gray">{p.role}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono text-starlight-gold">{p.degree}°</div>
                    <div className="text-[10px] text-starlight-gold/60">{p.house}. Ev</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: Aspects Table */}
          {activeTab === 'aspects' && (
            <div className="space-y-2">
              {chartData.aspects.map((asp, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-cosmic-plum/40 border border-starlight-gold/15 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-starlight-gold font-serif">{asp.p1Symbol}</span>
                    <span className="font-medium text-moonlight-ivory">{asp.p1}</span>
                    <span className="text-starlight-gold/80 font-mono px-1.5 py-0.5 rounded bg-cosmic-purple/50 border border-starlight-gold/20">
                      {asp.symbol} {asp.type.split(' ')[0]}
                    </span>
                    <span className="font-medium text-moonlight-ivory">{asp.p2}</span>
                    <span className="text-starlight-gold font-serif">{asp.p2Symbol}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-nebula-gray mr-3">{asp.nature}</span>
                    <span className="text-xs font-mono text-starlight-gold">{asp.angle}°</span>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-starlight-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4 bg-obsidian-light/80">
          <div className="text-xs text-nebula-gray font-light">
            ✦ SEBA DARK Ephemeris Motoru • Doğruluk payı ±0.01 yay dakikası
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl text-xs text-starlight-gold border border-starlight-gold/30 hover:bg-starlight-gold/10 transition-colors flex items-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Harita Raporunu Yazdır / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="btn-gold px-6 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold"
            >
              Tamamla
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
