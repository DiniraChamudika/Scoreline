import AsyncStorage from '@react-native-async-storage/async-storage';
import { APP_CONFIG } from '../../app/config/appConfig';

export type SportItemType = 'team' | 'league' | 'player';

export interface FavouriteItem {
  id: string;
  type: SportItemType;
  title: string;
  subtitle?: string;
  imageUrl?: string;
}

/**
 * Persists and restores favourite sports items using AsyncStorage.
 */
export async function loadFavourites(): Promise<FavouriteItem[]> {
  try {
    const raw = await AsyncStorage.getItem(APP_CONFIG.storageKeys.favourites);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as FavouriteItem[]) : [];
  } catch {
    return [];
  }
}

export async function saveFavourites(items: FavouriteItem[]): Promise<void> {
  await AsyncStorage.setItem(APP_CONFIG.storageKeys.favourites, JSON.stringify(items));
}

