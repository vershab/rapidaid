import type { GeoLocation } from "./Trip";

export type EmergencyType =
  | "cardiac"
  | "accident"
  | "stroke"
  | "breathing"
  | "trauma"
  | "other";

export type EmergencyStatus =
  | "pending"
  | "dispatched"
  | "en_route"
  | "arrived"
  | "transporting"
  | "completed"
  | "cancelled";

export type EmergencySeverity = "low" | "medium" | "high" | "critical";

export interface Emergency {
  id: string;
  type: EmergencyType;
  status: EmergencyStatus;
  severity: EmergencySeverity;
  location: GeoLocation;
  symptoms?: string;
  notes?: string;
  patientId: string;
  driverId?: string;
  hospitalId?: string;
  eta?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEmergencyPayload {
  type: EmergencyType;
  location: GeoLocation;
  symptoms?: string;
  notes?: string;
}

export interface TrackEmergencyResponse {
  emergency: Emergency;
  driverLocation?: GeoLocation;
  eta?: number;
}
