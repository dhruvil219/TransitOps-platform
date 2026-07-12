import { apiPost, setAuthData, clearTokens } from './client';

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: { id: string; name: string; email: string; role: string };
}

export async function login(email: string, passwordHash: string): Promise<LoginResponse> {
  const data = await apiPost<LoginResponse>('/api/auth/login', { email, passwordHash });
  setAuthData(data.accessToken, data.refreshToken, data.user);
  return data;
}

export async function logout(refreshToken: string): Promise<void> {
  await apiPost('/api/auth/logout', { refreshToken }).catch(() => {});
  clearTokens();
}

export async function register(name: string, email: string, passwordHash: string): Promise<LoginResponse> {
  const data = await apiPost<LoginResponse>('/api/auth/register', { name, email, passwordHash });
  setAuthData(data.accessToken, data.refreshToken, data.user);
  return data;
}
