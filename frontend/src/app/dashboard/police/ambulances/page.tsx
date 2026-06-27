"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Truck } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApiErrorState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { useAsyncData } from "@/hooks/use-async-data";
import { getAmbulances } from "@/services/police.service";

type Ambulance = Awaited<ReturnType<typeof getAmbulances>>[number];

const statusVariant = {
  available: "success" as const,
  busy: "warning" as const,
  offline: "secondary" as const,
};

export default function PoliceAmbulancesPage() {
  const { data, loading, error, retry } = useAsyncData(
    useCallback(() => getAmbulances(), []),
    []
  );
  const ambulances = data ?? [];

  const active = ambulances.filter((a) => a.status === "busy");
  const available = ambulances.filter((a) => a.status === "available");

  function AmbulanceGrid({ items }: { items: Ambulance[] }) {
    if (items.length === 0) {
      return <p className="text-sm text-muted-foreground py-8 text-center">No ambulances in this category</p>;
    }

    return (
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((amb, index) => (
          <FadeIn key={amb.id} delay={index * 0.06}>
            <motion.div whileHover={{ scale: 1.02 }}>
              <Card className="glass-card overflow-hidden">
                <div
                  className={`h-1 ${
                    amb.status === "available"
                      ? "bg-success"
                      : amb.status === "busy"
                        ? "gradient-medical"
                        : "bg-muted"
                  }`}
                />
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Truck className="h-4 w-4" />
                      {amb.vehicleNumber}
                    </CardTitle>
                    <Badge variant={statusVariant[amb.status] ?? "secondary"}>
                      {amb.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="font-medium">{amb.driverName}</p>
                  {amb.location && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {amb.location.lat.toFixed(2)}, {amb.location.lng.toFixed(2)}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    Contact driver
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    );
  }

  if (loading) {
    return (
      <DashboardLayout role="police" title="Active Ambulances" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="police" title="Active Ambulances" subtitle="Unit tracking">
        <ApiErrorState message={error} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="police" title="Active Ambulances" subtitle={`${ambulances.length} units tracked`}>
      <StaggerContainer>
        <StaggerItem>
          <Tabs defaultValue="active">
            <TabsList>
              <TabsTrigger value="active">Active ({active.length})</TabsTrigger>
              <TabsTrigger value="available">Available ({available.length})</TabsTrigger>
              <TabsTrigger value="all">All ({ambulances.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="active" className="mt-4">
              <AmbulanceGrid items={active} />
            </TabsContent>
            <TabsContent value="available" className="mt-4">
              <AmbulanceGrid items={available} />
            </TabsContent>
            <TabsContent value="all" className="mt-4">
              <AmbulanceGrid items={ambulances} />
            </TabsContent>
          </Tabs>
        </StaggerItem>
      </StaggerContainer>
    </DashboardLayout>
  );
}
