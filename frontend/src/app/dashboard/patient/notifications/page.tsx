"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  CheckCheck,
  AlertTriangle,
  Info,
  Siren,
  CheckCircle2,
} from "lucide-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";
import { CardSkeleton } from "@/components/ui/skeleton";
import { FadeIn } from "@/components/ui/motion";
import { ApiErrorState } from "@/components/ui/api-state";
import { useAsyncData } from "@/hooks/use-async-data";
import { getNotifications, markAllAsRead, markAsRead } from "@/services/notification.service";
import { getApiErrorMessage } from "@/lib/api";
import type { Notification } from "@/types";
import { cn } from "@/lib/utils";

dayjs.extend(relativeTime);

const TYPE_CONFIG = {
  emergency: { icon: Siren, variant: "emergency" as const, label: "Emergency" },
  warning: { icon: AlertTriangle, variant: "warning" as const, label: "Warning" },
  success: { icon: CheckCircle2, variant: "success" as const, label: "Success" },
  info: { icon: Info, variant: "default" as const, label: "Info" },
};

export default function PatientNotificationsPage() {
  const fetchNotifications = useCallback(() => getNotifications(), []);
  const { data, loading, error, retry, refetch } = useAsyncData(
    fetchNotifications,
    []
  );
  const notifications = data ?? [];
  const [localNotifications, setLocalNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    setLocalNotifications(notifications);
  }, [notifications]);

  const displayNotifications = localNotifications.length ? localNotifications : notifications;
  const unreadCount = displayNotifications.filter((n) => !n.read).length;

  async function handleMarkRead(id: string) {
    try {
      await markAsRead(id);
      setLocalNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  }

  async function handleMarkAllRead() {
    try {
      await markAllAsRead();
      setLocalNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      toast.success("All notifications marked as read");
      await refetch();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  }

  const timelineItems = displayNotifications.map((n, i) => ({
    id: n.id,
    title: n.title,
    description: n.message,
    time: dayjs(n.createdAt).fromNow(),
    status: !n.read
      ? ("active" as const)
      : i === displayNotifications.length - 1
        ? ("completed" as const)
        : ("completed" as const),
  }));

  return (
    <DashboardLayout
      role="patient"
      title="Notifications"
      subtitle="Stay updated on your emergency requests"
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <FadeIn>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Bell className="h-5 w-5 text-primary" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emergency text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </div>
              <div>
                <p className="font-medium">
                  {unreadCount > 0 ? `${unreadCount} unread` : "All caught up"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {displayNotifications.length} total notifications
                </p>
              </div>
            </div>
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={handleMarkAllRead} className="gap-2">
                <CheckCheck className="h-4 w-4" />
                Mark all read
              </Button>
            )}
          </div>
        </FadeIn>

        {loading ? (
          <div className="space-y-4">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : error ? (
          <ApiErrorState message={error} onRetry={retry} />
        ) : (
          <>
            <FadeIn delay={0.1}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Activity Timeline</CardTitle>
                  <CardDescription>Chronological feed of all updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <Timeline items={timelineItems} />
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="space-y-3">
                {displayNotifications.map((notification, i) => {
                  const config = TYPE_CONFIG[notification.type];
                  const Icon = config.icon;
                  return (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Card
                        className={cn(
                          "glass-card transition-all cursor-pointer hover:shadow-md",
                          !notification.read && "border-primary/30 bg-primary/5"
                        )}
                        onClick={() => !notification.read && handleMarkRead(notification.id)}
                      >
                        <CardContent className="flex items-start gap-4 p-4">
                          <div
                            className={cn(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                              notification.type === "emergency" && "bg-emergency/15",
                              notification.type === "warning" && "bg-warning/15",
                              notification.type === "success" && "bg-success/15",
                              notification.type === "info" && "bg-primary/10"
                            )}
                          >
                            <Icon
                              className={cn(
                                "h-5 w-5",
                                notification.type === "emergency" && "text-emergency",
                                notification.type === "warning" && "text-warning",
                                notification.type === "success" && "text-success",
                                notification.type === "info" && "text-primary"
                              )}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="font-medium">{notification.title}</p>
                              <Badge variant={config.variant}>{config.label}</Badge>
                              {!notification.read && (
                                <span className="h-2 w-2 rounded-full bg-primary" />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              {notification.message}
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">
                              {dayjs(notification.createdAt).format("MMM D, YYYY · h:mm A")} ·{" "}
                              {dayjs(notification.createdAt).fromNow()}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </FadeIn>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
