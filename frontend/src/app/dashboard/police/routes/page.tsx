"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { MapPin, Route, Shield } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { RapidAidMap } from "@/components/maps/rapid-aid-map";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApiErrorState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { FadeIn } from "@/components/ui/motion";
import { useAsyncData } from "@/hooks/use-async-data";
import { getActiveEmergencies, getGreenCorridor, getPriorityRoutes } from "@/services/police.service";

const defaultRoute = [
  { lat: 28.5355, lng: 77.391 },
  { lat: 28.548, lng: 77.35 },
  { lat: 28.56, lng: 77.31 },
  { lat: 28.5244, lng: 77.2895 },
];

export default function PoliceRoutesPage() {
  const fetchData = useCallback(async () => {
    const [emergencies, corridor, routes] = await Promise.all([
      getActiveEmergencies(),
      getGreenCorridor(),
      getPriorityRoutes(),
    ]);
    return { emergencies, corridor, routes };
  }, []);

  const { data, loading, error, retry } = useAsyncData(fetchData, []);

  if (loading) {
    return (
      <DashboardLayout role="police" title="Emergency Routes" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout role="police" title="Emergency Routes" subtitle="Live corridor mapping">
        <ApiErrorState message={error ?? "Unable to load routes"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  const { emergencies, corridor, routes } = data;
  const activeRoutes = emergencies.filter(
    (e) => ["en_route", "transporting", "dispatched"].includes(e.status)
  );

  const corridorRoute = defaultRoute;
  const markers = [
    { id: "start", position: corridorRoute[0], type: "patient" as const, label: "Origin" },
    { id: "mid", position: corridorRoute[2], type: "driver" as const, label: "Ambulance" },
    { id: "end", position: corridorRoute[3], type: "hospital" as const, label: "Hospital" },
  ];

  return (
    <DashboardLayout role="police" title="Emergency Routes" subtitle="Live corridor mapping">
      <div className="grid gap-6 lg:grid-cols-3 h-[calc(100vh-12rem)]">
        <div className="lg:col-span-2 min-h-[450px]">
          <FadeIn className="h-full">
            <RapidAidMap
              center={corridorRoute[1]}
              zoom={11}
              markers={markers}
              route={corridorRoute}
              className="h-full min-h-[450px]"
            />
          </FadeIn>
        </div>

        <div className="space-y-4 overflow-y-auto">
          <FadeIn delay={0.1}>
            <Card className={`glass-card ${corridor.active ? "border-medical/30" : ""}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Shield className="h-4 w-4 text-medical" />
                  {corridor.active ? "Active Green Corridor" : "Green Corridor"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {corridor.active ? (
                  <>
                    <p className="text-sm font-medium">{corridor.route}</p>
                    <Badge variant="medical">{corridor.clearanceLevel}</Badge>
                    <p className="text-xs text-muted-foreground">
                      {corridor.checkpoints} checkpoints · {corridor.etaReduction} faster
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">No active corridor</p>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          {routes.length > 0 && (
            <FadeIn delay={0.15}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-base">Priority Routes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {routes.map((route) => (
                    <div key={route.emergencyId} className="p-3 rounded-lg bg-muted/50 text-sm">
                      <p className="font-medium">{route.route}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {route.clearanceLevel} · {route.checkpoints} checkpoints
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </FadeIn>
          )}

          <FadeIn delay={0.2}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Route className="h-4 w-4" />
                  Active Routes ({activeRoutes.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activeRoutes.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No active routes</p>
                ) : (
                  activeRoutes.map((route, index) => (
                    <motion.div
                      key={route.id}
                      className="p-3 rounded-lg bg-muted/50"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                      whileHover={{ x: 4 }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-sm capitalize">{route.type}</p>
                        <Badge variant="emergency">{route.severity}</Badge>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {route.location.address}
                      </div>
                      {route.eta && (
                        <p className="text-xs text-primary mt-1">ETA: {route.eta} min</p>
                      )}
                    </motion.div>
                  ))
                )}
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </DashboardLayout>
  );
}
