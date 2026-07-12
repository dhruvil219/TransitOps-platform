import { apiGet, apiPost, apiPatch, apiDelete } from './client';

export type TripStatus = 'PENDING' | 'DISPATCHED' | 'IN_TRANSIT' | 'COMPLETED' | 'CANCELLED';

export interface ApiTripEvent {
  id: string;
  label: string;
  eventTime: string;
  done: boolean;
  sortOrder: number;
}

export interface ApiTrip {
  id: string;
  route: string;
  origin: string;
  destination: string;
  vehicleId: string;
  driverId: string;
  status: TripStatus;
  progress: number;
  eta: string | null;
  cargoWeightTons: number;
  notes: string | null;
  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;
  cancelledAt: string | null;
  vehicle?: { id: string; name: string; registrationNumber: string };
  driver?: { id: string; name: string; initials: string };
  events?: ApiTripEvent[];
}

export interface TripListResponse {
  trips: ApiTrip[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
}

export const getTrips = (params?: Record<string, string | number | undefined>) =>
  apiGet<TripListResponse>('/api/trips', params);

export const getTrip = (id: string) => apiGet<ApiTrip>(`/api/trips/${id}`);

export const createTrip = (data: Partial<ApiTrip>) =>
  apiPost<ApiTrip>('/api/trips', data);

export const updateTripStatus = (id: string, status: TripStatus, notes?: string) =>
  apiPatch<ApiTrip>(`/api/trips/${id}/status`, { status, notes });

export const deleteTrip = (id: string) => apiDelete(`/api/trips/${id}`);
