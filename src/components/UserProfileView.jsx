import React, { useState } from 'react';
import { User, Calendar, Clock, MapPin, Shield, Check, Save, Sparkles, Key, FileText, Download } from 'lucide-react';
import { CITIES_DATABASE } from '../data/cities';

export default function UserProfileView({ userProfile, onUpdateProfile, onNavigate }) {
  const [name, setName] = useState(userProfile?.name || 'Sebanur');
  const [fullName, setFullName] = useState(userProfile?.fullName || userProfile?.name || 'Sebanur');
  const [birthDate, setBirthDate] = useState(userProfile?.birthDate || '1996-12-14');
  const [birthTime, setBirthTime] = useState(userProfile?.birthTime || '14:30');
  const [birthTimeUnknown, setBirthTimeUnknown] = useState(userProfile?.birthTimeUnknown || false);
  const [selectedCity, setSelectedCity] = useState(
    CITIES_DATABASE.find((c) => c.name === userProfile?.city) || CITIES_DATABASE[0]
  );
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [showPrivacyDetails, setShowPrivacyDetails] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    const updated = {
      ...userProfile,
      name,
      fullName: fullName.trim() || name,
      birthDate,
      birthTime,
      birthTimeUnknown,
      city: selectedCity.name,
      lat: selectedCity.lat,
      lng: selectedCity.lng,
      tz: selectedCity.tz
    };
    onUpdateProfile(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="relative pt-24 pb-20 px-4 sm:px-8 max-w-4xl mx-auto space-y-8 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="cosmic-card p-6 sm:p-8 rounded-3xl border border-starlight-gold/30 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-cosmic-purple/60 border border-starlight-gold/40 flex items-center justify-center text-starlight-gold text-2xl font-serif font-bold shadow-[0_0_20px_rgba(216,189,138,0.3)]">
            {name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl sm:text-3xl text-moonlight-ivory">
                {name}
              </h1>
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-starlight-gold text-obsidian font-bold">
                Star Soul VIP
              </span>
            </div>
            <p className="text-xs text-nebula-gray font-light mt-1">
              Doğum verilerini ve hesap tercihlerini buradan yönetebilirsin.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('natal-chart')}
          className="btn-gold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold shadow-[0_0_15px_rgba(216,189,138,0.3)]"
        >
          Doğum Haritama Git
        </button>
      </div>

      {/* Edit Birth Information Form */}
      <div className="cosmic-card rounded-3xl p-6 sm:p-8 border border-starlight-gold/25 space-y-6">
        <div className="flex items-center justify-between border-b border-starlight-gold/15 pb-4">
          <div>
            <h3 className="font-serif text-xl text-moonlight-ivory">
              Doğum Bilgilerini Güncelle
            </h3>
            <p className="text-xs text-nebula-gray font-light mt-0.5">
              Bilgiler güncellendiğinde tüm doğum haritası, yaşam çizelgesi ve transit analizlerin anında yeniden hesaplanır.
            </p>
          </div>
          {savedSuccess && (
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs flex items-center gap-1.5 font-medium animate-fadeIn">
              <Check className="w-3.5 h-3.5" />
              <span>Güncellendi</span>
            </span>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Name */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-moonlight-ivory/80 font-medium mb-1.5">
                Görünen İsim / Star Soul
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-obsidian/80 border border-starlight-gold/25 focus:border-starlight-gold rounded-xl px-4 py-2.5 text-xs text-moonlight-ivory focus:outline-none"
              />
            </div>

            {/* Full Legal Name for Numerology */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-moonlight-ivory/80 font-medium mb-1.5">
                Tam Ad & Soyad (Numeroloji İçin)
              </label>
              <input
                type="text"
                placeholder="Örn: Sebanur ..."
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-obsidian/80 border border-starlight-gold/25 focus:border-starlight-gold rounded-xl px-4 py-2.5 text-xs text-moonlight-ivory focus:outline-none"
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-moonlight-ivory/80 font-medium mb-1.5">
                Doğum Yeri
              </label>
              <select
                value={selectedCity.name}
                onChange={(e) => {
                  const c = CITIES_DATABASE.find(item => item.name === e.target.value);
                  if (c) setSelectedCity(c);
                }}
                className="w-full bg-obsidian/80 border border-starlight-gold/25 focus:border-starlight-gold rounded-xl px-4 py-2.5 text-xs text-moonlight-ivory focus:outline-none"
              >
                {CITIES_DATABASE.map((c) => (
                  <option key={c.name} value={c.name} className="bg-obsidian text-moonlight-ivory">
                    {c.name} ({c.lat.toFixed(1)}°N, {c.lng.toFixed(1)}°E)
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-moonlight-ivory/80 font-medium mb-1.5">
                Doğum Tarihi
              </label>
              <input
                type="date"
                required
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full bg-obsidian/80 border border-starlight-gold/25 focus:border-starlight-gold rounded-xl px-4 py-2.5 text-xs text-moonlight-ivory focus:outline-none"
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-moonlight-ivory/80 font-medium mb-1.5">
                Doğum Saati {birthTimeUnknown && <span className="text-starlight-gold text-[10px]">(12:00 Baz Alınır)</span>}
              </label>
              <input
                type="time"
                disabled={birthTimeUnknown}
                value={birthTimeUnknown ? '12:00' : birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className={`w-full bg-obsidian/80 border rounded-xl px-4 py-2.5 text-xs text-moonlight-ivory focus:outline-none ${
                  birthTimeUnknown ? 'opacity-40 border-starlight-gold/10' : 'border-starlight-gold/25 focus:border-starlight-gold'
                }`}
              />
            </div>

          </div>

          {/* Time Unknown Checkbox */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="timeUnkProfile"
              checked={birthTimeUnknown}
              onChange={(e) => setBirthTimeUnknown(e.target.checked)}
              className="w-4 h-4 rounded border-starlight-gold/30 bg-obsidian accent-starlight-gold cursor-pointer"
            />
            <label htmlFor="timeUnkProfile" className="text-xs text-moonlight-soft/80 cursor-pointer">
              Doğum saatimi tam olarak bilmiyorum
            </label>
          </div>

          <div className="pt-3 flex justify-end">
            <button
              type="submit"
              className="btn-gold px-7 py-3 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(216,189,138,0.35)]"
            >
              <Save className="w-4 h-4 text-obsidian" />
              <span>Bilgilerimi Kaydet</span>
            </button>
          </div>
        </form>
      </div>

      {/* Account & Privacy Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="cosmic-card p-6 rounded-2xl border border-starlight-gold/20 space-y-3">
          <div className="flex items-center gap-2 text-starlight-gold text-xs font-semibold uppercase">
            <Shield className="w-4 h-4" />
            <span>Gizlilik & Veri Güvenliği</span>
          </div>
          <p className="text-xs text-nebula-gray leading-relaxed font-light">
            Tüm doğum koordinatların cihazında şifrelenmiş olarak saklanır. Asla pazarlama veya üçüncü şahıslarla paylaşılmaz.
          </p>
          <button
            onClick={() => setShowPrivacyDetails((prev) => !prev)}
            className="text-xs text-starlight-gold hover:underline pt-1 inline-block"
          >
            {showPrivacyDetails ? 'Detayları Gizle ↑' : 'Veri Güvenliği Detayları →'}
          </button>
          {showPrivacyDetails && (
            <div className="p-3 rounded-xl bg-obsidian/70 border border-starlight-gold/15 text-[11px] text-moonlight-soft/85 leading-relaxed">
              Tüm hesaplamalar tarayıcı içinde yerel olarak çalışır. Doğum tarihi, saat, şehir ve isim bilgileri harici bir sunucuya gönderilmez; dilediğin an bu ekrandan güncelleyebilirsin.
            </div>
          )}
        </div>

        <div className="cosmic-card p-6 rounded-2xl border border-starlight-gold/20 space-y-3">
          <div className="flex items-center gap-2 text-starlight-gold text-xs font-semibold uppercase">
            <Download className="w-4 h-4" />
            <span>Kişisel Veri İndirme</span>
          </div>
          <p className="text-xs text-nebula-gray leading-relaxed font-light">
            Doğum haritanı ve tüm kayıtlı analizlerini tek bir JSON veya PDF dosyası halinde dışa aktarabilirsin.
          </p>
          <div className="flex flex-wrap gap-2 mt-1">
            <button
              onClick={() => window.print()}
              className="btn-cosmic-ghost px-4 py-2 rounded-xl text-xs uppercase font-medium"
            >
              PDF Yazdır
            </button>
            <button
              onClick={() => {
                const payload = JSON.stringify({ profile: userProfile, exportedAt: new Date().toISOString() }, null, 2);
                const blob = new Blob([payload], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `seba-dark-profile-${(userProfile?.name || 'user').toLowerCase()}.json`;
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="btn-cosmic-ghost px-4 py-2 rounded-xl text-xs uppercase font-medium"
            >
              JSON İndir
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
