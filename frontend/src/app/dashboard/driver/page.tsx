"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  Clock,
  MapPin,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import {
  getDriverProfile,
  getDriverStats,
  getIncomingRequests,
  getCurrentTrip,
  setAvailability,
  acceptRequest,
} from "@/services/driver.service";
import { getApiErrorMessage } from "@/lib/api";
import type { Driver, Emergency } from "@/types";

export default function DriverDashboardPage() {
  const fetchData = useCallback(async () => {
    const [profileData, statsData, incomingData, tripData] = await Promise.all([
      getDriverProfile(),
      getDriverStats(),
      getIncomingRequests(),
      getCurrentTrip(),
    ]);
    return {
      profile: profileData,
      stats: statsData,
      incoming: incomingData[0] ?? null,
      currentTrip: tripData,
    };
  }, []);

  const { data, loading, error, retry, refetch } = useAsyncData(fetchData, []);
  const [profile, setProfile] = useState<Driver | null>(null);
  const [incoming, setIncoming] = useState<Emergency | null>(null);
  const [currentTrip, setCurrentTrip] = useState<Emergency | null>(null);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    if (data) {
      setProfile(data.profile);
      setIncoming(data.incoming);
      setCurrentTrip(data.currentTrip);
    }
  }, [data]);

  async function handleToggleAvailability() {
    if (!profile) return;
    setToggling(true);
    const next = !profile.isAvailable;
    try {
      const updated = await setAvailability(next);
      setProfile(updated);
      toast.success(next ? "You are now available" : "You are offline");
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setToggling(false);
    }
  }

  async function handleAccept() {
    if (!incoming) return;
    try {
      await acceptRequest(incoming.id);
      setCurrentTrip(incoming);
      setIncoming(null);
      toast.success("Request accepted");
      await refetch();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  }

  if (loading) {
    return (
      <DashboardLayout role="driver" title="Command Center" subtitle="Loading...">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  if (error || !data || !profile) {
    return (
      <DashboardLayout role="driver" title="Command Center" subtitle="Driver dashboard">
        <ApiErrorState message={error ?? "Unable to load dashboard"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  const stats = data.stats;

  return (
    <DashboardLayout
      role="driver"
      title="Command Center"
      subtitle={`${profile.vehicleNumber} · ${profile.vehicleType}`}
    >
      <StaggerContainer className="space-y-6">
        <StaggerItem>
          <motion.div
            className="glass-card rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            whileHover={{ scale: 1.005 }}
          >
            <div className="flex items-center gap-4">
              <div
                className={`h-14 w-14 rounded-2xl flex items-center justify-center ${
                  profile.isAvailable ? "gradient-medical" : "bg-muted"
                }`}
              >
                <Truck className="h-7 w-7 text-white" />
              </div>
              <div>
                <p className="font-semibold text-lg">{profile.name}</p>
                <p className="text-sm text-muted-foreground">
                  {profile.isAvailable ? "Ready for dispatch" : "Currently offline"}
                </p>
              </div>
            </div>
            <button
              onClick={handleToggleAvailability}
              disabled={toggling}
              className={`relative h-8 w-16 rounded-full transition-colors ${
                profile.isAvailable ? "bg-medical" : "bg-muted"
              }`}
            >
              <motion.div
                className="absolute top-1 h-6 w-6 rounded-full bg-white shadow-md"
                animate={{ left: profile.isAvailable ? 34 : 4 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </motion.div>
        </StaggerItem>

        <StaggerItem>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Today's Trips" value={stats.todayTrips} icon={Truck} change="Today" trend="neutral" />
            <StatCard title="Avg Response" value={`${stats.avgResponseTime}m`} icon={Clock} change="Response time" trend="neutral" />
            <StatCard title="Rating" value={stats.rating} icon={Star} change="Driver rating" trend="up" />
            <StatCard title="Total Trips" value={stats.totalTrips} icon={Activity} change="Lifetime" trend="neutral" />
          </div>
        </StaggerItem>

        <div className="grid gap-6 lg:grid-cols-2">
          <StaggerItem>
            <Card className="glass-card border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-emergency" />
                  Incoming Request
                </CardTitle>
                {incoming && <Badge variant="emergency">LIVE</Badge>}
              </CardHeader>
              <CardContent>
                {incoming ? (
                  <FadeIn>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Badge variant="emergency">{incoming.severity}</Badge>
                        <Badge variant="outline" className="capitalize">{incoming.type}</Badge>
                      </div>
                      <p className="text-sm">{incoming.symptoms}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {incoming.location.address}
                      </div>
                      {incoming.eta && (
                        <p className="text-2xl font-bold text-primary">{incoming.eta} min away</p>
                      )}
                      <div className="flex gap-3">
                        <Button variant="emergency" className="flex-1" onClick={handleAccept}>
                          Accept
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Decline
                        </Button>
                      </div>
                    </div>
                  </FadeIn>
                ) : (
                  <p className="text-sm text-muted-foreground py-8 text-center">
                    No incoming requests — stand by
                  </p>
                )}
              </CardContent>
            </Card>
          </StaggerItem>

          <StaggerItem>
            <Card className="glass-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Current Trip</CardTitle>
                {currentTrip && (
                  <Badge variant="medical" className="capitalize">{currentTrip.status.replace("_", " ")}</Badge>
                )}
              </CardHeader>
              <CardContent>
                {currentTrip ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="warning">{currentTrip.severity}</Badge>
                      <span className="text-sm capitalize">{currentTrip.type}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{currentTrip.symptoms}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-primary" />
                      {currentTrip.location.address}
                    </div>
                    {currentTrip.eta && (
                      <p className="text-lg font-semibold">ETA to hospital: {currentTrip.eta} min</p>
                    )}
                    <Button asChild variant="medical" className="w-full">
                      <Link href="/dashboard/driver/trip">View Active Trip</Link>
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground py-8 text-center">No active trip</p>
                )}
              </CardContent>
            </Card>
          </StaggerItem>
        </div>
      </StaggerContainer>
    </DashboardLayout>
  );
}
