"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bell, CheckCheck, Shield } from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn } from "@/components/ui/motion";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { getNotifications, markAsRead, markAllAsRead } from "@/services/notification.service";
import { getApiErrorMessage } from "@/lib/api";
import type { Notification } from "@/types";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

const typeVariant = {
  info: "secondary" as const,
  warning: "warning" as const,
  emergency: "emergency" as const,
  success: "success" as const,
};

export default function PoliceNotificationsPage() {
  const { data, loading, error, retry, refetch } = useAsyncData(
    useCallback(() => getNotifications(), []),
    []
  );
  const fetched = data ?? [];
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    setNotifications(fetched);
  }, [fetched]);

  async function handleMarkRead(id: string) {
    try {
      await markAsRead(id);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  }

  async function handleMarkAllRead() {
    try {
      await markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      await refetch();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  }

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <DashboardLayout role="police" title="Notifications" subtitle={`${unread} operational alerts`}>
      <div className="flex justify-end mb-4">
        <Button variant="outline" size="sm" onClick={handleMarkAllRead} disabled={unread === 0}>
          <CheckCheck className="h-4 w-4" />
          Mark all read
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <ApiErrorState message={error} onRetry={retry} />
      ) : (
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-12">No notifications</p>
          ) : (
            notifications.map((notification, index) => (
              <FadeIn key={notification.id} delay={index * 0.05}>
                <motion.div whileHover={{ scale: 1.01 }}>
                  <Card
                    className={`glass-card cursor-pointer ${
                      !notification.read
                        ? notification.type === "emergency"
                          ? "border-emergency/30 bg-emergency/5"
                          : "border-primary/30 bg-primary/5"
                        : ""
                    }`}
                    onClick={() => !notification.read && handleMarkRead(notification.id)}
                  >
                    <CardContent className="p-4 flex gap-4">
                      <div
                        className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                          notification.type === "emergency" ? "gradient-emergency" : "bg-primary/10"
                        }`}
                      >
                        {notification.type === "warning" ? (
                          <Shield className="h-5 w-5 text-primary" />
                        ) : (
                          <Bell className={`h-5 w-5 ${notification.type === "emergency" ? "text-white" : "text-primary"}`} />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-medium text-sm">{notification.title}</p>
                          <Badge variant={typeVariant[notification.type]}>{notification.type}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {dayjs(notification.createdAt).fromNow()}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </FadeIn>
            ))
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
