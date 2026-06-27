"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Shield, Timer, Zap } from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";
import { ApiErrorState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { useAsyncData } from "@/hooks/use-async-data";
import {
  activateGreenCorridor,
  deactivateGreenCorridor,
  getGreenCorridor,
} from "@/services/police.service";
import { getApiErrorMessage } from "@/lib/api";

function buildTimeline(corridor: Awaited<ReturnType<typeof getGreenCorridor>>) {
  return [
    { id: "1", title: "Corridor Requested", description: corridor.emergencyId, time: "Started", status: "completed" as const },
    { id: "2", title: "Route Analysis", description: corridor.route, time: "Analyzed", status: "completed" as const },
    { id: "3", title: "Checkpoints Notified", description: `${corridor.checkpoints} traffic posts alerted`, time: "Notified", status: "completed" as const },
    { id: "4", title: "Corridor Active", description: corridor.clearanceLevel, time: "Now", status: "active" as const },
    { id: "5", title: "Hospital Arrival", description: corridor.etaReduction, time: "Pending", status: "pending" as const },
  ];
}

export default function PoliceCorridorPage() {
  const { data: corridor, loading, error, retry, refetch } = useAsyncData(
    useCallback(() => getGreenCorridor(), []),
    []
  );
  const [toggling, setToggling] = useState(false);

  async function handleToggle() {
    if (!corridor) return;
    setToggling(true);
    try {
      if (corridor.active) {
        await deactivateGreenCorridor();
        toast.success("Green corridor deactivated");
      } else {
        await activateGreenCorridor(corridor.emergencyId);
        toast.success("Green corridor activated");
      }
      await refetch();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setToggling(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout role="police" title="Green Corridor" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error || !corridor) {
    return (
      <DashboardLayout role="police" title="Green Corridor" subtitle="Priority route management">
        <ApiErrorState message={error ?? "Unable to load corridor"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  const active = corridor.active;
  const corridorTimeline = buildTimeline(corridor);

  return (
    <DashboardLayout role="police" title="Green Corridor" subtitle="Priority route management">
      <StaggerContainer className="space-y-6">
        <StaggerItem>
          <motion.div
            className={`rounded-2xl p-8 text-center ${
              active ? "gradient-medical text-white" : "glass-card"
            }`}
            animate={active ? { scale: [1, 1.01, 1] } : {}}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Shield className={`h-16 w-16 mx-auto mb-4 ${active ? "text-white" : "text-medical"}`} />
            <h2 className="text-2xl font-bold mb-2">
              {active ? "Corridor Active" : "No Active Corridor"}
            </h2>
            <p className={`text-sm mb-6 ${active ? "opacity-90" : "text-muted-foreground"}`}>
              {active
                ? `Priority route for ${corridor.emergencyId.toUpperCase()}`
                : "Stand by for corridor activation requests"}
            </p>
            <Button
              variant={active ? "destructive" : "medical"}
              size="lg"
              onClick={handleToggle}
              disabled={toggling}
            >
              <Zap className="h-5 w-5" />
              {toggling ? "Updating..." : active ? "Deactivate Corridor" : "Activate Corridor"}
            </Button>
          </motion.div>
        </StaggerItem>

        {active && (
          <>
            <StaggerItem>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { label: "Clearance Level", value: corridor.clearanceLevel, icon: Shield },
                  { label: "Time Saved", value: corridor.etaReduction, icon: Timer },
                  { label: "Checkpoints", value: String(corridor.checkpoints), icon: CheckCircle },
                ].map((stat) => (
                  <FadeIn key={stat.label}>
                    <Card className="glass-card">
                      <CardContent className="pt-6 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-medical/10 flex items-center justify-center">
                          <stat.icon className="h-6 w-6 text-medical" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">{stat.label}</p>
                          <p className="text-lg font-bold">{stat.value}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </FadeIn>
                ))}
              </div>
            </StaggerItem>

            <StaggerItem>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Route Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium mb-4">{corridor.route}</p>
                  <Badge variant="medical">{corridor.clearanceLevel}</Badge>
                </CardContent>
              </Card>
            </StaggerItem>

            <StaggerItem>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Corridor Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <Timeline items={corridorTimeline} />
                </CardContent>
              </Card>
            </StaggerItem>
          </>
        )}
      </StaggerContainer>
    </DashboardLayout>
  );
}
