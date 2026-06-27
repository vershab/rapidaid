"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BedDouble, HeartPulse, Stethoscope, Wind } from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApiErrorState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { useAsyncData } from "@/hooks/use-async-data";
import { getHospitalStats, updateBedCapacity } from "@/services/hospital.service";
import { getApiErrorMessage } from "@/lib/api";

export default function HospitalResourcesPage() {
  const { data: stats, loading, error, retry, refetch } = useAsyncData(
    useCallback(() => getHospitalStats(), []),
    []
  );
  const [beds, setBeds] = useState("");
  const [icu, setIcu] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (stats) {
      setBeds(String(stats.beds.available));
      setIcu(String(stats.icuBeds.available));
    }
  }, [stats]);

  async function handleUpdate() {
    setSaving(true);
    try {
      await updateBedCapacity({ available: Number(beds), icu: Number(icu) });
      toast.success("Capacity updated");
      await refetch();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout role="hospital" title="Resources" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error || !stats) {
    return (
      <DashboardLayout role="hospital" title="Resources" subtitle="Manage facility capacity">
        <ApiErrorState message={error ?? "Unable to load resources"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  const resources = [
    {
      title: "General Beds",
      icon: BedDouble,
      available: stats.beds.available,
      total: stats.beds.total,
      color: "text-primary",
    },
    {
      title: "ICU Beds",
      icon: HeartPulse,
      available: stats.icuBeds.available,
      total: stats.icuBeds.total,
      color: "text-emergency",
    },
    {
      title: "Doctors",
      icon: Stethoscope,
      available: stats.doctors.available,
      total: stats.doctors.total,
      color: "text-medical",
    },
    {
      title: "Ventilators",
      icon: Wind,
      available: stats.ventilators.available,
      total: stats.ventilators.total,
      color: "text-warning",
    },
  ];

  return (
    <DashboardLayout role="hospital" title="Resources" subtitle="Manage facility capacity">
      <StaggerContainer className="space-y-6">
        <StaggerItem>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {resources.map((resource) => (
              <motion.div key={resource.title} whileHover={{ scale: 1.03 }}>
                <Card className="glass-card">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <resource.icon className={`h-8 w-8 ${resource.color}`} />
                      <span className="text-2xl font-bold">
                        {resource.available}/{resource.total}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{resource.title}</p>
                    <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{
                          width: `${((resource.total - resource.available) / resource.total) * 100}%`,
                        }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </StaggerItem>

        <StaggerItem>
          <FadeIn>
            <Card className="glass-card max-w-lg">
              <CardHeader>
                <CardTitle>Update Bed Availability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="beds">Available General Beds</Label>
                  <Input id="beds" type="number" value={beds} onChange={(e) => setBeds(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="icu">Available ICU Beds</Label>
                  <Input id="icu" type="number" value={icu} onChange={(e) => setIcu(e.target.value)} />
                </div>
                <Button variant="medical" onClick={handleUpdate} disabled={saving}>
                  {saving ? "Updating..." : "Update Capacity"}
                </Button>
              </CardContent>
            </Card>
          </FadeIn>
        </StaggerItem>
      </StaggerContainer>
    </DashboardLayout>
  );
}
