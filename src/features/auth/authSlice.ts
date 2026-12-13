import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  clearAuthSession,
  getAuthToken,
  getStoredUser,
  saveAuthSession,
  StoredUser,
} from '../../services/secureStorage';
import { SportItemType } from '../../services/favouriteStorage';

export interface PendingDeepLink {
  type: SportItemType;
  id: string;
}

interface AuthState {
  user: StoredUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isRestoring: boolean;
  pendingDeepLink: PendingDeepLink | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isRestoring: true,
  pendingDeepLink: null,
};

/**
 * Restores the authentication session from Expo SecureStore on app startup.
 */
export const restoreAuthSession = createAsyncThunk('auth/restoreSession', async () => {
  const [token, user] = await Promise.all([getAuthToken(), getStoredUser()]);
  if (token && user) {
    return { token, user };
  }
  return null;
});

/**
 * Saves a new session to Expo SecureStore and updates Redux state.
 */
export const persistAuthSession = createAsyncThunk(
  'auth/persistSession',
  async (payload: { token: string; user: StoredUser }) => {
    await saveAuthSession(payload.token, payload.user);
    return payload;
  }
);

/**
 * Clears the session from Expo SecureStore and logs the user out.
 */
export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await clearAuthSession();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setPendingDeepLink(state, action: PayloadAction<PendingDeepLink | null>) {
      state.pendingDeepLink = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(restoreAuthSession.pending, (state) => {
        state.isRestoring = true;
      })
      .addCase(restoreAuthSession.fulfilled, (state, action) => {
        state.isRestoring = false;
        if (action.payload) {
          state.token = action.payload.token;
          state.user = action.payload.user;
          state.isAuthenticated = true;
        }
      })
      .addCase(restoreAuthSession.rejected, (state) => {
        state.isRestoring = false;
      })
      .addCase(persistAuthSession.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.token = null;
        state.user = null;
        state.isAuthenticated = false;
        state.pendingDeepLink = null;
      });
  },
});

export const { setPendingDeepLink } = authSlice.actions;
export default authSlice.reducer;

