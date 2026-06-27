import api from "@/lib/api";
import type { AdminAnalytics, HospitalAnalytics } from "@/types/Analytics";

export { getAnalytics as getAdminAnalytics } from "./admin.service";
export { getHospitalAnalytics } from "./hospital.service";

// TODO: Backend route GET /api/analytics/patient not implemented yet
export async function getPatientAnalytics(): Promise<{
  responseTrend: { month: string; minutes: number }[];
  typeDistribution: { type: string; count: number }[];
  totalEmergencies: number;
  avgResponseTime: number;
}> {
  const { data } = await api.get("/analytics/patient");
  return data;
}

// TODO: Backend route GET /api/analytics/driver not implemented yet
export async function getDriverAnalytics(): Promise<{
  performanceChart: { date: string; trips: number; rating: number; responseTime: number }[];
  stats: { todayTrips: number; totalTrips: number; rating: number; avgResponseTime: number };
}> {
  const { data } = await api.get("/analytics/driver");
  return data;
}

export type { AdminAnalytics, HospitalAnalytics };
