"use client";

import { useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Clock,
  Heart,
  MapPin,
  Shield,
  Siren,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { STATUS_LABELS } from "@/constants/emergency";
import { getActiveEmergency, getEmergencyHistory } from "@/services/emergency.service";
import { getProfile, getEmergencyContacts } from "@/services/user.service";
import type { Emergency, User } from "@/types";

const CHART_COLORS = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#64748b"];

const quickActions = [
  { label: "Send SOS", href: "/dashboard/patient/sos", icon: Siren, variant: "emergency" as const },
  { label: "Track Ambulance", href: "/dashboard/patient/track", icon: MapPin, variant: "default" as const },
  { label: "Medical Profile", href: "/dashboard/patient/profile", icon: Heart, variant: "medical" as const },
  { label: "Emergency Contacts", href: "/dashboard/patient/contacts", icon: Users, variant: "outline" as const },
];

export default function PatientDashboardPage() {
  const fetchData = useCallback(async () => {
    const [profile, active, history, contacts] = await Promise.all([
      getProfile(),
      getActiveEmergency(),
      getEmergencyHistory(1, 20),
      getEmergencyContacts(),
    ]);
    return { profile, active, history, contacts };
  }, []);

  const { data, loading, error, retry } = useAsyncData(fetchData, []);

  const user: User | null = data?.profile ?? null;
  const activeEmergency: Emergency | null = data?.active ?? null;
  const totalEmergencies = data?.history.total ?? data?.history.data.length ?? 0;
  const contactCount = data?.contacts.length ?? 0;

  const typeDistribution = (() => {
    if (!data?.history.data.length) return [];
    const counts: Record<string, number> = {};
    for (const e of data.history.data) {
      counts[e.type] = (counts[e.type] ?? 0) + 1;
    }
    return Object.entries(counts).map(([name, value], i) => ({
      name,
      value,
      color: CHART_COLORS[i % CHART_COLORS.length],
    }));
  })();

  const responseTrend = data?.history.data
    .slice(0, 6)
    .reverse()
    .map((e, i) => ({
      month: `#${i + 1}`,
      time: e.eta ?? 8,
    })) ?? [];

  if (loading) {
    return (
      <DashboardLayout role="patient" title="Dashboard" subtitle="Loading...">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  if (error || !user) {
    return (
      <DashboardLayout role="patient" title="Dashboard" subtitle="Your health dashboard">
        <ApiErrorState message={error ?? "Unable to load dashboard"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      role="patient"
      title={`Welcome back, ${user.name.split(" ")[0]}`}
      subtitle="Your health dashboard at a glance"
    >
      <div className="space-y-8">
        {activeEmergency && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative overflow-hidden rounded-xl border border-emergency/30 bg-emergency/5 p-4"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emergency/10 to-transparent" />
            <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emergency/20">
                  <Siren className="h-5 w-5 text-emergency animate-pulse" />
                </div>
                <div>
                  <p className="font-semibold text-emergency">Active Emergency</p>
                  <p className="text-sm text-muted-foreground">
                    {STATUS_LABELS[activeEmergency.status]} · {activeEmergency.location.address}
                  </p>
                </div>
              </div>
              <Button variant="emergency" asChild>
                <Link href="/dashboard/patient/track">
                  Track Now <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        )}

        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StaggerItem>
            <StatCard
              title="Total Emergencies"
              value={totalEmergencies}
              change="Lifetime requests"
              icon={Activity}
              trend="neutral"
            />
          </StaggerItem>
          <StaggerItem>
            <StatCard
              title="Avg Response"
              value={responseTrend.length ? `${(responseTrend.reduce((s, r) => s + r.time, 0) / responseTrend.length).toFixed(1)} min` : "—"}
              change="Based on recent history"
              icon={Clock}
              trend="neutral"
            />
          </StaggerItem>
          <StaggerItem>
            <StatCard
              title="Health Score"
              value="—"
              change="Complete your profile"
              icon={Heart}
              trend="neutral"
            />
          </StaggerItem>
          <StaggerItem>
            <StatCard
              title="Safety Status"
              value={contactCount > 0 ? "Protected" : "Add contacts"}
              change={`${contactCount} emergency contacts`}
              icon={Shield}
              trend="neutral"
            />
          </StaggerItem>
        </StaggerContainer>

        <div className="grid gap-6 lg:grid-cols-3">
          <FadeIn className="lg:col-span-2">
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle>Response Time Trend</CardTitle>
                <CardDescription>Average ambulance arrival time (minutes)</CardDescription>
              </CardHeader>
              <CardContent>
                {responseTrend.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-12 text-center">No history data yet</p>
                ) : (
                  <div className="h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={responseTrend}>
                        <defs>
                          <linearGradient id="responseGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                        <YAxis stroke="var(--muted-foreground)" fontSize={12} unit="m" />
                        <Tooltip
                          contentStyle={{
                            background: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "8px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="time"
                          stroke="#3b82f6"
                          strokeWidth={2}
                          fill="url(#responseGradient)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle>Emergency Types</CardTitle>
                <CardDescription>Your request breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                {typeDistribution.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-12 text-center">No history data yet</p>
                ) : (
                  <>
                    <div className="h-[200px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={typeDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={80}
                            paddingAngle={4}
                            dataKey="value"
                          >
                            {typeDistribution.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {typeDistribution.map((item) => (
                        <Badge key={item.name} variant="outline" className="gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                          {item.name}
                        </Badge>
                      ))}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <Card className="glass-card border-border/50">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>One tap access to essential features</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {quickActions.map((action, i) => (
                  <motion.div
                    key={action.href}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Button variant={action.variant} className="w-full h-auto py-4" asChild>
                      <Link href={action.href} className="flex flex-col gap-2">
                        <action.icon className="h-5 w-5" />
                        <span>{action.label}</span>
                      </Link>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </DashboardLayout>
  );
}
