import { apiGet, apiPost } from './client';

export interface FuelKpis {
  weeklyLiters: number;
  weeklySpendUsd: number;
  avgEfficiencyKmL: number;
  savingsPct: number;
}

export interface FuelChartItem {
  day: string;
  liters: number;
  cost: number;
}

export interface ApiFuelLog {
  id: string;
  vehicleId: string;
  tripId: string | null;
  liters: number;
  costPerLiter: number;
  totalCostUsd: number;
  loggedAt: string;
  odometerKm: number | null;
  vehicle?: { id: string; name: string; registrationNumber: string };
}

export interface FuelListResponse {
  logs: ApiFuelLog[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
}

export const getFuelKpis = () => apiGet<FuelKpis>('/api/fuel/kpis');
export const getFuelChart = () => apiGet<FuelChartItem[]>('/api/fuel/chart');
export const getFuelLogs = (params?: Record<string, string | number | undefined>) =>
  apiGet<FuelListResponse>('/api/fuel', params);
export const createFuelLog = (data: Partial<ApiFuelLog>) =>
  apiPost<ApiFuelLog>('/api/fuel', data);
