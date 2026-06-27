import api from "@/lib/api";
import type { Notification } from "@/types/Notification";

// TODO: Backend route GET /api/notifications not implemented yet
export async function getNotifications(): Promise<Notification[]> {
  const { data } = await api.get<Notification[]>("/notifications");
  return data;
}

// TODO: Backend route PATCH /api/notifications/:id/read not implemented yet
export async function markAsRead(id: string): Promise<Notification> {
  const { data } = await api.patch<Notification>(`/notifications/${id}/read`);
  return data;
}

// TODO: Backend route POST /api/notifications/read-all not implemented yet
export async function markAllAsRead(): Promise<void> {
  await api.post("/notifications/read-all");
}

// TODO: Backend route GET /api/notifications/unread-count not implemented yet
export async function getUnreadCount(): Promise<number> {
  const { data } = await api.get<{ count: number }>("/notifications/unread-count");
  return data.count;
}
