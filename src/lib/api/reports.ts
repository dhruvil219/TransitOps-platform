import { apiGet } from './client';

export interface ReportKpis {
  fleetEfficiency: number;
  fuelEfficiencyKmL: number;
  operationalCostK: number;
  roi: number;
}

export interface RevenueItem {
  month: string;
  revenue: number;
}

export interface TripsPerDayItem {
  day: string;
  trips: number;
}

export const getReportKpis = () => apiGet<ReportKpis>('/api/reports/kpis');
export const getRevenueData = () => apiGet<RevenueItem[]>('/api/reports/revenue');
export const getTripsPerDay = () => apiGet<TripsPerDayItem[]>('/api/reports/trips-per-day');
export const getFleetHealth = () => apiGet<{ health: number }>('/api/reports/fleet-health');
export const exportCsv = (type = 'all') => {
  const token = localStorage.getItem('transitops_access_token');
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
  return fetch(`${apiUrl}/api/reports/export/csv?type=${type}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
