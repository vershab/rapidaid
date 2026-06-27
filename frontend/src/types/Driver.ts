import type { GeoLocation } from "./Trip";

export interface Driver {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  vehicleNumber: string;
  vehicleType: string;
  rating: number;
  isAvailable: boolean;
  location?: GeoLocation;
}

export interface DriverStats {
  todayTrips: number;
  totalTrips: number;
  rating: number;
  avgResponseTime: number;
}
