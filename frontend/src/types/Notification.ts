export type NotificationType = "info" | "warning" | "emergency" | "success";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  createdAt: string;
}
