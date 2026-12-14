import React, { useState, useRef, useEffect } from 'react';
import { Compass, Calendar, Clock, MapPin, Sparkles, Search, Check, AlertCircle } from 'lucide-react';
import { CITIES_DATABASE } from '../data/cities';

export default function BirthForm({ onSubmit, isCalculating, initialProfile = null }) {
  const [name, setName] = useState(initialProfile?.fullName || initialProfile?.name || '');
  const [birthDate, setBirthDate] = useState(initialProfile?.birthDate || '1996-12-14');
  const [birthTime, setBirthTime] = useState(initialProfile?.birthTime || '14:30');
  const [timeUnknown, setTimeUnknown] = useState(initialProfile?.birthTimeUnknown || false);

  // Searchable City State
  const [citySearch, setCitySearch] = useState(initialProfile?.city || 'İstanbul, Türkiye');
  const [selectedCity, setSelectedCity] = useState(
    CITIES_DATABASE.find((c) => c.name === initialProfile?.city) || CITIES_DATABASE[0]
  );
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const cityDropdownRef = useRef(null);

  // Filter cities based on search
  const filteredCities = CITIES_DATABASE.filter((c) =>
    c.name.toLowerCase().includes(citySearch.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(e.target)) {
        setCityDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectCity = (c) => {
    setSelectedCity(c);
    setCitySearch(c.name);
    setCityDropdownOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!birthDate) return;

    onSubmit({
      name: name.trim() || 'Star Soul',
      birthDate,
      birthTime,
      birthTimeUnknown: timeUnknown,
      city: selectedCity ? selectedCity.name : citySearch,
      lat: selectedCity ? selectedCity.lat : 41.0082,
      lng: selectedCity ? selectedCity.lng : 28.9784,
      tz: selectedCity ? selectedCity.tz : 3
    });
  };

  return (
    <section id="birth-form-section" className="relative py-16 px-6 sm:px-8">
      <div className="max-w-2xl mx-auto">
        
        {/* Form Card */}
        <div className="cosmic-card rounded-3xl p-7 sm:p-10 border border-starlight-gold/30 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Golden Glow Header Accent */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-starlight-gold to-transparent" />

          {/* Form Title & Instruction */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-starlight-gold text-xs tracking-[0.25em] uppercase font-semibold mb-2">
              <Compass className="w-4 h-4" />
              <span>DOĞUM BİLGİLERİ FORMU</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-moonlight-ivory">
              Kişisel Doğum Haritanı Oluştur
            </h2>
            <p className="text-xs sm:text-sm text-nebula-gray mt-1.5 font-light">
              Gökyüzünün doğduğun saniyedeki tam ephemeris koordinatlarını hesaplayalım.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* 1. Name Input (Optional) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-wider text-moonlight-ivory/90 font-medium">
                  Adın & Soyadın
                </label>
                <span className="text-[11px] text-nebula-gray italic">
                  İsteğe Bağlı
                </span>
              </div>
              <input
                type="text"
                placeholder="Örn: Sebanur"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-obsidian/80 border border-starlight-gold/25 focus:border-starlight-gold rounded-xl px-4 py-3 text-sm text-moonlight-ivory focus:outline-none transition-colors"
              />
            </div>

            {/* 2. Date of Birth & 3. Time of Birth */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Date of Birth */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-moonlight-ivory/90 font-medium mb-2">
                  Doğum Tarihi <span className="text-starlight-gold">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full bg-obsidian/80 border border-starlight-gold/25 focus:border-starlight-gold rounded-xl px-4 py-3 text-sm text-moonlight-ivory focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Time of Birth */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs uppercase tracking-wider text-moonlight-ivory/90 font-medium">
                    Doğum Saati
                  </label>
                  {timeUnknown && (
                    <span className="text-[10px] text-starlight-gold">12:00 Baz Alınır</span>
                  )}
                </div>
                <div className="relative">
                  <input
                    type="time"
                    disabled={timeUnknown}
                    value={timeUnknown ? '12:00' : birthTime}
                    onChange={(e) => setBirthTime(e.target.value)}
                    className={`w-full bg-obsidian/80 border rounded-xl px-4 py-3 text-sm text-moonlight-ivory focus:outline-none transition-colors ${
                      timeUnknown
                        ? 'opacity-40 border-starlight-gold/10 cursor-not-allowed'
                        : 'border-starlight-gold/25 focus:border-starlight-gold'
                    }`}
                  />
                </div>
              </div>

            </div>

            {/* Birth Time Unknown Toggle */}
            <div className="flex items-center gap-2.5 pt-1">
              <input
                type="checkbox"
                id="timeUnknown"
                checked={timeUnknown}
                onChange={(e) => setTimeUnknown(e.target.checked)}
                className="w-4 h-4 rounded border-starlight-gold/30 bg-obsidian accent-starlight-gold cursor-pointer"
              />
              <label
                htmlFor="timeUnknown"
                className="text-xs text-moonlight-soft/80 cursor-pointer select-none"
              >
                Doğum saatimi tam olarak bilmiyorum
              </label>
            </div>

            {/* 4. Birthplace with Searchable City Selection */}
            <div className="relative" ref={cityDropdownRef}>
              <label className="block text-xs uppercase tracking-wider text-moonlight-ivory/90 font-medium mb-2">
                Doğum Yeri (Şehir & Ülke) <span className="text-starlight-gold">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Şehir ara: İstanbul, Londra, İzmir, Berlin..."
                  value={citySearch}
                  onFocus={() => setCityDropdownOpen(true)}
                  onChange={(e) => {
                    setCitySearch(e.target.value);
                    setCityDropdownOpen(true);
                  }}
                  className="w-full bg-obsidian/80 border border-starlight-gold/25 focus:border-starlight-gold rounded-xl pl-10 pr-4 py-3 text-sm text-moonlight-ivory focus:outline-none transition-colors"
                />
                <MapPin className="w-4 h-4 text-starlight-gold/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>

              {/* Autocomplete Dropdown */}
              {cityDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-obsidian-card border border-starlight-gold/30 rounded-xl shadow-2xl max-h-56 overflow-y-auto z-30">
                  {filteredCities.length > 0 ? (
                    filteredCities.map((c) => (
                      <button
                        type="button"
                        key={c.name}
                        onClick={() => handleSelectCity(c)}
                        className="w-full text-left px-4 py-2.5 text-xs text-moonlight-ivory/90 hover:text-starlight-gold hover:bg-cosmic-purple/50 border-b border-white/5 flex items-center justify-between transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-starlight-gold/60" />
                          <span>{c.name}</span>
                        </div>
                        <span className="text-[10px] text-nebula-gray font-mono">
                          {c.lat.toFixed(1)}°N, {c.lng.toFixed(1)}°E
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="p-3 text-xs text-nebula-gray text-center">
                      "{citySearch}" için özel koordinat kullanılacak.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Submit CTA Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isCalculating}
                className="btn-gold w-full py-4 rounded-xl text-xs sm:text-sm tracking-[0.2em] uppercase font-bold flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(216,189,138,0.4)] disabled:opacity-50"
              >
                {isCalculating ? (
                  <>
                    <span className="w-4 h-4 border-2 border-obsidian border-t-transparent rounded-full animate-spin" />
                    <span>Astronomik Efemeris Hesaplanıyor...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Haritamı Oluştur ✦</span>
                  </>
                )}
              </button>
            </div>

            <div className="text-center text-[11px] text-nebula-gray font-light">
              Doğum verilerin asla üçüncü şahıslarla paylaşılmaz ve gizlilik ilkelerimizle korunur.
            </div>

          </form>

        </div>

      </div>
    </section>
  );
}
