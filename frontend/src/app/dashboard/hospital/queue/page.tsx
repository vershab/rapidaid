"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowUpDown } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn } from "@/components/ui/motion";
import { TableSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { getPatientQueue } from "@/services/hospital.service";
import type { Emergency } from "@/types";

export default function HospitalQueuePage() {
  const { data, loading, error, retry } = useAsyncData(
    useCallback(() => getPatientQueue(), []),
    []
  );
  const queue = data ?? [];

  const arrived = queue.filter((p) => p.status === "arrived");
  const enRoute = queue.filter((p) => p.status === "transporting" || p.status === "en_route");

  function QueueList({ items }: { items: Emergency[] }) {
    if (items.length === 0) {
      return <p className="text-sm text-muted-foreground py-8 text-center">No patients in this queue</p>;
    }
    return (
      <div className="space-y-2">
        {items.map((patient, index) => (
          <motion.div
            key={patient.id}
            className="flex items-center gap-4 p-4 rounded-xl glass-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ x: 4 }}
          >
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
              {index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium capitalize">{patient.type}</p>
                <Badge variant="emergency">{patient.severity}</Badge>
              </div>
              <p className="text-sm text-muted-foreground truncate">{patient.symptoms}</p>
            </div>
            <Badge variant="outline" className="capitalize shrink-0">
              {patient.status.replace("_", " ")}
            </Badge>
          </motion.div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="hospital" title="Patient Queue" subtitle="Triage and admission order">
        <ApiErrorState message={error} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="hospital" title="Patient Queue" subtitle="Triage and admission order">
      <FadeIn>
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All ({queue.length})</TabsTrigger>
            <TabsTrigger value="arrived">Arrived ({arrived.length})</TabsTrigger>
            <TabsTrigger value="enroute">En Route ({enRoute.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="mt-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <ArrowUpDown className="h-4 w-4" />
                  Priority Queue
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? <TableSkeleton rows={3} /> : <QueueList items={queue} />}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="arrived" className="mt-4">
            <Card className="glass-card">
              <CardContent className="pt-6">
                {loading ? <TableSkeleton rows={2} /> : <QueueList items={arrived} />}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="enroute" className="mt-4">
            <Card className="glass-card">
              <CardContent className="pt-6">
                {loading ? <TableSkeleton rows={2} /> : <QueueList items={enRoute} />}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </FadeIn>
    </DashboardLayout>
  );
}
