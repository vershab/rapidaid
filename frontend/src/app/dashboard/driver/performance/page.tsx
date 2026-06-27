"use client";

import { useCallback, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Award, Clock, Star, TrendingUp } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApiErrorState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { useAsyncData } from "@/hooks/use-async-data";
import { getDriverStats, getPerformanceChart } from "@/services/driver.service";

const CHART_COLORS = {
  primary: "#3b82f6",
  medical: "#10b981",
  warning: "#f59e0b",
  muted: "var(--muted-foreground)",
};

export default function DriverPerformancePage() {
  const fetchData = useCallback(async () => {
    const [stats, chart] = await Promise.all([getDriverStats(), getPerformanceChart()]);
    return { stats, chart };
  }, []);

  const { data, loading, error, retry } = useAsyncData(fetchData, []);

  if (loading) {
    return (
      <DashboardLayout role="driver" title="Performance" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout role="driver" title="Performance" subtitle="Your driving analytics">
        <ApiErrorState message={error ?? "Unable to load performance data"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  const { stats, chart } = data;
  const chartData = chart.map((d) => ({
    day: d.date,
    trips: d.trips,
    responseTime: d.responseTime,
    rating: d.rating,
  }));

  const weeklyTrips = chartData.reduce((sum, d) => sum + d.trips, 0);

  return (
    <DashboardLayout role="driver" title="Performance" subtitle="Your driving analytics">
      <StaggerContainer className="space-y-6">
        <StaggerItem>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Weekly Trips" value={weeklyTrips} icon={TrendingUp} change="This week" trend="neutral" />
            <StatCard title="Avg Response" value={`${stats.avgResponseTime}m`} icon={Clock} change="Average time" trend="neutral" />
            <StatCard title="Rating" value={stats.rating} icon={Star} change="Driver rating" trend="up" />
            <StatCard title="Total Trips" value={stats.totalTrips} icon={Award} change="Lifetime" trend="neutral" />
          </div>
        </StaggerItem>

        <div className="grid gap-6 lg:grid-cols-2">
          <StaggerItem>
            <FadeIn>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Weekly Trips</CardTitle>
                </CardHeader>
                <CardContent>
                  {chartData.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-12 text-center">No chart data available</p>
                  ) : (
                    <ResponsiveContainer width="100%" height={280}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="day" stroke={CHART_COLORS.muted} fontSize={12} />
                        <YAxis stroke={CHART_COLORS.muted} fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar dataKey="trips" fill={CHART_COLORS.primary} radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </CardContent>
              </Card>
            </FadeIn>
          </StaggerItem>

          <StaggerItem>
            <FadeIn delay={0.1}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Response Time Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  {chartData.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-12 text-center">No chart data available</p>
                  ) : (
                    <ResponsiveContainer width="100%" height={280}>
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="day" stroke={CHART_COLORS.muted} fontSize={12} />
                        <YAxis stroke={CHART_COLORS.muted} fontSize={12} unit="m" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "8px",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="responseTime"
                          stroke={CHART_COLORS.medical}
                          strokeWidth={3}
                          dot={{ fill: CHART_COLORS.medical }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </CardContent>
              </Card>
            </FadeIn>
          </StaggerItem>
        </div>

        <StaggerItem>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Rating History</CardTitle>
            </CardHeader>
            <CardContent>
              {chartData.length === 0 ? (
                <p className="text-sm text-muted-foreground py-12 text-center">No chart data available</p>
              ) : (
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="day" stroke={CHART_COLORS.muted} fontSize={12} />
                    <YAxis domain={[0, 5]} stroke={CHART_COLORS.muted} fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="rating"
                      stroke={CHART_COLORS.warning}
                      strokeWidth={2}
                      dot={{ fill: CHART_COLORS.warning }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </StaggerItem>
      </StaggerContainer>
    </DashboardLayout>
  );
}
