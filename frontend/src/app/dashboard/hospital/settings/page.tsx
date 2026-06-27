"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Building2, MapPin, Save } from "lucide-react";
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
import { getHospitalProfile } from "@/services/hospital.service";
import { getApiErrorMessage } from "@/lib/api";
import type { Hospital } from "@/types";

export default function HospitalSettingsPage() {
  const { data, loading, error, retry } = useAsyncData(
    useCallback(() => getHospitalProfile(), []),
    []
  );
  const [profile, setProfile] = useState<Hospital | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) setProfile(data);
  }, [data]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      toast.error("Hospital profile update API not yet available");
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout role="hospital" title="Settings" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error || !profile) {
    return (
      <DashboardLayout role="hospital" title="Settings" subtitle="Facility configuration">
        <ApiErrorState message={error ?? "Unable to load profile"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="hospital" title="Settings" subtitle="Facility configuration">
      <form onSubmit={handleSave} className="max-w-2xl space-y-6">
        <FadeIn>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Facility Details
              </CardTitle>
              <CardDescription>Hospital information visible to dispatch</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Hospital Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={profile.address}
                  onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Contact Phone</Label>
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
                <MapPin className="h-5 w-5" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="lat">Latitude</Label>
                <Input
                  id="lat"
                  type="number"
                  step="any"
                  value={profile.location.lat}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      location: { ...profile.location, lat: Number(e.target.value) },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lng">Longitude</Label>
                <Input
                  id="lng"
                  type="number"
                  step="any"
                  value={profile.location.lng}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      location: { ...profile.location, lng: Number(e.target.value) },
                    })
                  }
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
