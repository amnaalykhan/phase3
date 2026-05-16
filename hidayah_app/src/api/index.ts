// In dev or web: defaults to localhost. For a real phone build, set
// EXPO_PUBLIC_API_BASE in your environment or eas.json (e.g.
// http://192.168.1.42:8000 while running the backend on your laptop,
// or your deployed API URL).
export const BASE_URL =
  (typeof process !== 'undefined' && process.env?.EXPO_PUBLIC_API_BASE) ||
  'http://localhost:8000';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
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
