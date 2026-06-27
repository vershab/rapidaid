"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, Phone, User } from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn } from "@/components/ui/motion";
import { CardSkeleton } from "@/components/ui/skeleton";
import { ETACard } from "@/components/maps/rapid-aid-map";
import { useAsyncData } from "@/hooks/use-async-data";
import { getCurrentTrip, completeTrip } from "@/services/driver.service";
import { getApiErrorMessage } from "@/lib/api";
import type { Emergency } from "@/types";

const tripTimeline = (trip: Emergency) => [
  { id: "1", title: "Request Accepted", description: "Emergency assigned to you", time: "10:24 AM", status: "completed" as const },
  { id: "2", title: "En Route to Patient", description: trip.location.address, time: "10:28 AM", status: "completed" as const },
  { id: "3", title: "Patient Picked Up", description: trip.symptoms, time: "10:42 AM", status: "completed" as const },
  { id: "4", title: "Transporting to Hospital", description: "Green corridor active", time: "Now", status: "active" as const },
  { id: "5", title: "Hospital Arrival", description: "Hospital destination", time: `~${trip.eta ?? 12} min`, status: "pending" as const },
];

export default function DriverTripPage() {
  const { data: trip, loading, error, retry, refetch } = useAsyncData(
    useCallback(() => getCurrentTrip(), []),
    []
  );
  const [completing, setCompleting] = useState(false);

  async function handleComplete() {
    if (!trip) return;
    setCompleting(true);
    try {
      await completeTrip(trip.id);
      toast.success("Trip marked complete");
      await refetch();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setCompleting(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout role="driver" title="Active Trip" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="driver" title="Active Trip" subtitle="Trip details">
        <ApiErrorState message={error} onRetry={retry} />
      </DashboardLayout>
    );
  }

  if (!trip) {
    return (
      <DashboardLayout role="driver" title="Active Trip" subtitle="No active assignment">
        <Card className="glass-card">
          <CardContent className="py-16 text-center">
            <p className="text-muted-foreground">No active trip. Return to command center to accept requests.</p>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="driver" title="Active Trip" subtitle={`Emergency ${trip.id.toUpperCase()}`}>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <FadeIn>
            <Card className="glass-card border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="capitalize">{trip.type} Emergency</CardTitle>
                  <Badge variant="emergency">{trip.severity}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Patient ID</p>
                      <p className="font-medium">{trip.patientId}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Emergency Hotline</p>
                      <p className="font-medium">108</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:col-span-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Destination</p>
                      <p className="font-medium">{trip.location.address}</p>
                    </div>
                  </div>
                </div>
                {trip.notes && (
                  <div className="rounded-lg bg-warning/10 border border-warning/20 p-3 text-sm">
                    {trip.notes}
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Trip Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Timeline items={tripTimeline(trip)} />
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        <div className="space-y-6">
          <FadeIn delay={0.2}>
            <ETACard eta={trip.eta ?? 12} distance="8.4 km" />
          </FadeIn>

          <FadeIn delay={0.3}>
            <motion.div whileHover={{ scale: 1.02 }}>
              <Card className="glass-card border-primary/20 bg-primary/5">
                <CardContent className="pt-6 space-y-4">
                  <p className="text-sm font-medium">Status: Transporting</p>
                  <Badge variant="medical" className="capitalize">{trip.status.replace("_", " ")}</Badge>
                  <Button variant="medical" className="w-full" onClick={handleComplete} disabled={completing}>
                    {completing ? "Completing..." : "Complete Trip"}
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <a href="/dashboard/driver/navigation">Open Navigation</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </FadeIn>
        </div>
      </div>
    </DashboardLayout>
  );
}
