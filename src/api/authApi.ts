import { APP_CONFIG } from '../../app/config/appConfig';
import { StoredUser } from '../services/secureStorage';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse extends StoredUser {
  accessToken?: string;
  token?: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
}

/**
 * Authenticates a user against DummyJSON POST /auth/login.
 */
export async function loginWithDummyJson(credentials: LoginRequest): Promise<{
  token: string;
  user: StoredUser;
}> {
  let response: Response;
  try {
    response = await fetch(`${APP_CONFIG.authApiBaseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: credentials.username.trim(),
        password: credentials.password,
        expiresInMins: 60,
      }),
    });
  } catch {
    throw new Error('Network error: Unable to reach the authentication server.');
  }

  let data: (LoginResponse & { message?: string }) | null = null;
  try {
    data = (await response.json()) as LoginResponse & { message?: string };
  } catch {
    throw new Error('Invalid response received from the authentication server.');
  }

  if (!response.ok) {
    if (response.status === 400 || response.status === 401) {
      throw new Error(data?.message ?? 'Invalid username or password.');
    }
    if (response.status >= 500) {
      throw new Error('Server error. Please try again later.');
    }
    throw new Error(data?.message ?? 'Unable to sign in. Please try again.');
  }

  const token = data.accessToken ?? data.token;
  if (!token) {
    throw new Error('Authentication token was not returned by the server.');
  }

  return {
    token,
    user: {
      id: data.id,
      username: data.username,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
    },
  };
}

/**
 * Simulates user registration using DummyJSON POST /users/add.
 */
export async function registerWithDummyJson(payload: RegisterRequest): Promise<StoredUser> {
  const response = await fetch(`${APP_CONFIG.authApiBaseUrl}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as StoredUser & { message?: string };

  if (!response.ok) {
    throw new Error(data.message ?? 'Registration failed. Please try again.');
  }

  return {
    id: data.id ?? Date.now(),
    username: data.username,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
  };
}

