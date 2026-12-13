/**
 * Central application configuration for Scoreline.
 * Keeps API base URLs, deep-link scheme, and storage keys in one place.
 */
export const APP_CONFIG = {
  appName: 'Scoreline',
  scheme: 'scoreline',
  deepLinkPrefix: 'scoreline://',
  sportsApiBaseUrl: 'https://www.thesportsdb.com/api/v1/json/123/',
  authApiBaseUrl: 'https://dummyjson.com',
  storageKeys: {
    authToken: 'scoreline_auth_token',
    authUser: 'scoreline_auth_user',
    favourites: 'scoreline_favourites',
  },
} as const;

