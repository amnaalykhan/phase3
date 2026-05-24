import Constants from 'expo-constants';

// Auto-detect the dev machine's LAN IP from Expo's manifest when running
// in Expo Go on a real device, so the phone hits the laptop's backend
// instead of itself. Falls back to EXPO_PUBLIC_API_BASE or localhost.
function resolveBaseUrl(): string {
  const envBase = (typeof process !== 'undefined' && process.env?.EXPO_PUBLIC_API_BASE) || '';
  if (envBase) return envBase;

  const hostUri: string | undefined =
    (Constants.expoConfig as any)?.hostUri ||
    (Constants as any).manifest?.debuggerHost ||
    (Constants as any).manifest2?.extra?.expoGo?.debuggerHost;
  if (hostUri) {
    const host = hostUri.split(':')[0];
    if (host && host !== 'localhost' && host !== '127.0.0.1') {
      return `http://${host}:8000`;
    }
  }
  return 'http://localhost:8000';
}

export const BASE_URL = resolveBaseUrl();

const REQUEST_TIMEOUT_MS = 15000;

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      ...options,
    });
    if (!res.ok) throw new Error(`API error ${res.status}`);
    return res.json();
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  // Quran
  getVerseByMood: (mood: string, count = 1) =>
    request<any>(`/verse/by-mood?mood=${encodeURIComponent(mood)}&count=${count}`),

  getRandomVerse: () => request<any>('/verse/random'),

  searchVerses: (q: string) =>
    request<any>(`/search?q=${encodeURIComponent(q)}`),

  getVerseByEmotion: (emotion: string, count = 5) =>
    request<any>(`/verse/by-emotion?emotion=${encodeURIComponent(emotion)}&count=${count}`),

  // Hadith
  getHadithByMood: (mood: string) =>
    request<any>(`/hadith/by-mood?mood=${encodeURIComponent(mood)}`),

  // Stories
  getStoryByMood: (mood: string) =>
    request<any>(`/story/by-mood?mood=${encodeURIComponent(mood)}`),

  // Duas
  getDuaByMood: (mood: string) =>
    request<any>(`/dua/by-mood?mood=${encodeURIComponent(mood)}`),

  // Daily guidance
  getDailyGuidance: () => request<any>('/daily-guidance'),

  // Emotions
  getEmotions: () => request<any>('/emotions'),

  // AI Chat
  chat: (message: string, sessionId?: string, mood?: string, startStage?: number) =>
    request<any>('/chat', {
      method: 'POST',
      body: JSON.stringify({ message, session_id: sessionId, mood, start_stage: startStage }),
    }),

  // Stats
  getStats: () => request<any>('/stats'),
};
