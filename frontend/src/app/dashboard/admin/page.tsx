"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Siren, Users, Clock, TrendingUp } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ApiErrorState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { getDashboard, getAllEmergencies, getAnalytics } from "@/services/admin.service";

const COLORS = ["#ef4444", "#f59e0b", "#3b82f6", "#10b981"];

export default function AdminDashboardPage() {
  const fetchData = useCallback(async () => {
    const [stats, emergenciesRes, analytics] = await Promise.all([
      getDashboard(),
      getAllEmergencies(1, 5),
      getAnalytics(),
    ]);
    return { stats, emergencies: emergenciesRes.data, analytics };
  }, []);

  const { data, loading, error, retry } = useAsyncData(fetchData, []);

  if (loading) {
    return (
      <DashboardLayout role="admin" title="Admin Overview" subtitle="Loading...">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout role="admin" title="Admin Overview" subtitle="Enterprise emergency response analytics">
        <ApiErrorState message={error ?? "Unable to load dashboard"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  const { stats, emergencies, analytics } = data;

  return (
    <DashboardLayout role="admin" title="Admin Overview" subtitle="Enterprise emergency response analytics">
      <div className="space-y-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Emergencies" value={stats.totalEmergencies.toLocaleString()} icon={Siren} trend="up" change="+12% this month" />
          <StatCard title="Active Now" value={stats.activeEmergencies} icon={TrendingUp} trend="neutral" change="Live count" />
          <StatCard title="Avg Response" value={`${stats.avgResponseTime}s`} icon={Clock} trend="down" change="-8% improvement" />
          <StatCard title="Success Rate" value={`${stats.successRate}%`} icon={Users} trend="up" change="+2.1% this month" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader><CardTitle className="text-base">Emergency Volume</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={analytics.emergencies}>
                    <defs>
                      <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} />
                    <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                    <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px" }} />
                    <Area type="monotone" dataKey="count" stroke="#3b82f6" fill="url(#colorCount)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card>
              <CardHeader><CardTitle className="text-base">By Severity</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={analytics.bySeverity} dataKey="count" nameKey="severity" cx="50%" cy="50%" outerRadius={100} label>
                      {analytics.bySeverity.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">Recent Emergencies</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {emergencies.slice(0, 5).map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-emergency animate-pulse" />
                    <div>
                      <p className="text-sm font-medium capitalize">{e.type} — {e.id}</p>
                      <p className="text-xs text-muted-foreground">{new Date(e.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={e.severity === "critical" ? "emergency" : "warning"}>{e.severity}</Badge>
                    <Badge variant="outline">{e.status}</Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
