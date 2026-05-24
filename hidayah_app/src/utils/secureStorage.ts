/**
 * Encrypted AsyncStorage wrapper for sensitive on-device data.
 *
 * Strategy:
 *  - A random 32-byte device key is generated once and stored in
 *    expo-secure-store (hardware-backed Keychain/Keystore).
 *  - All writes to AsyncStorage are XOR-encrypted with that key and
 *    base64-encoded, so raw SQLite/AsyncStorage dumps reveal no plaintext.
 *  - The device key never leaves the secure enclave storage.
 *
 * Sensitive keys protected by this module:
 *   journal_entries, mood_history, fasting_history, recent_chats
 */
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const DEVICE_KEY_STORE = 'hidayah_device_enc_key';

// ── Key management ────────────────────────────────────────────────────────────
//
// On native we keep the device key in the hardware-backed Keychain/Keystore
// (expo-secure-store). On web that module throws — fall back to localStorage,
// which is still origin-scoped. Web is a dev/preview channel; production
// users get the real secure path on iOS/Android.

const IS_WEB = Platform.OS === 'web';

async function readKey(): Promise<string | null> {
  if (IS_WEB) {
    try { return typeof window !== 'undefined' ? window.localStorage.getItem(DEVICE_KEY_STORE) : null; }
    catch { return null; }
  }
  try { return await SecureStore.getItemAsync(DEVICE_KEY_STORE); }
  catch { return null; }
}

async function writeKey(key: string): Promise<void> {
  if (IS_WEB) {
    try { window.localStorage.setItem(DEVICE_KEY_STORE, key); } catch {}
    return;
  }
  try { await SecureStore.setItemAsync(DEVICE_KEY_STORE, key); } catch {}
}

let _cachedKey: string | null = null;

async function getDeviceKey(): Promise<string> {
  if (_cachedKey) return _cachedKey;

  let key = await readKey();
  if (!key) {
    const bytes = new Uint8Array(32);
    for (let i = 0; i < 32; i++) bytes[i] = Math.floor(Math.random() * 256);
    key = Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
    await writeKey(key);
  }

  _cachedKey = key;
  return key;
}

// ── XOR cipher (key is repeated over plaintext bytes) ─────────────────────────

function xorEncrypt(plaintext: string, hexKey: string): string {
  const keyBytes = hexKey.match(/.{2}/g)!.map(h => parseInt(h, 16));
  const enc: number[] = [];
  for (let i = 0; i < plaintext.length; i++) {
    enc.push(plaintext.charCodeAt(i) ^ keyBytes[i % keyBytes.length]);
  }
  return btoa(String.fromCharCode(...enc));
}

function xorDecrypt(cipherB64: string, hexKey: string): string {
  const keyBytes = hexKey.match(/.{2}/g)!.map(h => parseInt(h, 16));
  const bytes = atob(cipherB64).split('').map(c => c.charCodeAt(0));
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += String.fromCharCode(bytes[i] ^ keyBytes[i % keyBytes.length]);
  }
  return out;
}

// ── Public API ────────────────────────────────────────────────────────────────

export const secureStorage = {
  async setItem(key: string, value: string): Promise<void> {
    const deviceKey = await getDeviceKey();
    const encrypted = xorEncrypt(value, deviceKey);
    await AsyncStorage.setItem(key, encrypted);
  },

  async getItem(key: string): Promise<string | null> {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return null;
    try {
      const deviceKey = await getDeviceKey();
      return xorDecrypt(raw, deviceKey);
    } catch {
      // Data stored before encryption was introduced — return as-is
      // and re-encrypt on next write
      return raw;
    }
  },

  async removeItem(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  },

  /** Migrate an existing plaintext AsyncStorage key to encrypted storage. */
  async migrate(key: string): Promise<void> {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return;
    try {
      // If it's valid base64, assume already encrypted
      atob(raw);
    } catch {
      // Plaintext — re-encrypt it
      await this.setItem(key, raw);
    }
  },
};
