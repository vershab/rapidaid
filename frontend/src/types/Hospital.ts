import type { GeoLocation } from "./Trip";

export interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  beds: { total: number; available: number; icu: number };
  location: GeoLocation;
}

export interface HospitalStats {
  incomingPatients: number;
  icuBeds: { total: number; available: number };
  beds: { total: number; available: number };
  doctors: { total: number; available: number };
  ventilators: { total: number; available: number };
}
