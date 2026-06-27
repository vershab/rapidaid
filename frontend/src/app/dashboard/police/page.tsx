"use client";

import { useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Radio, Shield, Siren, Truck } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ApiErrorState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { useAsyncData } from "@/hooks/use-async-data";
import { getActiveEmergencies, getAmbulances, getGreenCorridor } from "@/services/police.service";

export default function PoliceDashboardPage() {
  const fetchData = useCallback(async () => {
    const [emergencies, ambulances, corridor] = await Promise.all([
      getActiveEmergencies(),
      getAmbulances(),
      getGreenCorridor(),
    ]);
    return { emergencies, ambulances, corridor };
  }, []);

  const { data, loading, error, retry } = useAsyncData(fetchData, []);

  if (loading) {
    return (
      <DashboardLayout role="police" title="Monitoring Center" subtitle="Loading...">
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout role="police" title="Monitoring Center" subtitle="Live emergency operations">
        <ApiErrorState message={error ?? "Unable to load monitoring data"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  const { emergencies, ambulances, corridor } = data;
  const activeEmergencies = emergencies.filter(
    (e) => !["completed", "cancelled"].includes(e.status)
  );
  const activeAmbulances = ambulances.filter((a) => a.status === "busy");

  return (
    <DashboardLayout role="police" title="Monitoring Center" subtitle="Live emergency operations">
      <StaggerContainer className="space-y-6">
        <StaggerItem>
          <div className="grid gap-4 md:grid-cols-3">
            <motion.div className="glass-card rounded-xl p-6 gradient-emergency text-white" whileHover={{ scale: 1.02 }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Active Emergencies</p>
                  <p className="text-4xl font-bold">
                    <AnimatedCounter value={activeEmergencies.length} className="text-white" />
                  </p>
                </div>
                <Siren className="h-10 w-10 opacity-80" />
              </div>
            </motion.div>
            <motion.div className="glass-card rounded-xl p-6" whileHover={{ scale: 1.02 }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Ambulances</p>
                  <p className="text-4xl font-bold text-primary">
                    <AnimatedCounter value={activeAmbulances.length} />
                  </p>
                </div>
                <Truck className="h-10 w-10 text-primary opacity-80" />
              </div>
            </motion.div>
            <motion.div className="glass-card rounded-xl p-6 border-medical/30 bg-medical/5" whileHover={{ scale: 1.02 }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Green Corridors</p>
                  <p className="text-4xl font-bold text-medical">
                    <AnimatedCounter value={corridor.active ? 1 : 0} />
                  </p>
                </div>
                <Shield className="h-10 w-10 text-medical opacity-80" />
              </div>
            </motion.div>
          </div>
        </StaggerItem>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <StaggerItem>
              <Card className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Radio className="h-5 w-5 text-emergency animate-pulse" />
                    Emergency List
                  </CardTitle>
                  <Badge variant="emergency">{activeEmergencies.length} LIVE</Badge>
                </CardHeader>
                <CardContent className="space-y-3 max-h-[400px] overflow-y-auto">
                  {activeEmergencies.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-8 text-center">No active emergencies</p>
                  ) : (
                    activeEmergencies.map((emergency, index) => (
                      <FadeIn key={emergency.id} delay={index * 0.05}>
                        <motion.div
                          className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border border-border/50"
                          whileHover={{ x: 4, borderColor: "var(--emergency)" }}
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-3 w-3 rounded-full bg-emergency animate-pulse" />
                            <div>
                              <p className="font-medium text-sm capitalize">
                                {emergency.type} — {emergency.id.toUpperCase()}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {emergency.location.address}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="emergency">{emergency.severity}</Badge>
                            <Badge variant="outline" className="capitalize">
                              {emergency.status.replace("_", " ")}
                            </Badge>
                          </div>
                        </motion.div>
                      </FadeIn>
                    ))
                  )}
                </CardContent>
              </Card>
            </StaggerItem>

            <StaggerItem>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    Active Ambulances
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {activeAmbulances.map((amb) => (
                      <div key={amb.id} className="p-4 rounded-xl glass-card space-y-2">
                        <div className="flex justify-between">
                          <p className="font-medium text-sm">{amb.driverName}</p>
                          <Badge variant="medical" className="capitalize">{amb.status}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{amb.vehicleNumber}</p>
                      </div>
                    ))}
                  </div>
                  <Button asChild variant="outline" className="w-full mt-4">
                    <Link href="/dashboard/police/ambulances">View All Ambulances</Link>
                  </Button>
                </CardContent>
              </Card>
            </StaggerItem>
          </div>

          <StaggerItem>
            {corridor.active ? (
              <motion.div
                className="glass-card rounded-xl overflow-hidden border-2 border-medical/40"
                animate={{ boxShadow: ["0 0 0 0 rgba(16,185,129,0.4)", "0 0 0 8px rgba(16,185,129,0)", "0 0 0 0 rgba(16,185,129,0.4)"] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="gradient-medical p-4 text-white">
                  <div className="flex items-center gap-2">
                    <Shield className="h-6 w-6" />
                    <h3 className="font-bold">Green Corridor Active</h3>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Emergency ID</p>
                    <p className="font-mono font-medium">{corridor.emergencyId.toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Route</p>
                    <p className="text-sm font-medium">{corridor.route}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Clearance</p>
                      <p className="text-sm font-medium text-medical">{corridor.clearanceLevel}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Time Saved</p>
                      <p className="text-sm font-medium text-medical">{corridor.etaReduction}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {corridor.checkpoints} checkpoints cleared
                  </p>
                  <Button asChild variant="medical" className="w-full">
                    <Link href="/dashboard/police/corridor">Manage Corridor</Link>
                  </Button>
                </CardContent>
              </motion.div>
            ) : (
              <Card className="glass-card">
                <CardContent className="py-12 text-center text-sm text-muted-foreground">
                  No active green corridor
                </CardContent>
              </Card>
            )}
          </StaggerItem>
        </div>
      </StaggerContainer>
    </DashboardLayout>
  );
}
