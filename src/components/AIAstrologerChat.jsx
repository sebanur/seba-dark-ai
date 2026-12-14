import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, Mic, MicOff, Volume2, User, X } from 'lucide-react';

export default function AIAstrologerChat({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Bugün nasıl hissediyorsun Seba? ✨ Doğum haritanın gökyüzü transitleriyle nasıl konuştuğunu merak ettiğin her alanı sorabilirsin.',
      time: '14:32'
    },
    {
      id: 'user-1',
      sender: 'user',
      text: 'Kendimi biraz kararsız hissediyorum. Ne önerirsin?',
      time: '14:33'
    },
    {
      id: 'ai-1',
      sender: 'ai',
      text: 'Bu dönem, iç sesini dinlemek ve acele kararlar vermemek için harika bir zaman. Yıldızlar, sana önce dengeyi, sonra yönü getirecek.',
      time: '14:33'
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const samplePrompts = [
    "Kariyerimdeki belirsizlik için ne önerirsin?",
    "Bu yılki Satürn döngüm beni nasıl etkileyecek?",
    "Aşk hayatımda şu an hangi gezegenler aktif?",
    "Büyük Üçlüm (Güneş-Ay-Yükselen) ne söylüyor?"
  ];

  const handleSend = (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // AI Cosmic Logic synthesis
    setTimeout(() => {
      let aiResponseText = "";
      const lower = query.toLowerCase();

      if (lower.includes("kariyer") || lower.includes("iş") || lower.includes("para")) {
        aiResponseText = "Tepe Noktan (MC) ve 10. evindeki transitler, dış onay beklemek yerine kendi uzmanlığını sahaya koyman gerektiğini fısıldıyor. %92 potansiyel skora sahipsin; sabırlı adımların kalıcı imparatorluklar kurar.";
      } else if (lower.includes("satürn") || lower.includes("döngü") || lower.includes("zaman")) {
        aiResponseText = "Satürn Dönüşün sana 'Kendi zamanında parla' çağrısı yapıyor. Karşılaştığın sınavlar birer ceza değil, içindeki bilge mimarı ortaya çıkaran kutsal sorumluluk basamaklarıdır.";
      } else if (lower.includes("aşk") || lower.includes("ilişki") || lower.includes("sinastri")) {
        aiResponseText = "Venüs ve Ay açılarının getirdiği enerji, yüzeysel çekimlerden ziyade ruhsal derinlik ve sadakat aradığını gösteriyor. Kendi içindeki dişil-eril dengeyi kurduğunda, karşındaki ayna da kusursuzlaşacak.";
      } else {
        aiResponseText = "Karanlıkta yeterince uzun süre kalırsan, görmeye başlarsın. Gökyüzü sana acele etmemeni, sezgilerinin rehberliğine güvenmeni hatırlatıyor. İçindeki evren doğru zamanı zaten biliyor.";
      }

      const aiMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1100);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/85 backdrop-blur-xl">
      <div className="relative w-full max-w-2xl bg-obsidian-card border border-starlight-gold/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[650px] max-h-[92vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-starlight-gold/20 flex items-center justify-between bg-cosmic-plum/70">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-full bg-cosmic-purple/60 border border-starlight-gold/40 flex items-center justify-center text-starlight-gold shadow-[0_0_15px_rgba(216,189,138,0.3)]">
              <Sparkles className="w-4 h-4" />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-obsidian" />
            </div>
            <div>
              <h3 className="font-serif text-lg text-moonlight-ivory tracking-wide flex items-center gap-2">
                <span>✦ SEBA DARK AI Astrolog</span>
              </h3>
              <p className="text-[11px] text-starlight-gold/80 font-light">
                Doğum Haritana Bağlı Nöral Astroloji Asistanı
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setVoiceActive(!voiceActive)}
              className={`p-2 rounded-full border transition-colors ${
                voiceActive
                  ? 'border-starlight-gold bg-starlight-gold/20 text-starlight-gold'
                  : 'border-starlight-gold/20 text-nebula-gray hover:text-starlight-gold'
              }`}
              title="Kozmik Ses Modu"
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-starlight-gold/20 flex items-center justify-center text-nebula-gray hover:text-moonlight-ivory hover:border-starlight-gold transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Audio Waveform Simulator when active */}
        {voiceActive && (
          <div className="px-6 py-2.5 bg-cosmic-purple/30 border-b border-starlight-gold/15 flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-starlight-gold uppercase tracking-wider font-semibold">
                Kozmik Frekans Aktif:
              </span>
              <div className="flex items-center gap-1 h-3">
                <span className="w-1 bg-starlight-gold rounded-full animate-bounce h-2" />
                <span className="w-1 bg-starlight-gold rounded-full animate-bounce h-3 delay-75" />
                <span className="w-1 bg-starlight-gold rounded-full animate-bounce h-1.5 delay-150" />
                <span className="w-1 bg-starlight-gold rounded-full animate-bounce h-2.5 delay-100" />
              </div>
            </div>
            <span className="text-[10px] text-nebula-gray font-mono">432 Hz Ruhsal Titreşim</span>
          </div>
        )}

        {/* Messages List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-cosmic-purple/50 border border-starlight-gold/30 flex items-center justify-center text-starlight-gold flex-shrink-0 mt-1 shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-cosmic-purple/70 border border-starlight-gold/30 text-moonlight-ivory rounded-tr-none'
                    : 'bg-obsidian-light/90 border border-starlight-gold/20 text-moonlight-soft rounded-tl-none shadow-xl'
                }`}
              >
                <p>{msg.text}</p>
                <div
                  className={`text-[9px] mt-1.5 text-right ${
                    msg.sender === 'user' ? 'text-starlight-gold/70' : 'text-nebula-gray'
                  }`}
                >
                  {msg.time}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-starlight-gold/20 border border-starlight-gold/40 flex items-center justify-center text-starlight-gold flex-shrink-0 mt-1">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-starlight-gold text-xs italic pl-11">
              <span className="w-1.5 h-1.5 rounded-full bg-starlight-gold animate-ping" />
              <span>Yıldızlar hesaplanıyor ve rehberlik sentezleniyor...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Question Chips */}
        <div className="px-6 py-2 border-t border-starlight-gold/10 flex items-center gap-2 overflow-x-auto text-[11px] no-scrollbar">
          {samplePrompts.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-3 py-1 rounded-full whitespace-nowrap bg-cosmic-plum/70 border border-starlight-gold/20 text-starlight-gold/90 hover:text-white hover:border-starlight-gold transition-colors flex-shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-starlight-gold/20 bg-obsidian-light/90 flex items-center gap-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Sorunu yaz..."
            className="flex-1 bg-obsidian/80 border border-starlight-gold/25 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-moonlight-ivory focus:outline-none focus:border-starlight-gold"
          />
          <button
            onClick={() => handleSend()}
            className="btn-gold p-2.5 rounded-xl text-obsidian shadow-[0_0_12px_rgba(216,189,138,0.4)] flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
