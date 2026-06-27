"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Save, Truck, User } from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApiErrorState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { FadeIn } from "@/components/ui/motion";
import { useAsyncData } from "@/hooks/use-async-data";
import { getDriverProfile } from "@/services/driver.service";
import { getApiErrorMessage } from "@/lib/api";
import type { Driver } from "@/types";

export default function DriverSettingsPage() {
  const { data, loading, error, retry } = useAsyncData(
    useCallback(() => getDriverProfile(), []),
    []
  );
  const [profile, setProfile] = useState<Driver | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) setProfile(data);
  }, [data]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      toast.error("Profile update API not yet available");
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout role="driver" title="Settings" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error || !profile) {
    return (
      <DashboardLayout role="driver" title="Settings" subtitle="Manage your profile">
        <ApiErrorState message={error ?? "Unable to load profile"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="driver" title="Settings" subtitle="Manage your profile and preferences">
      <form onSubmit={handleSave} className="max-w-2xl space-y-6">
        <FadeIn>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile
              </CardTitle>
              <CardDescription>Your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Vehicle
              </CardTitle>
              <CardDescription>Ambulance registration details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehicle Number</Label>
                <Input
                  id="vehicle"
                  value={profile.vehicleNumber}
                  onChange={(e) => setProfile({ ...profile, vehicleNumber: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Vehicle Type</Label>
                <Input
                  id="type"
                  value={profile.vehicleType}
                  onChange={(e) => setProfile({ ...profile, vehicleType: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button type="submit" variant="medical" disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </motion.div>
      </form>
    </DashboardLayout>
  );
}
