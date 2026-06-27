"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Save, Droplets, Pill, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { getProfile, updateProfile, getMedicalProfile, updateMedicalProfile } from "@/services/user.service";
import { getApiErrorMessage } from "@/lib/api";
import type { User } from "@/types";

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

type MedicalProfile = {
  bloodType: string;
  height: string;
  weight: string;
  allergies: string;
  medications: string;
  conditions: string;
  emergencyNotes: string;
  organDonor: boolean;
};

const emptyMedicalProfile: MedicalProfile = {
  bloodType: "O+",
  height: "",
  weight: "",
  allergies: "",
  medications: "",
  conditions: "",
  emergencyNotes: "",
  organDonor: false,
};

function mapMedicalProfile(data: Awaited<ReturnType<typeof getMedicalProfile>>): MedicalProfile {
  return {
    bloodType: data.bloodType ?? "O+",
    height: data.height ?? "",
    weight: data.weight ?? "",
    allergies: data.allergies ?? "",
    medications: data.medications ?? "",
    conditions: data.conditions ?? "",
    emergencyNotes: data.notes ?? "",
    organDonor: false,
  };
}

export default function PatientProfilePage() {
  const fetchData = useCallback(async () => {
    const [userData, medicalData] = await Promise.all([getProfile(), getMedicalProfile()]);
    return { user: userData, profile: mapMedicalProfile(medicalData) };
  }, []);

  const { data, loading, error, retry } = useAsyncData(fetchData, []);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<MedicalProfile>(emptyMedicalProfile);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) {
      setUser(data.user);
      setProfile(data.profile);
    }
  }, [data]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      await Promise.all([
        updateProfile({ name: user.name, phone: user.phone }),
        updateMedicalProfile({
          bloodType: profile.bloodType,
          height: profile.height,
          weight: profile.weight,
          allergies: profile.allergies,
          medications: profile.medications,
          conditions: profile.conditions,
          notes: profile.emergencyNotes,
        }),
      ]);
      toast.success("Medical profile saved");
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  function updateField<K extends keyof MedicalProfile>(key: K, value: MedicalProfile[K]) {
    setProfile((prev) => ({ ...prev, [key]: value }));
  }

  if (loading) {
    return (
      <DashboardLayout role="patient" title="Medical Profile" subtitle="Your health information">
        <div className="grid gap-6 lg:grid-cols-2">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      </DashboardLayout>
    );
  }

  if (error || !user) {
    return (
      <DashboardLayout role="patient" title="Medical Profile" subtitle="Your health information">
        <ApiErrorState message={error ?? "Unable to load profile"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      role="patient"
      title="Medical Profile"
      subtitle="Critical info shared with responders during emergencies"
    >
      <form onSubmit={handleSave} className="mx-auto max-w-4xl space-y-6">
        <FadeIn>
          <div className="flex items-center gap-4 rounded-xl glass-card p-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-medical text-white">
              <Heart className="h-8 w-8" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{user.name}</h3>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
            <Badge variant="medical">Profile {profile.organDonor ? "Complete" : "Incomplete"}</Badge>
          </div>
        </FadeIn>

        <StaggerContainer className="grid gap-6 lg:grid-cols-2">
          <StaggerItem>
            <Card className="glass-card h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-emergency" />
                  Vital Information
                </CardTitle>
                <CardDescription>Basic health metrics for emergency responders</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bloodType">Blood Type</Label>
                    <select
                      id="bloodType"
                      value={profile.bloodType}
                      onChange={(e) => updateField("bloodType", e.target.value)}
                      className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {BLOOD_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height">Height</Label>
                    <Input
                      id="height"
                      value={profile.height}
                      onChange={(e) => updateField("height", e.target.value)}
                      placeholder="175 cm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight</Label>
                  <Input
                    id="weight"
                    value={profile.weight}
                    onChange={(e) => updateField("weight", e.target.value)}
                    placeholder="72 kg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={user.phone ?? ""}
                    onChange={(e) => setUser((prev) => prev && { ...prev, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.organDonor}
                    onChange={(e) => updateField("organDonor", e.target.checked)}
                    className="h-4 w-4 rounded border-input accent-medical"
                  />
                  <span className="text-sm">Registered organ donor</span>
                </label>
              </CardContent>
            </Card>
          </StaggerItem>

          <StaggerItem>
            <Card className="glass-card h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-warning" />
                  Allergies & Conditions
                </CardTitle>
                <CardDescription>Critical alerts for first responders</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="allergies">Allergies</Label>
                  <Textarea
                    id="allergies"
                    value={profile.allergies}
                    onChange={(e) => updateField("allergies", e.target.value)}
                    placeholder="List all known allergies..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="conditions">Medical Conditions</Label>
                  <Textarea
                    id="conditions"
                    value={profile.conditions}
                    onChange={(e) => updateField("conditions", e.target.value)}
                    placeholder="Diabetes, hypertension, etc."
                  />
                </div>
              </CardContent>
            </Card>
          </StaggerItem>

          <StaggerItem className="lg:col-span-2">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Pill className="h-5 w-5 text-primary" />
                  Medications & Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="medications">Current Medications</Label>
                  <Textarea
                    id="medications"
                    value={profile.medications}
                    onChange={(e) => updateField("medications", e.target.value)}
                    placeholder="Include dosage and frequency..."
                    className="min-h-[80px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Emergency Notes</Label>
                  <Textarea
                    id="notes"
                    value={profile.emergencyNotes}
                    onChange={(e) => updateField("emergencyNotes", e.target.value)}
                    placeholder="Special instructions for responders..."
                    className="min-h-[80px]"
                  />
                </div>
              </CardContent>
            </Card>
          </StaggerItem>
        </StaggerContainer>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-end gap-3 pt-2"
        >
          <Button type="submit" variant="medical" disabled={saving} className="gap-2">
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Profile"}
          </Button>
        </motion.div>
      </form>
    </DashboardLayout>
  );
}
