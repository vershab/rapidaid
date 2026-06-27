"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ChevronLeft, ChevronRight, History } from "lucide-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TableSkeleton } from "@/components/ui/skeleton";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn } from "@/components/ui/motion";
import { useAsyncData } from "@/hooks/use-async-data";
import { EMERGENCY_TYPE_OPTIONS, STATUS_LABELS } from "@/constants/emergency";
import { getEmergencyHistory } from "@/services/emergency.service";
import type { Emergency } from "@/types";

dayjs.extend(relativeTime);

const STATUS_VARIANT: Record<
  string,
  "success" | "emergency" | "warning" | "secondary" | "outline" | "medical"
> = {
  completed: "success",
  cancelled: "secondary",
  en_route: "emergency",
  dispatched: "warning",
  pending: "warning",
  arrived: "medical",
  transporting: "secondary",
};

const SEVERITY_VARIANT: Record<string, "destructive" | "warning" | "secondary" | "outline"> = {
  critical: "destructive",
  high: "destructive",
  medium: "warning",
  low: "secondary",
};

export default function PatientHistoryPage() {
  const [page, setPage] = useState(1);
  const limit = 10;

  const fetchHistory = useCallback(
    () => getEmergencyHistory(page, limit),
    [page]
  );

  const { data, loading, error, retry } = useAsyncData(fetchHistory, [page]);

  const emergencies = data?.data ?? [];
  const total = data?.total ?? 0;

  function getTypeLabel(type: string) {
    return EMERGENCY_TYPE_OPTIONS.find((t) => t.value === type)?.label ?? type;
  }

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <DashboardLayout
      role="patient"
      title="Emergency History"
      subtitle="Past requests and outcomes"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <FadeIn>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <History className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">{total} total emergencies</p>
              <p className="text-sm text-muted-foreground">Complete record of your SOS requests</p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          {error ? (
            <ApiErrorState message={error} onRetry={retry} />
          ) : (
            <Card className="glass-card overflow-hidden">
              <CardHeader>
                <CardTitle>Request Log</CardTitle>
                <CardDescription>All emergency requests and their resolution status</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                {loading ? (
                  <div className="p-6">
                    <TableSkeleton rows={4} />
                  </div>
                ) : emergencies.length === 0 ? (
                  <div className="flex flex-col items-center py-16 text-center">
                    <History className="h-12 w-12 text-muted-foreground/40 mb-4" />
                    <p className="font-medium">No emergency history</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Your past requests will appear here
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border bg-muted/30">
                          <th className="px-6 py-3 text-left font-medium text-muted-foreground">Date</th>
                          <th className="px-6 py-3 text-left font-medium text-muted-foreground">Type</th>
                          <th className="px-6 py-3 text-left font-medium text-muted-foreground">Location</th>
                          <th className="px-6 py-3 text-left font-medium text-muted-foreground">Severity</th>
                          <th className="px-6 py-3 text-left font-medium text-muted-foreground">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {emergencies.map((emergency: Emergency, i: number) => (
                          <motion.tr
                            key={emergency.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="border-b border-border/50 hover:bg-muted/20 transition-colors"
                          >
                            <td className="px-6 py-4">
                              <div>
                                <p className="font-medium">
                                  {dayjs(emergency.createdAt).format("MMM D, YYYY")}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {dayjs(emergency.createdAt).fromNow()}
                                </p>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="font-medium">{getTypeLabel(emergency.type)}</span>
                              {emergency.symptoms && (
                                <p className="text-xs text-muted-foreground mt-0.5 max-w-[180px] truncate">
                                  {emergency.symptoms}
                                </p>
                              )}
                            </td>
                            <td className="px-6 py-4">
                              <span className="flex items-center gap-1 text-muted-foreground">
                                <MapPin className="h-3.5 w-3.5 shrink-0" />
                                <span className="max-w-[160px] truncate">
                                  {emergency.location.address ?? "Unknown"}
                                </span>
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <Badge variant={SEVERITY_VARIANT[emergency.severity] ?? "outline"}>
                                {emergency.severity}
                              </Badge>
                            </td>
                            <td className="px-6 py-4">
                              <Badge variant={STATUS_VARIANT[emergency.status] ?? "outline"}>
                                {STATUS_LABELS[emergency.status]}
                              </Badge>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {!loading && !error && totalPages > 1 && (
                  <div className="flex items-center justify-between border-t border-border px-6 py-4">
                    <p className="text-sm text-muted-foreground">
                      Page {page} of {totalPages}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </FadeIn>
      </div>
    </DashboardLayout>
  );
}
