import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  Bookmark,
  Check,
  RefreshCw,
  User,
  Calendar,
  Compass,
  Clock,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Orbit,
  Heart,
  Eye,
  Briefcase,
  MapPin
} from 'lucide-react';
import { loadChatHistory, saveChatHistory } from '../utils/storage';
import { buildFullAstrologicalContext } from '../utils/astrologicalTimingEngine';
import { generateAstrologerConsultation } from '../utils/aiAstrologerEngine';

export default function AIAstrologerPageView({ userProfile, userChart, onSaveInsight }) {
  const astroCtx = useMemo(() => buildFullAstrologicalContext(userChart), [userChart]);

  const buildWelcomeMessage = () => {
    const nowTime = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const sun = userChart?.bigThree?.sun;
    const moon = userChart?.bigThree?.moon;
    const asc = userChart?.bigThree?.ascendant;
    const dsc = userChart?.angles?.descendant;
    const mc = userChart?.angles?.midheaven;

    const chartSummary = userChart?.bigThree
      ? `Güneş'in ${sun.sign} (${sun.formattedDegree}), Ay'ın ${moon.sign} (${moon.formattedDegree})${
          asc.isUnknown
            ? ' (doğum saatin bilinmediği için ev temelli zamanlamalar yaklaşık ele alınacaktır)'
            : `, Yükselen'in ${asc.sign}, Alçalan'ın (7. Ev) ${dsc?.sign} ve MC'n ${mc?.sign}`
        }`
      : 'Doğum haritan';

    return {
      id: 'welcome-astro-v3',
      sender: 'ai',
      topic: 'welcome',
      text: `Merhaba ${userProfile?.name || 'Star Soul'} ✦ Ben SEBA DARK AI Astroloğun. Kayıtlı doğum haritan (${chartSummary}), 5 yıllık gerçek efemeris transitlerin, İkincil İlerletimlerin ve Güneş Dönüşü haritaların danışmanlık hafızamda aktif. Evlilik ve nişan aşamaları, gelecekteki eşinin görünüşü/kişiliği/mesleği, tanışma zamanı ve ortamı, iş bulma, kariyer veya aile temaları hakkında sorunu sorabilirsin.`,
      time: nowTime
    };
  };

  const [messages, setMessages] = useState(() => {
    const stored = loadChatHistory();
    if (stored && Array.isArray(stored) && stored.length > 0) {
      if (stored[0]?.id === 'welcome' && stored.length === 1) {
        return [buildWelcomeMessage()];
      }
      return stored;
    }
    return [buildWelcomeMessage()];
  });

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [savedId, setSavedId] = useState(null);
  const [showChartPanel, setShowChartPanel] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    saveChatHistory(messages);
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (messages.length === 1 && messages[0]?.sender === 'ai') {
      setMessages([buildWelcomeMessage()]);
    }
  }, [userProfile?.name, userProfile?.birthDate, userChart?.meta?.julianDay]);

  const broadSuggestedQuestions = [
    "Tüm doğum haritamı yorumla.",
    "Kişiliğim hakkında ne söylüyor?",
    "Aşk hayatım hakkında haritam ne diyor?",
    "Ne zaman evlenebilirim?",
    "Gelecekteki eşimi tarif et.",
    "Yakın zamanda ne zaman iş bulabilirim?",
    "Hangi kariyer alanları bana uygun?",
    "Para ve finans hakkında haritam ne diyor?",
    "Aile ve köklerim hakkında haritam ne diyor?",
    "En güçlü yaşam dönemlerim neler?"
  ];

  const specializedAndFollowUpQuestions = [
    "Gelecekteki eşimle ne zaman tanışabilirim?",
    "Eğitim hayatım ve öğrenme stilim nasıl?",
    "Sosyal çevrem ve arkadaşlıklarım hakkında ne diyor?",
    "Yaşam amacım ve ruhsal yönelimim ne?",
    "Neden hep aynı ilişki kalıplarını yaşıyorum?",
    "Kullanmadığım yeteneklerim neler?",
    "Başka bir şehre ne zaman taşınabilirim?",
    "Bu dönemde neye odaklanmalıyım?",
    "Bunu biraz daha açar mısın?"
  ];

  const lastAiTopic = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i]?.sender === 'ai' && messages[i]?.topic && messages[i].topic !== 'welcome') {
        return messages[i].topic;
      }
    }
    return null;
  }, [messages]);

  const handleResetChat = () => {
    const fresh = [buildWelcomeMessage()];
    setMessages(fresh);
    saveChatHistory(fresh);
  };

  const handleSend = (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const consultation = generateAstrologerConsultation({
        query,
        chart: userChart,
        astroCtx,
        conversationContext: { lastTopic: lastAiTopic }
      });

      const aiMsg = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topic: consultation.topic,
        responseFormat: consultation.responseFormat || 'standard_5part',
        structured: consultation.structured,
        text: consultation.structured?.directAnswer || consultation.plainText || '',
        time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 500);
  };

  const handleSaveInsight = (msg) => {
    const s = msg.structured;
    const summaryContent = s
      ? `${s.directAnswer} ${
          s.timeWindows?.length
            ? `Öne Çıkan Dönemler: ${s.timeWindows
                .slice(0, 4)
                .map((w) => `${w.milestone ? `${w.milestone}: ` : ''}${w.period} (${w.mainInfluence})`)
                .join('; ')}.`
            : ''
        }`
      : msg.text;

    onSaveInsight({
      id: `ai-astro-${Date.now()}`,
      title: `AI Astroloji Danışmanlığı (${userChart?.bigThree?.sun?.sign || 'Harita'})`,
      category: 'AI Danışmanlığı',
      content: summaryContent,
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
    });
    setSavedId(msg.id);
    setTimeout(() => setSavedId(null), 2500);
  };

  const activePillList =
    messages.length > 2
      ? [...specializedAndFollowUpQuestions, ...broadSuggestedQuestions]
      : [...broadSuggestedQuestions, ...specializedAndFollowUpQuestions.slice(0, 4)];

  return (
    <div className="pt-28 pb-12 px-4 sm:px-8 max-w-5xl mx-auto flex flex-col min-h-[680px] h-[calc(100dvh-5.5rem)]">
      
      {/* Top Info Bar (Exclusively Astrology) */}
      <div className="p-4 rounded-2xl bg-obsidian-card border border-starlight-gold/25 mb-3 shadow-xl space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cosmic-purple/40 border border-starlight-gold/40 flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5 text-starlight-gold" />
            </div>
            <div>
              <h1 className="font-serif text-lg text-moonlight-ivory flex items-center gap-2">
                <span>SEBA DARK AI Astroloğu</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono">
                  5 Yıllık Efemeris
                </span>
              </h1>
              <p className="text-xs text-nebula-gray font-light">
                Evlilik, Gelecek Eş Analizi, İş &amp; Kariyer Zamanlaması, İlerletimler &amp; Güneş Dönüşü
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 text-xs font-mono text-starlight-gold/90 bg-obsidian/60 px-3 py-1.5 rounded-xl border border-starlight-gold/15">
              <span>☉ {userChart?.bigThree?.sun?.sign || '—'}</span>
              <span>•</span>
              <span>☽ {userChart?.bigThree?.moon?.sign || '—'}</span>
              <span>•</span>
              <span>
                DSC {userChart?.bigThree?.ascendant?.isUnknown ? 'Belirsiz' : userChart?.angles?.descendant?.sign || '—'}
              </span>
            </div>

            <button
              onClick={() => setShowChartPanel((p) => !p)}
              className="px-3 py-1.5 rounded-xl bg-cosmic-plum/70 border border-starlight-gold/25 hover:border-starlight-gold text-[11px] text-starlight-gold flex items-center gap-1.5 transition-colors"
            >
              <Orbit className="w-3.5 h-3.5" />
              <span>Harita Özeti</span>
              {showChartPanel ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>

            <button
              onClick={handleResetChat}
              title="Yeni Danışmanlık Oturumu"
              className="p-2 rounded-xl bg-obsidian/60 border border-starlight-gold/20 hover:border-starlight-gold text-nebula-gray hover:text-starlight-gold transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Collapsible Live Astrological Context Strip */}
        {showChartPanel && userChart && astroCtx && (
          <div className="pt-3 border-t border-starlight-gold/15 grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] animate-fadeIn">
            <div className="p-3 rounded-xl bg-obsidian/70 border border-starlight-gold/15 space-y-1">
              <div className="text-starlight-gold font-mono uppercase text-[10px]">Natal 7. Ev &amp; Venüs</div>
              <div className="text-moonlight-ivory">
                {userChart.meta.birthDate} • {userChart.meta.birthTime}
              </div>
              <div className="text-nebula-gray">
                {astroCtx.birthTimeUnknown
                  ? 'Doğum saati belirsiz (Evler yaklaşık)'
                  : `DSC ${userChart.angles.descendant.sign} (${astroCtx.houseRulers[7]?.rulerName})`}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-obsidian/70 border border-starlight-gold/15 space-y-1">
              <div className="text-starlight-gold font-mono uppercase text-[10px]">İkincil İlerletim</div>
              <div className="text-moonlight-ivory">
                İlerletilmiş Ay: {astroCtx.progressions?.progressedMoon?.sign || '—'}
                {astroCtx.progressions?.progressedMoon?.natalHouse ? ` (${astroCtx.progressions.progressedMoon.natalHouse}. Ev)` : ''}
              </div>
              <div className="text-nebula-gray">
                İlerletilmiş Venüs: {astroCtx.progressions?.progressedVenus?.sign || '—'} • Güneş: {astroCtx.progressions?.progressedSun?.sign || '—'}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-obsidian/70 border border-starlight-gold/15 space-y-1">
              <div className="text-starlight-gold font-mono uppercase text-[10px]">
                Güneş Dönüşü ({astroCtx.activeSolarReturn?.year})
              </div>
              <div className="text-moonlight-ivory">
                {astroCtx.activeSolarReturn?.exactDateFormatted} • SR Asc:{' '}
                {astroCtx.activeSolarReturn?.ascendant?.isUnknown ? 'Saat Gerekli' : astroCtx.activeSolarReturn?.ascendant?.sign}
              </div>
              <div className="text-nebula-gray">
                SR Venüs: {astroCtx.activeSolarReturn?.venus?.sign} • SR Jüpiter: {astroCtx.activeSolarReturn?.jupiter?.sign}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chat Messages Container */}
      <div className="flex-1 overflow-y-auto space-y-5 p-4 sm:p-5 rounded-2xl bg-obsidian-card/70 border border-starlight-gold/15 shadow-inner mb-3">
        {messages.map((msg) => {
          const isAI = msg.sender === 'ai';
          const s = msg.structured;
          const isMarriage9 = msg.responseFormat === 'marriage_9part' && s;
          const isConsultant7 = msg.responseFormat === 'consultant_7part' && s;

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isAI ? 'justify-start' : 'justify-end'}`}
            >
              {isAI && (
                <div className="w-8 h-8 rounded-full bg-cosmic-purple/60 border border-starlight-gold/40 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4 text-starlight-gold" />
                </div>
              )}

              <div
                className={`${
                  isAI && s ? 'max-w-3xl w-full' : 'max-w-xl'
                } rounded-2xl p-4 sm:p-5 text-xs sm:text-sm leading-relaxed space-y-4 ${
                  isAI
                    ? 'bg-obsidian-light/95 border border-starlight-gold/25 text-moonlight-ivory shadow-lg'
                    : 'bg-starlight-gold/20 border border-starlight-gold/40 text-starlight-light shadow-md'
                }`}
              >
                {!s ? (
                  <p className="font-light whitespace-pre-wrap">{msg.text}</p>
                ) : isMarriage9 ? (
                  <div className="space-y-5">
                    {/* 1. Direct Answer */}
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold">
                        1. Doğrudan Yanıt
                      </div>
                      <p className="text-xs sm:text-sm text-moonlight-ivory font-light leading-relaxed">
                        {s.directAnswer}
                      </p>
                    </div>

                    {/* 2. Main Natal Chart Indicators */}
                    <div className="p-3.5 rounded-xl bg-obsidian/75 border border-starlight-gold/15 space-y-1.5">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5" />
                        <span>2. Ana Natal Harita Göstergeleri</span>
                      </div>
                      <ul className="space-y-1 text-[11px] text-moonlight-soft/85 font-light">
                        {s.mainNatalIndicators.map((ind, idx) => (
                          <li key={idx}>• {ind}</li>
                        ))}
                      </ul>
                    </div>

                    {/* 3. Potential Timing Windows (5 Milestones Timeline Cards) */}
                    {s.timeWindows && s.timeWindows.length > 0 && (
                      <div className="space-y-2.5">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>3. Olası İlişki &amp; Evlilik Aşamaları ({s.timeWindows.length})</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {s.timeWindows.map((win, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl bg-cosmic-plum/60 border border-starlight-gold/25 space-y-2"
                            >
                              <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                                <span className="px-2 py-0.5 rounded-full bg-starlight-gold text-obsidian font-bold">
                                  {win.horizonLabel}
                                </span>
                                {win.strength && (
                                  <span className="px-2 py-0.5 rounded-full bg-starlight-gold/15 border border-starlight-gold/30 text-starlight-gold">
                                    {win.strength}
                                  </span>
                                )}
                              </div>

                              <div className="text-[11px] font-semibold text-starlight-gold">
                                {win.milestone || win.lifeArea}
                              </div>

                              <div className="font-serif text-sm sm:text-base text-moonlight-ivory">
                                {win.period}
                              </div>

                              <div className="text-[11px] font-medium text-starlight-light">
                                {win.mainInfluence}
                              </div>

                              <div className="text-[10px] font-mono text-nebula-gray flex items-center gap-1">
                                <Clock className="w-3 h-3 text-starlight-gold" />
                                <span>Zirve: {win.exactDate} • {win.activatedNatal}</span>
                              </div>

                              <p className="text-[11px] text-moonlight-soft/90 leading-relaxed font-light pt-1 border-t border-starlight-gold/10">
                                {win.interpretation}
                              </p>

                              {win.uncertainty && (
                                <div className="text-[10px] text-amber-200/75 italic">
                                  Belirsizlik: {win.uncertainty}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 4. Detailed Transits + 5-Horizon Love Forecast */}
                    <div className="p-3.5 rounded-xl bg-obsidian/75 border border-starlight-gold/15 space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold">
                        4. İlgili Transitler, İlerletimler &amp; 3 Ay – 5 Yıl Aşk Öngörüsü
                      </div>
                      <ul className="space-y-1 text-[11px] text-moonlight-soft/90 font-light">
                        {s.detailedTransits.map((t, idx) => (
                          <li key={idx}>• {t}</li>
                        ))}
                      </ul>
                    </div>

                    {/* 5. Future Spouse Personality Analysis */}
                    <div className="p-3.5 rounded-xl bg-cosmic-plum/45 border border-starlight-gold/20 space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5" />
                        <span>5. Gelecekteki Eşin Kişilik Analizi</span>
                      </div>
                      <div className="space-y-1.5 text-[11px] text-moonlight-soft/90 font-light">
                        <p><strong className="text-starlight-light font-medium">Çekirdek Kişilik:</strong> {s.spousePersonality.core}</p>
                        <p><strong className="text-starlight-light font-medium">Duygusal &amp; İletişim:</strong> {s.spousePersonality.emotional} {s.spousePersonality.communication}</p>
                        <p><strong className="text-starlight-light font-medium">Romantizm &amp; Sadakat:</strong> {s.spousePersonality.romanceAndLoyalty}</p>
                        <p><strong className="text-starlight-light font-medium">Güçlü &amp; Hassas Yönler:</strong> {s.spousePersonality.strengthsAndWeaknesses}</p>
                        <p><strong className="text-starlight-light font-medium">Hedefler &amp; Aile:</strong> {s.spousePersonality.lifeGoalsAndFamily}</p>
                      </div>
                    </div>

                    {/* 6. Future Spouse Physical Appearance Analysis */}
                    <div className="p-3.5 rounded-xl bg-obsidian/75 border border-starlight-gold/20 space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5" />
                        <span>6. Gelecekteki Eşin Fiziksel Görünüm Eğilimleri (Sembolik)</span>
                      </div>
                      <div className="text-[10px] text-nebula-gray italic">{s.spouseAppearance.basisNote}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                        {s.spouseAppearance.items.map((item, idx) => (
                          <div key={idx} className="p-2.5 rounded-lg bg-cosmic-plum/35 border border-starlight-gold/10">
                            <span className="text-starlight-gold font-medium block">{item.label}</span>
                            <span className="text-moonlight-soft/90 font-light">{item.text}</span>
                          </div>
                        ))}
                      </div>
                      {s.spouseAppearance.modifiers?.length > 0 && (
                        <ul className="space-y-1 text-[10px] text-starlight-gold/85 pt-1">
                          {s.spouseAppearance.modifiers.map((m, idx) => (
                            <li key={idx}>✦ {m}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* 7. Future Spouse Profession, Career, Age & Family Background */}
                    <div className="p-3.5 rounded-xl bg-obsidian/75 border border-starlight-gold/15 space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>7. Mesleki Eğilimler, Yaş Dinamiği &amp; Aile Geçmişi</span>
                      </div>
                      <p className="text-[11px] text-moonlight-soft/90 font-light">{s.spouseCareerAndLifestyle.careerNote}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {s.spouseCareerAndLifestyle.careerFields.map((f, idx) => (
                          <span key={idx} className="px-2.5 py-0.5 rounded-full bg-cosmic-plum text-starlight-gold border border-starlight-gold/25 text-[10px]">
                            {f}
                          </span>
                        ))}
                      </div>
                      <p className="text-[11px] text-moonlight-soft/90 font-light"><strong className="text-starlight-light font-medium">Yaş Dinamiği:</strong> {s.spouseCareerAndLifestyle.ageDynamic}</p>
                      <p className="text-[11px] text-moonlight-soft/90 font-light"><strong className="text-starlight-light font-medium">Aile Kökeni (7. Evden 4. Ev):</strong> {s.spouseCareerAndLifestyle.familyBackground}</p>
                    </div>

                    {/* 8. How We Meet & Married-Life Compatibility */}
                    <div className="p-3.5 rounded-xl bg-cosmic-plum/45 border border-starlight-gold/20 space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>8. Tanışma Ortamları &amp; Evlilik Yaşamı Dinamikleri</span>
                      </div>
                      <div className="space-y-1 text-[11px] text-moonlight-soft/90 font-light">
                        {s.relationshipAndMarriedLife.meetingEnvironments.map((me, idx) => (
                          <div key={idx}>
                            • <strong className="text-starlight-light font-medium">{me.env}:</strong> {me.reason}
                          </div>
                        ))}
                      </div>
                      <div className="pt-2 border-t border-starlight-gold/10 space-y-1 text-[11px] text-moonlight-soft/90 font-light">
                        <p>{s.relationshipAndMarriedLife.compatibility.complement}</p>
                        <p>{s.relationshipAndMarriedLife.compatibility.emotionalAndComm}</p>
                        <p>{s.relationshipAndMarriedLife.compatibility.attractionAndCommitment}</p>
                        <p className="text-emerald-300/90">✦ {s.relationshipAndMarriedLife.compatibility.supportiveSummary}</p>
                        <p className="text-amber-200/90">✦ {s.relationshipAndMarriedLife.compatibility.challengeSummary}</p>
                      </div>
                    </div>

                    {/* 9. Uncertainties & Limitations */}
                    <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-400/20 space-y-1">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        <span>9. Belirsizlikler ve Sınırlar</span>
                      </div>
                      <ul className="space-y-1 text-[11px] text-nebula-gray font-light">
                        {s.importantConsiderations.map((note, idx) => (
                          <li key={idx}>• {note}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : isConsultant7 ? (
                  /* Adaptive 7-Part Consultant Format (Personality, Education, Social, Purpose, Relocation, Stability, Complete Chart) */
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold">
                        1. Doğrudan Yanıt
                      </div>
                      <p className="text-xs sm:text-sm text-moonlight-ivory font-light leading-relaxed">
                        {s.directAnswer}
                      </p>
                    </div>

                    {s.relevantPlacements && s.relevantPlacements.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-obsidian/75 border border-starlight-gold/15 space-y-1.5">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold flex items-center gap-1.5">
                          <Compass className="w-3.5 h-3.5" />
                          <span>2. İlgili Natal Harita Yerleşimleri</span>
                        </div>
                        <ul className="space-y-1 text-[11px] text-moonlight-soft/85 font-light">
                          {s.relevantPlacements.map((pl, idx) => (
                            <li key={idx}>• {pl}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {s.detailedInterpretation && s.detailedInterpretation.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold">
                          3. Detaylı Yorum
                        </div>
                        {s.detailedInterpretation.map((para, idx) => (
                          <p key={idx} className="text-xs text-moonlight-soft/90 leading-relaxed font-light">
                            {para}
                          </p>
                        ))}
                      </div>
                    )}

                    {s.interactions && s.interactions.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-cosmic-plum/45 border border-starlight-gold/20 space-y-1.5">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold">
                          4. Gezegenler, Evler ve Açılar Arası Etkileşimler
                        </div>
                        <ul className="space-y-1 text-[11px] text-moonlight-soft/90 font-light">
                          {s.interactions.map((inter, idx) => (
                            <li key={idx}>✦ {inter}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {s.timingWindows && s.timingWindows.length > 0 && (
                      <div className="space-y-2.5">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>5. Güncel ve Gelecek Zamanlama ({s.timingWindows.length})</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {s.timingWindows.map((win, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl bg-cosmic-plum/60 border border-starlight-gold/25 space-y-1.5"
                            >
                              <div className="flex items-center justify-between text-[10px] font-mono">
                                <span className="px-2 py-0.5 rounded-full bg-starlight-gold text-obsidian font-bold">
                                  {win.horizonLabel}
                                </span>
                                <span className="text-starlight-gold">{win.symbolismType}</span>
                              </div>
                              <div className="font-serif text-sm text-moonlight-ivory">{win.period}</div>
                              <div className="text-[11px] font-medium text-starlight-light">{win.mainInfluence}</div>
                              <div className="text-[10px] font-mono text-nebula-gray">Zirve: {win.exactDate} • {win.activatedNatal}</div>
                              <p className="text-[11px] text-moonlight-soft/90 font-light pt-1 border-t border-starlight-gold/10">
                                {win.interpretation}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {s.strengthsAndChallenges && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                        <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/25 space-y-1">
                          <div className="text-emerald-300 font-mono uppercase text-[10px]">6a. Güçlü Yönler</div>
                          <p className="text-moonlight-soft/90 font-light">{s.strengthsAndChallenges.strengths}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-amber-950/25 border border-amber-500/25 space-y-1">
                          <div className="text-amber-300 font-mono uppercase text-[10px]">6b. Olası Zorluklar</div>
                          <p className="text-moonlight-soft/90 font-light">{s.strengthsAndChallenges.challenges}</p>
                        </div>
                      </div>
                    )}

                    <div className="p-3.5 rounded-xl bg-obsidian/75 border border-starlight-gold/20 space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold">
                        7. Pratik Yansıma, Sonuç &amp; Sınırlar
                      </div>
                      <p className="text-xs text-moonlight-ivory/90 font-light leading-relaxed">
                        {s.practicalReflection}
                      </p>
                      {s.limitations && (
                        <ul className="space-y-0.5 text-[10px] text-nebula-gray font-light pt-1 border-t border-starlight-gold/10">
                          {s.limitations.map((lim, idx) => (
                            <li key={idx}>• {lim}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Standard 5-Part Format (Employment, Career, Finance, Children, 2-Year) */
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold">
                        1. Doğrudan Yanıt
                      </div>
                      <p className="text-xs sm:text-sm text-moonlight-ivory font-light leading-relaxed">
                        {s.directAnswer}
                      </p>
                    </div>

                    {s.timeWindows && s.timeWindows.length > 0 && (
                      <div className="space-y-2.5">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>2. Olası Zaman Pencereleri ({s.timeWindows.length})</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {s.timeWindows.map((win, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl bg-cosmic-plum/60 border border-starlight-gold/25 space-y-2"
                            >
                              <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                                <span className="px-2 py-0.5 rounded-full bg-starlight-gold text-obsidian font-bold">
                                  {win.horizonLabel}
                                </span>
                                <span className="text-starlight-gold">{win.lifeArea}</span>
                              </div>

                              <div className="font-serif text-sm sm:text-base text-moonlight-ivory">
                                {win.period}
                              </div>

                              <div className="text-[11px] font-medium text-starlight-light">
                                {win.mainInfluence}
                              </div>

                              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-nebula-gray">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-starlight-gold" />
                                  Zirve: {win.exactDate}
                                </span>
                                <span className="px-2 py-0.5 rounded bg-obsidian/80 border border-starlight-gold/20 text-starlight-gold">
                                  {win.symbolismType}
                                </span>
                              </div>

                              <div className="text-[10px] text-starlight-gold/80 font-mono">
                                {win.activatedNatal}
                              </div>

                              <p className="text-[11px] text-moonlight-soft/90 leading-relaxed font-light pt-1 border-t border-starlight-gold/10">
                                {win.interpretation}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {s.astrologicalEvidence && s.astrologicalEvidence.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-obsidian/75 border border-starlight-gold/15 space-y-1.5">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold flex items-center gap-1.5">
                          <Compass className="w-3.5 h-3.5" />
                          <span>3. Astrolojik Kanıtlar (Natal, İlerletim &amp; Güneş Dönüşü)</span>
                        </div>
                        <ul className="space-y-1 text-[11px] text-moonlight-soft/85 font-light">
                          {s.astrologicalEvidence.map((ev, idx) => (
                            <li key={idx}>• {ev}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {s.detailedInterpretation && s.detailedInterpretation.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-starlight-gold">
                          4. Detaylı Yorum
                        </div>
                        {s.detailedInterpretation.map((para, idx) => (
                          <p key={idx} className="text-xs text-moonlight-soft/90 leading-relaxed font-light">
                            {para}
                          </p>
                        ))}
                      </div>
                    )}

                    {s.importantConsiderations && s.importantConsiderations.length > 0 && (
                      <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-400/20 space-y-1">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>5. Önemli Değerlendirmeler ve Sınırlar</span>
                        </div>
                        <ul className="space-y-1 text-[11px] text-nebula-gray font-light">
                          {s.importantConsiderations.map((note, idx) => (
                            <li key={idx}>• {note}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-starlight-gold/10 text-[10px] text-nebula-gray">
                  <span>{msg.time}</span>
                  {isAI && (
                    <button
                      onClick={() => handleSaveInsight(msg)}
                      className="hover:text-starlight-gold transition-colors flex items-center gap-1"
                    >
                      {savedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Kaydedildi</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-3 h-3" />
                          <span>Analize Kaydet</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {!isAI && (
                <div className="w-8 h-8 rounded-full bg-starlight-gold/20 border border-starlight-gold/40 flex items-center justify-center flex-shrink-0 mt-1">
                  <User className="w-4 h-4 text-starlight-gold" />
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-cosmic-purple/60 border border-starlight-gold/40 flex items-center justify-center">
              <Bot className="w-4 h-4 text-starlight-gold" />
            </div>
            <div className="p-3.5 rounded-2xl bg-obsidian-light border border-starlight-gold/20 text-xs text-starlight-gold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>7. Ev, Venüs, 5 yıllık transitler ve Güneş Dönüşü analiz ediliyor...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Question Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2.5 text-xs">
        {activePillList.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-3 py-1.5 rounded-xl bg-cosmic-plum/60 border border-starlight-gold/25 hover:border-starlight-gold text-moonlight-ivory/85 hover:text-starlight-gold whitespace-nowrap transition-all shadow-sm flex items-center gap-1.5 shrink-0"
          >
            <Sparkles className="w-3 h-3 text-starlight-gold" />
            <span>{q}</span>
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Doğum haritan hakkında dilediğin her şeyi sor: kişilik, aşk, evlilik, iş, para, eğitim, taşınma, gelecek..."
          className="flex-1 px-4 py-3 rounded-2xl bg-obsidian-card border border-starlight-gold/30 focus:border-starlight-gold text-moonlight-ivory placeholder-nebula-gray text-xs sm:text-sm focus:outline-none transition-all shadow-lg"
        />

        <button
          type="submit"
          disabled={!inputText.trim()}
          className="p-3 sm:px-5 sm:py-3 rounded-2xl bg-starlight-gold hover:bg-starlight-light text-obsidian font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg hover:shadow-[0_0_15px_rgba(216,189,138,0.4)]"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline text-xs uppercase tracking-wider">Gönder</span>
        </button>
      </form>

    </div>
  );
}
