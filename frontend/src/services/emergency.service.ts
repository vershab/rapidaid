import api from "@/lib/api";
import type {
  CreateEmergencyPayload,
  Emergency,
  TrackEmergencyResponse,
} from "@/types/Emergency";
import type { PaginatedResponse } from "@/types/User";

// TODO: Backend route POST /api/emergencies not implemented yet
export async function createEmergency(payload: CreateEmergencyPayload): Promise<Emergency> {
  const { data } = await api.post<Emergency>("/emergencies", payload);
  return data;
}

// TODO: Backend route GET /api/emergencies/:id not implemented yet
export async function getEmergency(id: string): Promise<Emergency> {
  const { data } = await api.get<Emergency>(`/emergencies/${id}`);
  return data;
}

// TODO: Backend route GET /api/emergencies/active not implemented yet
export async function getActiveEmergency(): Promise<Emergency | null> {
  const { data } = await api.get<Emergency | null>("/emergencies/active");
  return data;
}

// TODO: Backend route PATCH /api/emergencies/:id/cancel not implemented yet
export async function cancelEmergency(id: string): Promise<Emergency> {
  const { data } = await api.patch<Emergency>(`/emergencies/${id}/cancel`);
  return data;
}

// TODO: Backend route GET /api/emergencies/history not implemented yet
export async function getEmergencyHistory(
  page = 1,
  limit = 10
): Promise<PaginatedResponse<Emergency>> {
  const { data } = await api.get<PaginatedResponse<Emergency>>("/emergencies/history", {
    params: { page, limit },
  });
  return data;
}

// TODO: Backend route GET /api/emergencies/:id/track not implemented yet
export async function trackEmergency(id: string): Promise<TrackEmergencyResponse> {
  const { data } = await api.get<TrackEmergencyResponse>(`/emergencies/${id}/track`);
  return data;
}

// TODO: Backend route POST /api/emergencies/:id/assign not implemented yet
export async function assignAmbulance(emergencyId: string): Promise<Emergency> {
  const { data } = await api.post<Emergency>(`/emergencies/${emergencyId}/assign`);
  return data;
}
