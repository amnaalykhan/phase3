/**
 * Auth token storage — hardware-backed Keychain (iOS) / Keystore (Android).
 * Never store tokens in AsyncStorage.
 */
import * as SecureStore from 'expo-secure-store';

const KEY_ACCESS  = 'hidayah_access_token';
const KEY_REFRESH = 'hidayah_refresh_token';
const KEY_ROLE    = 'hidayah_user_role';
const KEY_MFA     = 'hidayah_mfa_enabled';

export const authStorage = {
  async saveTokens(accessToken: string, refreshToken: string, role: string, mfaEnabled: boolean) {
    await Promise.all([
      SecureStore.setItemAsync(KEY_ACCESS,  accessToken),
      SecureStore.setItemAsync(KEY_REFRESH, refreshToken),
      SecureStore.setItemAsync(KEY_ROLE,    role),
      SecureStore.setItemAsync(KEY_MFA,     String(mfaEnabled)),
    ]);
  },

  async getAccessToken(): Promise<string | null> {
    return SecureStore.getItemAsync(KEY_ACCESS);
  },

  async getRefreshToken(): Promise<string | null> {
    return SecureStore.getItemAsync(KEY_REFRESH);
  },

  async getRole(): Promise<string | null> {
    return SecureStore.getItemAsync(KEY_ROLE);
  },

  async isMfaEnabled(): Promise<boolean> {
    const v = await SecureStore.getItemAsync(KEY_MFA);
    return v === 'true';
  },

  async clear() {
    await Promise.all([
      SecureStore.deleteItemAsync(KEY_ACCESS),
      SecureStore.deleteItemAsync(KEY_REFRESH),
      SecureStore.deleteItemAsync(KEY_ROLE),
      SecureStore.deleteItemAsync(KEY_MFA),
    ]);
  },
};
