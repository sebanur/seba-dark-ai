// SEBA DARK LocalStorage & State Persistence Layer

const PROFILE_KEY = 'seba_dark_user_profile';
const SAVED_INSIGHTS_KEY = 'seba_dark_saved_insights';
const CHAT_HISTORY_KEY = 'seba_dark_chat_history';

// Default initial profile
const DEFAULT_PROFILE = {
  name: 'Sebanur',
  birthDate: '1996-12-14',
  birthTime: '14:30',
  birthTimeUnknown: false,
  city: 'İstanbul, Türkiye',
  lat: 41.0082,
  lng: 28.9784,
  tz: 3,
  email: 'seba@sebadark.com',
  isPremium: true
};

export function loadUserProfile() {
  try {
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : DEFAULT_PROFILE;
  } catch (e) {
    return DEFAULT_PROFILE;
  }
}

export function saveUserProfile(profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile', e);
  }
}

export function loadSavedInsights() {
  try {
    const data = localStorage.getItem(SAVED_INSIGHTS_KEY);
    return data ? JSON.parse(data) : [
      {
        id: 'sample-1',
        title: 'Güneş Yay & Ay Terazi Sentezi',
        category: 'Doğum Haritası',
        content: 'Özgürlük arayışın ile adalet ve estetik dengen hayatının ana pusulasıdır. İnsanlara ilham verme refleksin çok yüksek.',
        date: '30 Kasım 2026'
      },
      {
        id: 'sample-2',
        title: 'Satürn Dönüşü Rehberliği (28-30 Yaş)',
        category: 'Kişisel Yolculuk',
        content: 'Kendi zamanında parlamak için sabırlı adımlarla uzmanlık inşa etmelisin. Karşılaştığın sorumluluklar gelecekteki sarsılmaz kaleni oluşturur.',
        date: '30 Kasım 2026'
      }
    ];
  } catch (e) {
    return [];
  }
}

export function saveInsightItem(item) {
  try {
    const current = loadSavedInsights();
    const updated = [item, ...current];
    localStorage.setItem(SAVED_INSIGHTS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [];
  }
}

export function removeInsightItem(id) {
  try {
    const current = loadSavedInsights();
    const updated = current.filter(item => item.id !== id);
    localStorage.setItem(SAVED_INSIGHTS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [];
  }
}

export function loadChatHistory() {
  try {
    const data = localStorage.getItem(CHAT_HISTORY_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
}

export function saveChatHistory(messages) {
  try {
    localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messages));
  } catch (e) {
    console.error('Failed to save chat', e);
  }
}
