export interface GeoLocation {
  lat: number;
  lng: number;
  address?: string;
}

export interface Trip {
  id: string;
  emergencyId: string;
  driverId: string;
  status: "pending" | "active" | "completed" | "cancelled";
  startLocation?: GeoLocation;
  endLocation?: GeoLocation;
  eta?: number;
  distanceKm?: number;
  startedAt?: string;
  completedAt?: string;
}
