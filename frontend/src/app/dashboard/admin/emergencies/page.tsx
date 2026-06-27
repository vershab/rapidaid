"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ApiErrorState } from "@/components/ui/api-state";
import { TableSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { getAllEmergencies } from "@/services/admin.service";

export default function AdminEmergenciesPage() {
  const { data, loading, error, retry } = useAsyncData(
    useCallback(() => getAllEmergencies(), []),
    []
  );

  const emergencies = data?.data ?? [];

  if (loading) {
    return (
      <DashboardLayout role="admin" title="Emergencies" subtitle="Loading...">
        <TableSkeleton rows={6} />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="admin" title="Emergencies" subtitle="All emergency incidents">
        <ApiErrorState message={error} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="admin" title="Emergencies" subtitle="All emergency incidents">
      <Card>
        <CardHeader><CardTitle className="text-base">Emergency Log</CardTitle></CardHeader>
        <CardContent>
          {emergencies.length === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">No emergencies found</p>
          ) : (
            <div className="space-y-3">
              {emergencies.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/20 transition-colors"
                >
                  <div>
                    <p className="font-medium capitalize">{e.type} Emergency</p>
                    <p className="text-xs text-muted-foreground mt-1">ID: {e.id} · Patient: {e.patientId}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={e.severity === "critical" ? "emergency" : "warning"}>{e.severity}</Badge>
                    <Badge variant="outline">{e.status}</Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
