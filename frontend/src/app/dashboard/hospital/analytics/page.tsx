"use client";

import { useCallback } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApiErrorState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { useAsyncData } from "@/hooks/use-async-data";
import { getHospitalAnalytics } from "@/services/hospital.service";

const PIE_COLORS = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#64748b"];
const CHART_COLORS = { muted: "var(--muted-foreground)", medical: "#10b981", primary: "#3b82f6", emergency: "#ef4444" };

export default function HospitalAnalyticsPage() {
  const { data: analytics, loading, error, retry } = useAsyncData(
    useCallback(() => getHospitalAnalytics(), []),
    []
  );

  if (loading) {
    return (
      <DashboardLayout role="hospital" title="Analytics" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error || !analytics) {
    return (
      <DashboardLayout role="hospital" title="Analytics" subtitle="7-day facility insights">
        <ApiErrorState message={error ?? "Unable to load analytics"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  const admissions = analytics.admissions;
  const byType = analytics.peakHours.map((h) => ({ type: h.hour, count: h.count }));
  const bedUtilization = analytics.bedUtilization.map((b) => ({
    hour: b.date,
    icu: b.rate,
    general: Math.max(0, 100 - b.rate),
  }));

  return (
    <DashboardLayout role="hospital" title="Analytics" subtitle="7-day facility insights">
      <StaggerContainer className="space-y-6">
        <StaggerItem>
          <Tabs defaultValue="admissions">
            <TabsList>
              <TabsTrigger value="admissions">Admissions</TabsTrigger>
              <TabsTrigger value="types">Peak Hours</TabsTrigger>
              <TabsTrigger value="beds">Bed Utilization</TabsTrigger>
            </TabsList>

            <TabsContent value="admissions" className="mt-4">
              <FadeIn>
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Daily Admissions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={320}>
                      <BarChart data={admissions}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="date" stroke={CHART_COLORS.muted} fontSize={12} />
                        <YAxis stroke={CHART_COLORS.muted} fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar dataKey="count" fill={CHART_COLORS.medical} radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </FadeIn>
            </TabsContent>

            <TabsContent value="types" className="mt-4">
              <FadeIn>
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Peak Hours</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={320}>
                      <PieChart>
                        <Pie
                          data={byType}
                          dataKey="count"
                          nameKey="type"
                          cx="50%"
                          cy="50%"
                          outerRadius={110}
                          label={(props) => {
                            const entry = byType[props.index ?? 0];
                            return entry ? `${entry.type}: ${entry.count}` : "";
                          }}
                        >
                          {byType.map((_, index) => (
                            <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "8px",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </FadeIn>
            </TabsContent>

            <TabsContent value="beds" className="mt-4">
              <FadeIn>
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Bed Utilization Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={320}>
                      <AreaChart data={bedUtilization}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="hour" stroke={CHART_COLORS.muted} fontSize={12} />
                        <YAxis stroke={CHART_COLORS.muted} fontSize={12} unit="%" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "8px",
                          }}
                        />
                        <Area type="monotone" dataKey="icu" stackId="1" stroke={CHART_COLORS.emergency} fill={CHART_COLORS.emergency} fillOpacity={0.4} />
                        <Area type="monotone" dataKey="general" stackId="2" stroke={CHART_COLORS.primary} fill={CHART_COLORS.primary} fillOpacity={0.4} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </FadeIn>
            </TabsContent>
          </Tabs>
        </StaggerItem>
      </StaggerContainer>
    </DashboardLayout>
  );
}
