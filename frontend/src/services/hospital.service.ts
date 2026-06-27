import api from "@/lib/api";
import type { Emergency } from "@/types/Emergency";
import type { Hospital, HospitalStats } from "@/types/Hospital";

// TODO: Backend route GET /api/hospital/profile not implemented yet
export async function getHospitalProfile(): Promise<Hospital> {
  const { data } = await api.get<Hospital>("/hospital/profile");
  return data;
}

// TODO: Backend route GET /api/hospital/incoming not implemented yet
export async function getIncomingPatients(): Promise<Emergency[]> {
  const { data } = await api.get<Emergency[]>("/hospital/incoming");
  return data;
}

// TODO: Backend route PATCH /api/hospital/beds not implemented yet
export async function updateBedCapacity(payload: {
  available: number;
  icu: number;
}): Promise<Hospital> {
  const { data } = await api.patch<Hospital>("/hospital/beds", payload);
  return data;
}

// TODO: Backend route GET /api/hospital/queue not implemented yet
export async function getPatientQueue(): Promise<Emergency[]> {
  const { data } = await api.get<Emergency[]>("/hospital/queue");
  return data;
}

// TODO: Backend route GET /api/hospital/stats not implemented yet
export async function getHospitalStats(): Promise<HospitalStats> {
  const { data } = await api.get<HospitalStats>("/hospital/stats");
  return data;
}

// TODO: Backend route POST /api/hospital/admit/:emergencyId not implemented yet
export async function admitPatient(emergencyId: string): Promise<Emergency> {
  const { data } = await api.post<Emergency>(`/hospital/admit/${emergencyId}`);
  return data;
}

// TODO: Backend route GET /api/hospital/recommend/:emergencyId not implemented yet
export async function recommendHospital(emergencyId: string): Promise<Hospital[]> {
  const { data } = await api.get<Hospital[]>(`/hospital/recommend/${emergencyId}`);
  return data;
}

// TODO: Backend route GET /api/hospital/analytics not implemented yet
export async function getHospitalAnalytics(): Promise<{
  admissions: { date: string; count: number }[];
  bedUtilization: { date: string; rate: number }[];
  avgWaitTime: number;
  peakHours: { hour: string; count: number }[];
}> {
  const { data } = await api.get("/hospital/analytics");
  return data;
}
