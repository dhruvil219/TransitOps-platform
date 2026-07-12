import { apiGet, apiPost, apiPut, apiDelete } from './client';

export type VehicleStatus = 'AVAILABLE' | 'ON_TRIP' | 'IN_SHOP' | 'RETIRED' | 'IDLE';

export interface ApiVehicle {
  id: string;
  registrationNumber: string;
  name: string;
  type: string;
  status: VehicleStatus;
  capacityTons: number;
  fuelLevel: number;
  healthScore: number;
  maintenanceWindowPct: number;
  imageUrl: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  trips?: {
    route: string;
    driver?: {
      name: string;
    };
  }[];
}

export interface VehicleListResponse {
  vehicles: ApiVehicle[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
}

export const getVehicles = (params?: Record<string, string | number | undefined>) =>
  apiGet<VehicleListResponse>('/api/vehicles', params);

export const getVehicle = (id: string) => apiGet<ApiVehicle>(`/api/vehicles/${id}`);

export const createVehicle = (data: Partial<ApiVehicle>) =>
  apiPost<ApiVehicle>('/api/vehicles', data);

export const updateVehicle = (id: string, data: Partial<ApiVehicle>) =>
  apiPut<ApiVehicle>(`/api/vehicles/${id}`, data);

export const deleteVehicle = (id: string) => apiDelete(`/api/vehicles/${id}`);
