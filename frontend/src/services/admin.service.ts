import api from "@/lib/api";
import type { AdminAnalytics, DashboardStats } from "@/types/Analytics";
import type { Emergency } from "@/types/Emergency";
import type { PaginatedResponse, User } from "@/types/User";

// TODO: Backend route GET /api/admin/dashboard not implemented yet
export async function getDashboard(): Promise<DashboardStats> {
  const { data } = await api.get<DashboardStats>("/admin/dashboard");
  return data;
}

// TODO: Backend route GET /api/admin/users not implemented yet
export async function getUsers(
  page = 1,
  limit = 10,
  role?: string
): Promise<PaginatedResponse<User>> {
  const { data } = await api.get<PaginatedResponse<User>>("/admin/users", {
    params: { page, limit, role },
  });
  return data;
}

// TODO: Backend route GET /api/admin/emergencies not implemented yet
export async function getAllEmergencies(
  page = 1,
  limit = 10
): Promise<PaginatedResponse<Emergency>> {
  const { data } = await api.get<PaginatedResponse<Emergency>>("/admin/emergencies", {
    params: { page, limit },
  });
  return data;
}

// TODO: Backend route GET /api/admin/analytics not implemented yet
export async function getAnalytics(period = "7d"): Promise<AdminAnalytics> {
  const { data } = await api.get<AdminAnalytics>("/admin/analytics", { params: { period } });
  return data;
}

// TODO: Backend route GET /api/admin/reports not implemented yet
export async function getReports(type: string): Promise<{ url: string }> {
  const { data } = await api.get<{ url: string }>("/admin/reports", { params: { type } });
  return data;
}

// TODO: Backend route PATCH /api/admin/users/:userId not implemented yet
export async function updateUserStatus(userId: string, active: boolean): Promise<User> {
  const { data } = await api.patch<User>(`/admin/users/${userId}`, { active });
  return data;
}
