import { Share } from 'react-native';
import { APP_CONFIG } from '../../../app/config/appConfig';
import { SportItemType } from '../../services/favouriteStorage';

const SUPPORTED_TYPES: readonly SportItemType[] = ['team', 'league', 'player'];

export interface ParsedDeepLink {
  type: SportItemType;
  id: string;
}

/**
 * Builds a custom-scheme deep link for a sports item.
 * Example: scoreline://item/team/133604
 */
export function buildDeepLink(type: SportItemType, id: string): string {
  return `${APP_CONFIG.deepLinkPrefix}item/${type}/${encodeURIComponent(id.trim())}`;
}

/**
 * Parses an incoming Scoreline deep link and extracts { type, id }.
 * Returns null for unsupported item types, malformed paths, or missing IDs.
 */
export function parseDeepLink(url: string): ParsedDeepLink | null {
  if (!url || typeof url !== 'string') return null;

  const trimmed = url.trim();
  const prefix = `${APP_CONFIG.scheme}://`;
  if (!trimmed.toLowerCase().startsWith(prefix)) {
    return null;
  }

  const withoutScheme = trimmed.slice(prefix.length).replace(/^\/+/, '');
  const [routeSegment, rawType, rawId] = withoutScheme.split('/');

  if (routeSegment !== 'item' || !rawType || !rawId) {
    return null;
  }

  const normalizedType = rawType.toLowerCase() as SportItemType;
  if (!SUPPORTED_TYPES.includes(normalizedType)) {
    return null;
  }

  const decodedId = decodeURIComponent(rawId.split('?')[0]).trim();
  if (!decodedId) {
    return null;
  }

  return {
    type: normalizedType,
    id: decodedId,
  };
}

/**
 * Opens the native share sheet with a deep link to the selected sports item.
 */
export async function shareSportItem(params: {
  type: SportItemType;
  id: string;
  title: string;
}): Promise<void> {
  const link = buildDeepLink(params.type, params.id);
  await Share.share({
    title: params.title,
    message: `Check out ${params.title} on Scoreline: ${link}`,
    url: link,
  });
}

