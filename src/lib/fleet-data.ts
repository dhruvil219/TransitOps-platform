import truck1 from "@/assets/truck-1.jpg";
import truck2 from "@/assets/truck-2.jpg";
import van1 from "@/assets/van-1.jpg";

export type VehicleStatus = "active" | "idle" | "maintenance";

export interface Vehicle {
  id: string;
  name: string;
  plate: string;
  image: string;
  status: VehicleStatus;
  capacity: string;
  health: number;
  fuel: number;
  maintenance: number;
  driver: string;
  route: string;
}

export const vehicles: Vehicle[] = [
  { id: "TX-041", name: "Titan Hauler X1", plate: "TX-9041", image: truck1, status: "active", capacity: "24 t", health: 96, fuel: 78, maintenance: 12, driver: "Ava Reynolds", route: "Dallas → Phoenix" },
  { id: "VN-208", name: "Metro Courier V8", plate: "VN-2208", image: van1, status: "active", capacity: "3.5 t", health: 91, fuel: 64, maintenance: 28, driver: "Marcus Chen", route: "Austin Loop 04" },
  { id: "BX-117", name: "CargoBox E-450", plate: "BX-1174", image: truck2, status: "idle", capacity: "7.2 t", health: 88, fuel: 92, maintenance: 40, driver: "Unassigned", route: "Depot 2 — Standby" },
  { id: "TX-052", name: "Titan Hauler X2", plate: "TX-9052", image: truck1, status: "maintenance", capacity: "24 t", health: 62, fuel: 35, maintenance: 86, driver: "Service Bay 3", route: "Brake system overhaul" },
  { id: "VN-231", name: "Metro Courier V9", plate: "VN-2231", image: van1, status: "active", capacity: "3.5 t", health: 94, fuel: 51, maintenance: 18, driver: "Sofia Alvarez", route: "Houston → San Antonio" },
  { id: "BX-129", name: "CargoBox E-450L", plate: "BX-1290", image: truck2, status: "active", capacity: "7.2 t", health: 85, fuel: 44, maintenance: 55, driver: "Derek Okafor", route: "El Paso Corridor" },
];

export interface Driver {
  id: string;
  name: string;
  initials: string;
  safety: number;
  trips: number;
  hours: number;
  status: "on-trip" | "available" | "resting";
  licenseExpiry: string;
}

export const drivers: Driver[] = [
  { id: "D-01", name: "Ava Reynolds", initials: "AR", safety: 98, trips: 342, hours: 6.2, status: "on-trip", licenseExpiry: "2027-03-12" },
  { id: "D-02", name: "Marcus Chen", initials: "MC", safety: 95, trips: 287, hours: 4.8, status: "on-trip", licenseExpiry: "2026-11-02" },
  { id: "D-03", name: "Sofia Alvarez", initials: "SA", safety: 97, trips: 401, hours: 7.1, status: "on-trip", licenseExpiry: "2028-01-19" },
  { id: "D-04", name: "Derek Okafor", initials: "DO", safety: 92, trips: 198, hours: 3.4, status: "on-trip", licenseExpiry: "2026-08-30" },
  { id: "D-05", name: "Lena Fischer", initials: "LF", safety: 99, trips: 456, hours: 0, status: "resting", licenseExpiry: "2027-06-08" },
  { id: "D-06", name: "James Park", initials: "JP", safety: 89, trips: 156, hours: 0, status: "available", licenseExpiry: "2026-09-15" },
];

export interface TripEvent {
  label: string;
  time: string;
  done: boolean;
}

export interface Trip {
  id: string;
  route: string;
  vehicle: string;
  driver: string;
  progress: number;
  eta: string;
  status: "in-transit" | "completed" | "scheduled";
  events: TripEvent[];
}

