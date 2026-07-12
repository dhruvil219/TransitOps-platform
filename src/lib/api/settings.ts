import { apiGet, apiPut } from './client';

export type UserSettings = Record<string, string>;

export const getUserSettings = () => apiGet<UserSettings>('/api/settings');
export const updateUserSettings = (settings: UserSettings) =>
  apiPut<UserSettings>('/api/settings', { settings });
