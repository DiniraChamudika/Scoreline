import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { APP_CONFIG } from '../../app/config/appConfig';

export interface StoredUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
}

/**
 * In-memory session fallback for Web development.
 * Expo SecureStore is not supported in web browsers, and we never store
 * authentication tokens in AsyncStorage, localStorage, or sessionStorage.
 */
let memoryToken: string | null = null;
let memoryUser: StoredUser | null = null;

/**
 * Stores authentication tokens and user profile securely.
 * - Android/iOS: Expo SecureStore
 * - Web: temporary in-memory session (cleared on page refresh)
 */
export async function saveAuthSession(token: string, user: StoredUser): Promise<void> {
  if (Platform.OS === 'web') {
    memoryToken = token;
    memoryUser = user;
    return;
  }

  await SecureStore.setItemAsync(APP_CONFIG.storageKeys.authToken, token);
  await SecureStore.setItemAsync(APP_CONFIG.storageKeys.authUser, JSON.stringify(user));
}

export async function getAuthToken(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return memoryToken;
  }

  return SecureStore.getItemAsync(APP_CONFIG.storageKeys.authToken);
}

export async function getStoredUser(): Promise<StoredUser | null> {
  if (Platform.OS === 'web') {
    return memoryUser;
  }

  const raw = await SecureStore.getItemAsync(APP_CONFIG.storageKeys.authUser);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
}

export async function clearAuthSession(): Promise<void> {
  if (Platform.OS === 'web') {
    memoryToken = null;
    memoryUser = null;
    return;
  }

  await SecureStore.deleteItemAsync(APP_CONFIG.storageKeys.authToken);
  await SecureStore.deleteItemAsync(APP_CONFIG.storageKeys.authUser);
}
