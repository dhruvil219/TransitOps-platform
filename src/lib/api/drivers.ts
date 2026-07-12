import { apiGet, apiPost, apiPut, apiDelete } from './client';

export type DriverStatus = 'AVAILABLE' | 'ON_TRIP' | 'RESTING' | 'SUSPENDED';

export interface ApiDriver {
  id: string;
  name: string;
  initials: string;
  licenseNumber: string;
  licenseExpiry: string;
  safetyScore: number;
  totalTrips: number;
  hoursToday: number;
  status: DriverStatus;
  createdAt: string;
  updatedAt: string;
}

export interface DriverListResponse {
  drivers: ApiDriver[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
}

export const getDrivers = (params?: Record<string, string | number | undefined>) =>
  apiGet<DriverListResponse>('/api/drivers', params);

export const getDriver = (id: string) => apiGet<ApiDriver>(`/api/drivers/${id}`);

export const createDriver = (data: Partial<ApiDriver>) =>
  apiPost<ApiDriver>('/api/drivers', data);

export const updateDriver = (id: string, data: Partial<ApiDriver>) =>
  apiPut<ApiDriver>(`/api/drivers/${id}`, data);

export const deleteDriver = (id: string) => apiDelete(`/api/drivers/${id}`);
