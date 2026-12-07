import type { ApiResponse } from '../types/api';
import type { AuthSession, LoginRequest, LoginResponse } from '../types/auth';
import api, { SESSION_STORAGE_KEY, TOKEN_STORAGE_KEY } from './api';

export async function login(payload: LoginRequest): Promise<AuthSession> {
  const response = await api.post<ApiResponse<LoginResponse>>('/auth/login', payload);
  const loginData = response.data.data;

  const session: AuthSession = {
    token: loginData.token,
    userId: loginData.userId,
    username: loginData.username,
    fullName: loginData.fullName,
    role: loginData.role,
  };

  localStorage.setItem(TOKEN_STORAGE_KEY, session.token);
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));

  return session;
}

export function logout(): void {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

export function getCurrentSession(): AuthSession | null {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  const rawSession = localStorage.getItem(SESSION_STORAGE_KEY);

  if (!token || !rawSession) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawSession) as AuthSession;
    if (!parsed.token || !parsed.role || !parsed.username) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}