import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';

const KEY = 'saved_location';

export interface SavedLocation {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  source: 'manual' | 'gps';
  savedAt: number;
}

export async function getSavedLocation(): Promise<SavedLocation | null> {
  try {
    const s = await AsyncStorage.getItem(KEY);
    return s ? JSON.parse(s) : null;
  } catch { return null; }
}

export async function saveLocation(loc: Omit<SavedLocation, 'savedAt'>): Promise<void> {
  const payload: SavedLocation = { ...loc, savedAt: Date.now() };
  await AsyncStorage.setItem(KEY, JSON.stringify(payload));
}

export async function clearSavedLocation(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}

// Try saved location first, otherwise GPS. Throws if neither is available.
export async function resolveLocation(): Promise<SavedLocation> {
  const saved = await getSavedLocation();
  if (saved) return saved;

  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') throw new Error('Location permission denied');
  const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  const { latitude, longitude } = pos.coords;
  let city = '', country = '';
  try {
    const geo = await Location.reverseGeocodeAsync({ latitude, longitude });
    if (geo[0]) {
      city = geo[0].city || geo[0].region || '';
      country = geo[0].country || '';
    }
  } catch {}
  const loc: SavedLocation = {
    city, country, latitude, longitude, source: 'gps', savedAt: Date.now(),
  };
  return loc;
}

// Free city search via OpenStreetMap Nominatim. Respect their usage policy.
export async function searchCity(query: string): Promise<Array<{
  city: string; country: string; latitude: number; longitude: number;
}>> {
  if (!query.trim()) return [];
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=8&addressdetails=1`;
  const res = await fetch(url, {
    headers: { 'Accept-Language': 'en', 'User-Agent': 'HidayahApp/1.0' },
  });
  if (!res.ok) return [];
  const arr = await res.json();
  return arr.map((r: any) => {
    const a = r.address || {};
    return {
      city: a.city || a.town || a.village || a.municipality || a.county || r.display_name.split(',')[0],
      country: a.country || '',
      latitude: parseFloat(r.lat),
      longitude: parseFloat(r.lon),
    };
  });
}
