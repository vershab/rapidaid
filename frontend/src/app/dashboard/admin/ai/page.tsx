"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Brain, Target, TrendingUp, Clock, MapPin, Activity, Truck } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApiErrorState, ApiUnavailableState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import {
  getAIHealth,
  assignAmbulance,
  getDemandForecast,
  getHotspots,
  getEtaAccuracy,
  getResponseTimeAnalytics,
  getSeverityDistribution,
} from "@/services/ai.service";

const SEVERITY_COLORS = ["#ef4444", "#f59e0b", "#3b82f6", "#10b981"];

function AnalyticsSection({
  title,
  endpoint,
  fetcher,
  children,
  delay = 0,
}: {
  title: string;
  endpoint: string;
  fetcher: () => Promise<unknown>;
  children: (data: unknown) => React.ReactNode;
  delay?: number;
}) {
  const { data, loading, error } = useAsyncData(fetcher, [], { showErrorToast: false });

  if (loading) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}>
        <Card><CardContent className="py-8"><CardSkeleton /></CardContent></Card>
      </motion.div>
    );
  }

  if (error?.includes("TODO")) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}>
        <Card>
          <CardHeader><CardTitle className="text-base">{title}</CardTitle></CardHeader>
          <CardContent>
            <ApiUnavailableState endpoint={endpoint} />
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}>
        <ApiErrorState message={error} title={title} />
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}>
      {children(data)}
    </motion.div>
  );
}

export default function AIDashboardPage() {
  const fetchHealth = useCallback(() => getAIHealth(), []);
  const fetchAssignment = useCallback(() => assignAmbulance(), []);

  const { data: health, loading: healthLoading, error: healthError, retry: retryHealth } =
    useAsyncData(fetchHealth, []);
  const { data: assignment, loading: assignmentLoading } = useAsyncData(fetchAssignment, []);

  const tooltipStyle = { background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px" };

  if (healthLoading) {
    return (
      <DashboardLayout role="admin" title="AI Analytics" subtitle="Loading...">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  if (healthError) {
    return (
      <DashboardLayout role="admin" title="AI Analytics" subtitle="Machine learning insights">
        <ApiErrorState message={healthError} onRetry={retryHealth} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="admin" title="AI Analytics" subtitle="Machine learning insights and predictions">
      <div className="space-y-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="AI Service"
            value={health?.status ?? "Unknown"}
            icon={Activity}
            trend="up"
            change={health?.message ?? "Health check"}
          />
          <StatCard
            title="Assigned Driver"
            value={assignmentLoading ? "..." : assignment?.driver ?? "—"}
            icon={Truck}
            trend="neutral"
            change={assignment ? assignment.ambulance_number : "Live assignment"}
          />
          <StatCard
            title="Assignment ETA"
            value={assignment ? `${assignment.eta_minutes} min` : "—"}
            icon={Clock}
            trend="neutral"
          />
          <StatCard
            title="Distance"
            value={assignment ? `${assignment.distance_km} km` : "—"}
            icon={MapPin}
            trend="neutral"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnalyticsSection
            title="Severity Distribution"
            endpoint="GET /api/ai/severity-distribution"
            fetcher={getSeverityDistribution}
          >
            {(data) => {
              const distribution = (data as { distribution: { severity: string; count: number }[] }).distribution;
              return (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Brain className="h-4 w-4 text-primary" /> Severity Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={280}>
                      <PieChart>
                        <Pie data={distribution} dataKey="count" nameKey="severity" cx="50%" cy="50%" outerRadius={90} label>
                          {distribution.map((_, i) => (
                            <Cell key={i} fill={SEVERITY_COLORS[i % SEVERITY_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={tooltipStyle} />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              );
            }}
          </AnalyticsSection>

          <AnalyticsSection
            title="Demand Forecast"
            endpoint="GET /api/ai/demand-forecast"
            fetcher={getDemandForecast}
            delay={0.1}
          >
            {(data) => {
              const forecast = (data as { forecast: { hour: string; demand: number }[] }).forecast;
              return (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-primary" /> Demand Forecast
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={280}>
                      <BarChart data={forecast}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="hour" stroke="var(--muted-foreground)" fontSize={12} />
                        <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Bar dataKey="demand" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              );
            }}
          </AnalyticsSection>
        </div>

        <AnalyticsSection
          title="Emergency Hotspots"
          endpoint="GET /api/ai/hotspots"
          fetcher={getHotspots}
        >
          {(data) => {
            const hotspots = (data as { hotspots: { lat: number; lng: number; intensity: number }[] }).hotspots;
            return (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" /> Emergency Hotspots
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {hotspots.map((spot, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card rounded-xl p-4 text-center"
                      >
                        <div
                          className="h-16 w-16 rounded-full mx-auto mb-3 flex items-center justify-center"
                          style={{ background: `rgba(239, 68, 68, ${spot.intensity * 0.5})` }}
                        >
                          <MapPin className="h-6 w-6 text-emergency" />
                        </div>
                        <p className="text-sm font-medium">Hotspot #{i + 1}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Intensity: {Math.round(spot.intensity * 100)}%
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {spot.lat.toFixed(2)}, {spot.lng.toFixed(2)}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          }}
        </AnalyticsSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnalyticsSection
            title="ETA Accuracy"
            endpoint="GET /api/ai/eta-accuracy"
            fetcher={getEtaAccuracy}
          >
            {(data) => {
              const { accuracy, predictions } = data as {
                accuracy: number;
                predictions: { predicted: number; actual: number; date: string }[];
              };
              return (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Target className="h-4 w-4 text-primary" /> ETA Accuracy ({accuracy}%)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={predictions}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} />
                        <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Line type="monotone" dataKey="predicted" stroke="#3b82f6" strokeWidth={2} name="Predicted" />
                        <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2} name="Actual" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              );
            }}
          </AnalyticsSection>

          <AnalyticsSection
            title="Response Time Trend"
            endpoint="GET /api/ai/response-time"
            fetcher={getResponseTimeAnalytics}
            delay={0.1}
          >
            {(data) => {
              const { avgResponseTime, trend } = data as {
                avgResponseTime: number;
                trend: { date: string; avg: number }[];
              };
              return (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Response Time Trend (avg {avgResponseTime}s)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={trend}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} />
                        <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Line type="monotone" dataKey="avg" stroke="#10b981" strokeWidth={2} name="Response (s)" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              );
            }}
          </AnalyticsSection>
        </div>
      </div>
    </DashboardLayout>
  );
}
