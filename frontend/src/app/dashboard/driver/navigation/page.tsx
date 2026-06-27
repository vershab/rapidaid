"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { Navigation, Route, Timer } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { RapidAidMap, ETACard } from "@/components/maps/rapid-aid-map";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn } from "@/components/ui/motion";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { getCurrentTrip } from "@/services/driver.service";

export default function DriverNavigationPage() {
  const { data: trip, loading, error, retry } = useAsyncData(
    useCallback(() => getCurrentTrip(), []),
    []
  );

  const routePoints = trip
    ? [
        { lat: trip.location.lat - 0.02, lng: trip.location.lng - 0.02 },
        { lat: trip.location.lat - 0.01, lng: trip.location.lng - 0.01 },
        { lat: trip.location.lat, lng: trip.location.lng },
        { lat: trip.location.lat + 0.01, lng: trip.location.lng + 0.01 },
      ]
    : [];

  const markers = trip
    ? [
        { id: "driver", position: routePoints[0], type: "driver" as const, label: "You" },
        { id: "patient", position: routePoints[1], type: "patient" as const, label: "Pickup" },
        { id: "hospital", position: routePoints[3], type: "hospital" as const, label: "Hospital" },
      ]
    : [];

  if (loading) {
    return (
      <DashboardLayout role="driver" title="Navigation" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="driver" title="Navigation" subtitle="Live route guidance">
        <ApiErrorState message={error} onRetry={retry} />
      </DashboardLayout>
    );
  }

  if (!trip) {
    return (
      <DashboardLayout role="driver" title="Navigation" subtitle="No active trip">
        <Card className="glass-card">
          <CardContent className="py-16 text-center text-muted-foreground">
            No active trip to navigate. Accept a request from the command center.
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="driver" title="Navigation" subtitle="Live route guidance">
      <div className="grid gap-6 lg:grid-cols-3 h-[calc(100vh-12rem)]">
        <div className="lg:col-span-2 min-h-[400px]">
          <FadeIn className="h-full">
            <RapidAidMap
              center={routePoints[0]}
              zoom={12}
              markers={markers}
              route={routePoints}
              className="h-full min-h-[400px]"
            />
          </FadeIn>
        </div>

        <div className="space-y-4 overflow-y-auto">
          <FadeIn delay={0.1}>
            <ETACard eta={trip.eta ?? 12} distance="8.4 km" />
          </FadeIn>

          <FadeIn delay={0.2}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Route className="h-4 w-4" />
                  Route Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Destination</span>
                  <span className="font-medium truncate max-w-[160px]">{trip.location.address}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Severity</span>
                  <Badge variant="emergency">{trip.severity}</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant="medical" className="capitalize">{trip.status.replace("_", " ")}</Badge>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.3}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Timer className="h-4 w-4" />
                  Turn-by-Turn
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { step: 1, instruction: "Head toward pickup location", distance: "1.2 km" },
                  { step: 2, instruction: "Proceed to patient", distance: "4.8 km" },
                  { step: 3, instruction: "Transport to hospital", distance: "2.4 km" },
                ].map((item) => (
                  <motion.div
                    key={item.step}
                    className="flex gap-3 p-3 rounded-lg bg-muted/50"
                    whileHover={{ x: 4 }}
                  >
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {item.step}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{item.instruction}</p>
                      <p className="text-xs text-muted-foreground">{item.distance}</p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </FadeIn>

          <Button variant="emergency" size="lg" className="w-full">
            <Navigation className="h-5 w-5" />
            Start Voice Navigation
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
