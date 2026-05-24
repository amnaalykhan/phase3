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

// Lazy import to avoid circular dep (auth.ts imports BASE_URL from this file).
async function authHeader(): Promise<Record<string, string>> {
  try {
    const { ensureToken } = await import('../utils/auth');
    const token = await ensureToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}

async function doFetch(path: string, options?: RequestInit, attachAuth = true): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const auth = attachAuth ? await authHeader() : {};
    return await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json', ...auth },
      signal: controller.signal,
      ...options,
      // re-merge headers so caller-provided headers win over defaults
      ...(options?.headers ? { headers: { 'Content-Type': 'application/json', ...auth, ...options.headers } } : {}),
    });
  } finally {
    clearTimeout(timer);
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let res = await doFetch(path, options);

  // If the access token was revoked (e.g. backend restarted and wiped
  // the in-memory user table), re-register and retry once.
  if (res.status === 401) {
    try {
      const { resetAuth } = await import('../utils/auth');
      await resetAuth();
      res = await doFetch(path, options);
    } catch {}
  }

  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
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
