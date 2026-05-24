// Anonymous auto-auth.
//
// The backend requires a JWT bearer token for /chat and a few other
// personalised endpoints. We don't ship a login screen yet, so on
// first launch we silently register a throwaway account and store the
// access + refresh tokens in secureStorage. Subsequent launches reuse
// the stored token. On 401 from the backend (token expired or revoked
// during a server restart), we transparently re-register.

import { secureStorage } from './secureStorage';
import { BASE_URL } from '../api';

const ACCESS_KEY  = 'auth_access_token';
const REFRESH_KEY = 'auth_refresh_token';
const EMAIL_KEY   = 'auth_email';
const PASS_KEY    = 'auth_password';

let inFlight: Promise<string> | null = null;

function randomString(len: number, chars: string): string {
  let s = '';
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

// Generates a password that satisfies the backend's policy:
// 8+ chars, at least one upper / lower / digit / special.
function generatePassword(): string {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghjkmnpqrstuvwxyz';
  const digit = '23456789';
  const special = '!@#$%^&*_-';
  const all = upper + lower + digit + special;
  // Guarantee one of each, then 16 random for entropy.
  return [
    upper[Math.floor(Math.random() * upper.length)],
    lower[Math.floor(Math.random() * lower.length)],
    digit[Math.floor(Math.random() * digit.length)],
    special[Math.floor(Math.random() * special.length)],
    randomString(16, all),
  ].join('');
}

function generateEmail(): string {
  return `anon-${randomString(10, 'abcdefghijklmnopqrstuvwxyz0123456789')}@hidayah.local`;
}

async function registerAnonymous(): Promise<string> {
  const email = generateEmail();
  const password = generatePassword();
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`register failed ${res.status}: ${detail}`);
  }
  const data = await res.json();
  await secureStorage.setItem(EMAIL_KEY,   email);
  await secureStorage.setItem(PASS_KEY,    password);
  await secureStorage.setItem(ACCESS_KEY,  data.access_token);
  await secureStorage.setItem(REFRESH_KEY, data.refresh_token);
  return data.access_token;
}

async function loginExisting(): Promise<string | null> {
  const email = await secureStorage.getItem(EMAIL_KEY);
  const password = await secureStorage.getItem(PASS_KEY);
  if (!email || !password) return null;
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  await secureStorage.setItem(ACCESS_KEY,  data.access_token);
  await secureStorage.setItem(REFRESH_KEY, data.refresh_token);
  return data.access_token;
}

async function refreshAccess(): Promise<string | null> {
  const refresh = await secureStorage.getItem(REFRESH_KEY);
  if (!refresh) return null;
  const res = await fetch(`${BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: refresh }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  await secureStorage.setItem(ACCESS_KEY,  data.access_token);
  await secureStorage.setItem(REFRESH_KEY, data.refresh_token);
  return data.access_token;
}

// Returns a valid access token, dedupes concurrent callers.
export async function ensureToken(): Promise<string> {
  if (inFlight) return inFlight;
  inFlight = (async () => {
    try {
      const existing = await secureStorage.getItem(ACCESS_KEY);
      if (existing) return existing;
      // No stored token. Try refresh from saved refresh token, then
      // re-login with stored creds, then register fresh.
      return (
        (await refreshAccess()) ??
        (await loginExisting()) ??
        (await registerAnonymous())
      );
    } finally {
      inFlight = null;
    }
  })();
  return inFlight;
}

// Called by the API layer after a 401 — clears the access token so the
// next request triggers a refresh / re-register cycle.
export async function invalidateToken(): Promise<void> {
  await secureStorage.removeItem(ACCESS_KEY);
}

// Force a brand-new anonymous account (e.g. backend restart wiped the
// in-memory USERS table → our existing creds no longer work).
export async function resetAuth(): Promise<string> {
  await secureStorage.removeItem(ACCESS_KEY);
  await secureStorage.removeItem(REFRESH_KEY);
  await secureStorage.removeItem(EMAIL_KEY);
  await secureStorage.removeItem(PASS_KEY);
  return registerAnonymous();
}
