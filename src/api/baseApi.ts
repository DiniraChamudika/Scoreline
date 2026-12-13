import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { APP_CONFIG } from '../../app/config/appConfig';

/**
 * Base RTK Query API instance for TheSportsDB V1.
 * Endpoints are injected in sportsApi.ts.
 */
export const baseApi = createApi({
  reducerPath: 'sportsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: APP_CONFIG.sportsApiBaseUrl,
  }),
  endpoints: () => ({}),
});

