import { apiGet } from './client';

export interface DashboardKpis {
  activeVehicles: number;
  availableVehicles: number;
  inMaintenance: number;
  driversOnDuty: number;
  driversAvailable: number;
  tripsToday: number;
  activeTrips: number;
  completedToday: number;
  fleetUtilization: number;
  fuelCostToday: number;
  totalRevenue: number;
  criticalAlerts: number;
}

export interface FuelChartItem {
  day: string;
  liters: number;
  cost: number;
}

export interface VehicleStatusItem {
  name: string;
  value: number;
  key: string;
}

export interface ActiveTrip {
  id: string;
  route: string;
  vehicle: string;
  driver: string;
  progress: number;
  eta: string;
  status: string;
}

export const getDashboardKpis = () => apiGet<DashboardKpis>('/api/dashboard/kpis');
export const getFuelChart = () => apiGet<FuelChartItem[]>('/api/fuel/chart');
export const getVehicleStatus = () => apiGet<VehicleStatusItem[]>('/api/dashboard/vehicle-status');
export const getActiveTrips = () => apiGet<ActiveTrip[]>('/api/dashboard/active-trips');
export const getRecentActivity = () => apiGet<unknown[]>('/api/dashboard/recent-activity');
