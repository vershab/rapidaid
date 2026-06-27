import api from "@/lib/api";
import type { GeoLocation } from "@/types/Trip";

// TODO: Backend route GET /api/maps/route not implemented yet
export async function getRoute(
  origin: GeoLocation,
  destination: GeoLocation
): Promise<{ polyline: string; distanceKm: number; durationMinutes: number }> {
  const { data } = await api.get("/maps/route", {
    params: {
      originLat: origin.lat,
      originLng: origin.lng,
      destLat: destination.lat,
      destLng: destination.lng,
    },
  });
  return data;
}

// TODO: Backend route GET /api/maps/hospitals not implemented yet
export async function getNearbyHospitals(location: GeoLocation): Promise<
  { id: string; name: string; location: GeoLocation; distanceKm: number }[]
> {
  const { data } = await api.get("/maps/hospitals", {
    params: { lat: location.lat, lng: location.lng },
  });
  return data;
}

// TODO: Backend route GET /api/maps/ambulances not implemented yet
export async function getNearbyAmbulances(location: GeoLocation): Promise<
  { id: string; vehicleNumber: string; location: GeoLocation; etaMinutes: number }[]
> {
  const { data } = await api.get("/maps/ambulances", {
    params: { lat: location.lat, lng: location.lng },
  });
  return data;
}

// TODO: Backend route GET /api/maps/traffic not implemented yet
export async function getTrafficConditions(routeId: string): Promise<{
  level: "low" | "medium" | "high";
  delayMinutes: number;
}> {
  const { data } = await api.get(`/maps/traffic/${routeId}`);
  return data;
}