export const trips: Trip[] = [
  {
    id: "TRP-8841",
    route: "Dallas → Phoenix",
    vehicle: "Titan Hauler X1",
    driver: "Ava Reynolds",
    progress: 68,
    eta: "4h 12m",
    status: "in-transit",
    events: [
      { label: "Trip Created", time: "05:42", done: true },
      { label: "Vehicle Assigned", time: "05:48", done: true },
      { label: "Driver Assigned", time: "05:50", done: true },
      { label: "Trip Started", time: "06:15", done: true },
      { label: "Fuel Logged", time: "09:32", done: true },
      { label: "Trip Completed", time: "—", done: false },
    ],
  },
  {
    id: "TRP-8839",
    route: "Houston → San Antonio",
    vehicle: "Metro Courier V9",
    driver: "Sofia Alvarez",
    progress: 41,
    eta: "2h 05m",
    status: "in-transit",
    events: [
      { label: "Trip Created", time: "07:02", done: true },
      { label: "Vehicle Assigned", time: "07:05", done: true },
      { label: "Driver Assigned", time: "07:06", done: true },
      { label: "Trip Started", time: "07:30", done: true },
      { label: "Fuel Logged", time: "—", done: false },
      { label: "Trip Completed", time: "—", done: false },
    ],
  },
  {
    id: "TRP-8836",
    route: "Austin Loop 04",
    vehicle: "Metro Courier V8",
    driver: "Marcus Chen",
    progress: 100,
    eta: "Delivered",
    status: "completed",
    events: [
      { label: "Trip Created", time: "04:10", done: true },
      { label: "Vehicle Assigned", time: "04:12", done: true },
      { label: "Driver Assigned", time: "04:13", done: true },
      { label: "Trip Started", time: "04:40", done: true },
      { label: "Fuel Logged", time: "06:18", done: true },
      { label: "Trip Completed", time: "08:55", done: true },
    ],
  },
  {
    id: "TRP-8845",
    route: "El Paso Corridor",
    vehicle: "CargoBox E-450L",
    driver: "Derek Okafor",
    progress: 12,
    eta: "7h 40m",
    status: "in-transit",
    events: [
      { label: "Trip Created", time: "08:20", done: true },
      { label: "Vehicle Assigned", time: "08:24", done: true },
      { label: "Driver Assigned", time: "08:25", done: true },
      { label: "Trip Started", time: "09:05", done: true },
      { label: "Fuel Logged", time: "—", done: false },
      { label: "Trip Completed", time: "—", done: false },
    ],
  },
];

export const fuelUsage = [
  { day: "Mon", liters: 420, cost: 588 },
  { day: "Tue", liters: 512, cost: 717 },
  { day: "Wed", liters: 388, cost: 543 },
  { day: "Thu", liters: 604, cost: 846 },
  { day: "Fri", liters: 471, cost: 659 },
  { day: "Sat", liters: 335, cost: 469 },
  { day: "Sun", liters: 298, cost: 417 },
];

export const tripsPerDay = [
  { day: "Mon", trips: 34 },
  { day: "Tue", trips: 41 },
  { day: "Wed", trips: 29 },
  { day: "Thu", trips: 48 },
  { day: "Fri", trips: 44 },
  { day: "Sat", trips: 22 },
  { day: "Sun", trips: 18 },
];

export const vehicleStatusSplit = [
  { name: "Active", value: 4, key: "active" },
  { name: "Idle", value: 1, key: "idle" },
  { name: "Maintenance", value: 1, key: "maintenance" },
];

export const revenueSeries = [
  { month: "Jan", revenue: 182 },
  { month: "Feb", revenue: 204 },
  { month: "Mar", revenue: 231 },
  { month: "Apr", revenue: 218 },
  { month: "May", revenue: 262 },
  { month: "Jun", revenue: 295 },
  { month: "Jul", revenue: 318 },
];

export interface Notification {
  id: string;
  title: string;
  detail: string;
  time: string;
  kind: "warning" | "danger" | "success" | "info";
}

export const notifications: Notification[] = [
  { id: "n1", title: "Maintenance due", detail: "Titan Hauler X2 — brake system service overdue by 2 days.", time: "8m ago", kind: "danger" },
  { id: "n2", title: "License expiring", detail: "Derek Okafor's CDL expires in 49 days. Schedule renewal.", time: "26m ago", kind: "warning" },
  { id: "n3", title: "Load threshold", detail: "CargoBox E-450L approaching 94% capacity on El Paso Corridor.", time: "1h ago", kind: "warning" },
  { id: "n4", title: "Trip completed", detail: "TRP-8836 delivered 14 minutes ahead of schedule.", time: "2h ago", kind: "success" },
  { id: "n5", title: "AI recommendation", detail: "Reroute VN-231 via I-10 W to save an estimated 38 min.", time: "3h ago", kind: "info" },
];

export const copilotAnswers: Record<string, string> = {
  "Which vehicle requires maintenance?":
    "Titan Hauler X2 (TX-052) is flagged critical — brake system overhaul is 86% through its service window and health score has dropped to 62. I've reserved Service Bay 3. CargoBox E-450L should also be scheduled within 9 days.",
  "Which driver has the highest safety score?":
    "Lena Fischer leads the fleet with a 99 safety score across 456 trips — zero harsh-braking events in the last 90 days. Ava Reynolds follows closely at 98.",
  "Show today's summary.":
    "Today at a glance: 42 active vehicles, 128 trips in motion, fleet utilization at 87%. Fuel spend is $2,847 (−6% vs. yesterday) and projected daily revenue is $48.2K. One critical maintenance alert requires attention.",
  "Recommend vehicle for next trip.":
    "For the Dallas → Phoenix load (18t), I recommend CargoBox E-450 (BX-117): 92% fuel, health score 88, currently idle at Depot 2 — 11 minutes from the pickup point. Pairing with James Park (available, 89 safety) minimizes dispatch time.",
};
