import React, { useState } from 'react';
import { X, Sparkles, User, Lock, Mail, ArrowRight } from 'lucide-react';

export default function LoginModal({ isOpen, onClose }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Hoş geldin! SEBA DARK hesabın doğrulandı. Kendi zamanında parla.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-md bg-obsidian-card border border-starlight-gold/30 rounded-3xl shadow-2xl p-7 sm:p-8 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full border border-starlight-gold/20 flex items-center justify-center text-nebula-gray hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="w-10 h-10 rounded-full border border-starlight-gold/40 flex items-center justify-center text-starlight-gold mx-auto mb-3">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-2xl text-moonlight-ivory">
            {isRegister ? "Kozmik Hesap Oluştur" : "SEBA DARK Girişi"}
          </h3>
          <p className="text-xs text-nebula-gray mt-1">
            {isRegister
              ? "Doğum haritanı kaydet ve kişisel evrenini keşfet."
              : "Kayıtlı doğum haritana ve analizlerine eriş."}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-moonlight-ivory/80 font-medium mb-1.5">
              E-posta Adresi
            </label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="star@sebadark.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-obsidian/80 border border-starlight-gold/25 focus:border-starlight-gold rounded-xl pl-10 pr-4 py-2.5 text-xs text-moonlight-ivory focus:outline-none"
              />
              <Mail className="w-4 h-4 text-starlight-gold/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-moonlight-ivory/80 font-medium mb-1.5">
              Şifre
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-obsidian/80 border border-starlight-gold/25 focus:border-starlight-gold rounded-xl pl-10 pr-4 py-2.5 text-xs text-moonlight-ivory focus:outline-none"
              />
              <Lock className="w-4 h-4 text-starlight-gold/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            className="btn-gold w-full py-3 rounded-xl text-xs uppercase tracking-wider font-bold mt-2 shadow-[0_0_15px_rgba(216,189,138,0.35)]"
          >
            {isRegister ? "Hesabımı Başlat" : "Giriş Yap ✦"}
          </button>
        </form>

        {/* Switch Register/Login */}
        <div className="mt-6 pt-4 border-t border-starlight-gold/15 text-center text-xs text-nebula-gray">
          {isRegister ? (
            <span>
              Zaten hesabın var mı?{" "}
              <button
                type="button"
                onClick={() => setIsRegister(false)}
                className="text-starlight-gold hover:underline font-semibold"
              >
                Giriş Yap
              </button>
            </span>
          ) : (
            <span>
              Henüz hesabın yok mu?{" "}
              <button
                type="button"
                onClick={() => setIsRegister(true)}
                className="text-starlight-gold hover:underline font-semibold"
              >
                Kayıt Ol
              </button>
            </span>
          )}
        </div>

      </div>
    </div>
  );
}
