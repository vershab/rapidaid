import api from "@/lib/api";
import type { Driver, DriverStats } from "@/types/Driver";
import type { Emergency } from "@/types/Emergency";
import type { GeoLocation } from "@/types/Trip";

// TODO: Backend route GET /api/driver/profile not implemented yet
export async function getDriverProfile(): Promise<Driver> {
  const { data } = await api.get<Driver>("/driver/profile");
  return data;
}

// TODO: Backend route PATCH /api/driver/availability not implemented yet
export async function setAvailability(available: boolean): Promise<Driver> {
  const { data } = await api.patch<Driver>("/driver/availability", { available });
  return data;
}

// TODO: Backend route GET /api/driver/incoming not implemented yet
export async function getIncomingRequests(): Promise<Emergency[]> {
  const { data } = await api.get<Emergency[]>("/driver/incoming");
  return data;
}

// TODO: Backend route POST /api/driver/accept/:emergencyId not implemented yet
export async function acceptRequest(emergencyId: string): Promise<Emergency> {
  const { data } = await api.post<Emergency>(`/driver/accept/${emergencyId}`);
  return data;
}

// TODO: Backend route POST /api/driver/reject/:emergencyId not implemented yet
export async function rejectRequest(emergencyId: string): Promise<void> {
  await api.post(`/driver/reject/${emergencyId}`);
}

// TODO: Backend route POST /api/driver/location not implemented yet
export async function updateLocation(location: GeoLocation): Promise<void> {
  await api.post("/driver/location", location);
}

// TODO: Backend route GET /api/driver/current-trip not implemented yet
export async function getCurrentTrip(): Promise<Emergency | null> {
  const { data } = await api.get<Emergency | null>("/driver/current-trip");
  return data;
}

// TODO: Backend route GET /api/driver/stats not implemented yet
export async function getDriverStats(): Promise<DriverStats> {
  const { data } = await api.get<DriverStats>("/driver/stats");
  return data;
}

// TODO: Backend route POST /api/driver/complete/:emergencyId not implemented yet
export async function completeTrip(emergencyId: string): Promise<Emergency> {
  const { data } = await api.post<Emergency>(`/driver/complete/${emergencyId}`);
  return data;
}

// TODO: Backend route GET /api/driver/performance not implemented yet
export async function getPerformanceChart(): Promise<
  { date: string; trips: number; rating: number; responseTime: number }[]
> {
  const { data } = await api.get("/driver/performance");
  return data;
}
