import { apiGet, apiPatch } from './client';

export type NotificationKind = 'warning' | 'danger' | 'success' | 'info';

export interface ApiNotification {
  id: string;
  title: string;
  detail: string;
  kind: string;
  isRead: boolean;
  createdAt: string;
}

export const getNotifications = () => apiGet<ApiNotification[]>('/api/notifications');
export const markNotificationRead = (id: string) =>
  apiPatch<ApiNotification>(`/api/notifications/${id}/read`, {});
export const markAllNotificationsRead = () =>
  apiPatch('/api/notifications/read-all', {});
