"use client";

import { useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  BedDouble,
  HeartPulse,
  Stethoscope,
  Users,
  Wind,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { getHospitalStats, getPatientQueue } from "@/services/hospital.service";

export default function HospitalDashboardPage() {
  const fetchData = useCallback(async () => {
    const [stats, queue] = await Promise.all([getHospitalStats(), getPatientQueue()]);
    return { stats, queue };
  }, []);

  const { data, loading, error, retry } = useAsyncData(fetchData, []);

  if (loading) {
    return (
      <DashboardLayout role="hospital" title="Dashboard" subtitle="Loading...">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout role="hospital" title="Dashboard" subtitle="Real-time facility overview">
        <ApiErrorState message={error ?? "Unable to load dashboard"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  const { stats, queue } = data;
  const icuPercent = Math.round(
    ((stats.icuBeds.total - stats.icuBeds.available) / stats.icuBeds.total) * 100
  );

  return (
    <DashboardLayout role="hospital" title="Dashboard" subtitle="Real-time facility overview">
      <StaggerContainer className="space-y-6">
        <StaggerItem>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="ICU Beds"
              value={`${stats.icuBeds.available}/${stats.icuBeds.total}`}
              icon={HeartPulse}
              change={`${icuPercent}% occupied`}
              trend={icuPercent > 85 ? "down" : "neutral"}
            />
            <StatCard
              title="General Beds"
              value={`${stats.beds.available}/${stats.beds.total}`}
              icon={BedDouble}
              change={`${stats.incomingPatients} incoming`}
              trend="neutral"
            />
            <StatCard
              title="Doctors Available"
              value={`${stats.doctors.available}/${stats.doctors.total}`}
              icon={Stethoscope}
              change="On duty now"
              trend="up"
            />
            <StatCard
              title="Ventilators"
              value={`${stats.ventilators.available}/${stats.ventilators.total}`}
              icon={Wind}
              change="Ready for use"
              trend="up"
            />
          </div>
        </StaggerItem>

        <StaggerItem>
          <motion.div
            className="glass-card rounded-xl p-6 gradient-medical text-white"
            whileHover={{ scale: 1.005 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Incoming Patients</p>
                <p className="text-4xl font-bold mt-1">
                  <AnimatedCounter value={stats.incomingPatients} className="text-white" />
                </p>
              </div>
              <Activity className="h-12 w-12 opacity-80" />
            </div>
            <Button asChild variant="glass" className="mt-4" size="sm">
              <Link href="/dashboard/hospital/incoming">View Incoming</Link>
            </Button>
          </motion.div>
        </StaggerItem>

        <StaggerItem>
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Patient Queue
              </CardTitle>
              <Button asChild variant="outline" size="sm">
                <Link href="/dashboard/hospital/queue">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {queue.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-4 text-center">Queue is empty</p>
                ) : (
                  queue.slice(0, 4).map((patient, index) => (
                    <FadeIn key={patient.id} delay={index * 0.05}>
                      <motion.div
                        className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                        whileHover={{ x: 4 }}
                      >
                        <div className="flex items-center gap-3">
                          <Badge variant="emergency">{patient.severity}</Badge>
                          <div>
                            <p className="font-medium text-sm capitalize">{patient.type}</p>
                            <p className="text-xs text-muted-foreground">{patient.symptoms}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="capitalize">
                          {patient.status.replace("_", " ")}
                        </Badge>
                      </motion.div>
                    </FadeIn>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </StaggerItem>
      </StaggerContainer>
    </DashboardLayout>
  );
}
