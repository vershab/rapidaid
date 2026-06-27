import api from "@/lib/api";
import type { Emergency } from "@/types/Emergency";
import type { Trip } from "@/types/Trip";

// TODO: Backend route GET /api/trips/:id not implemented yet
export async function getTrip(id: string): Promise<Trip> {
  const { data } = await api.get<Trip>(`/trips/${id}`);
  return data;
}

// TODO: Backend route GET /api/trips/active not implemented yet
export async function getActiveTrip(): Promise<Trip | null> {
  const { data } = await api.get<Trip | null>("/trips/active");
  return data;
}

// TODO: Backend route POST /api/trips/:id/start not implemented yet
export async function startTrip(tripId: string): Promise<Trip> {
  const { data } = await api.post<Trip>(`/trips/${tripId}/start`);
  return data;
}

// TODO: Backend route POST /api/trips/:id/complete not implemented yet
export async function completeTrip(tripId: string): Promise<Trip> {
  const { data } = await api.post<Trip>(`/trips/${tripId}/complete`);
  return data;
}

// TODO: Backend route GET /api/trips/emergency/:emergencyId not implemented yet
export async function getTripByEmergency(emergencyId: string): Promise<Trip | null> {
  const { data } = await api.get<Trip | null>(`/trips/emergency/${emergencyId}`);
  return data;
}

// Re-export driver trip helpers until dedicated trip routes exist
export { getCurrentTrip, completeTrip as completeDriverTrip } from "./driver.service";
export type { Emergency };
