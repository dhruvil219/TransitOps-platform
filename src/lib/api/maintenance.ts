import { apiGet, apiPost, apiPut, apiDelete } from './client';

export type MaintenanceStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface ApiMaintenanceLog {
  id: string;
  vehicleId: string;
  task: string;
  description: string | null;
  status: MaintenanceStatus;
  scheduledAt: string;
  completedAt: string | null;
  costUsd: number | null;
  isCritical: boolean;
  technicianName: string | null;
  createdAt: string;
  vehicle?: { id: string; name: string; registrationNumber: string };
}

export interface UpcomingMaintenance {
  vehicle: string;
  task: string;
  due: string;
  critical: boolean;
}

export interface MaintenanceListResponse {
  logs: ApiMaintenanceLog[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
}

export const getMaintenanceLogs = (params?: Record<string, string | number | undefined>) =>
  apiGet<MaintenanceListResponse>('/api/maintenance', params);

export const getUpcomingMaintenance = () =>
  apiGet<UpcomingMaintenance[]>('/api/maintenance/upcoming');

export const getMaintenanceLog = (id: string) =>
  apiGet<ApiMaintenanceLog>(`/api/maintenance/${id}`);

export const createMaintenanceLog = (data: Partial<ApiMaintenanceLog>) =>
  apiPost<ApiMaintenanceLog>('/api/maintenance', data);

export const updateMaintenanceLog = (id: string, data: Partial<ApiMaintenanceLog>) =>
  apiPut<ApiMaintenanceLog>(`/api/maintenance/${id}`, data);

export const deleteMaintenanceLog = (id: string) => apiDelete(`/api/maintenance/${id}`);
