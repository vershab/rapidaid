"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, Siren, AlertTriangle, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/ui/motion";
import { createEmergency } from "@/services/emergency.service";
import { predictSeverity, recommendHospital } from "@/services/ai.service";
import { EMERGENCY_TYPE_OPTIONS, EMERGENCY_TYPE_TO_AI } from "@/constants/emergency";
import { getApiErrorMessage } from "@/lib/api";
import type { EmergencyType, GeoLocation } from "@/types";
import { cn } from "@/lib/utils";

const DEFAULT_LOCATION: GeoLocation = {
  lat: 28.6139,
  lng: 77.209,
  address: "Connaught Place, New Delhi",
};

export default function PatientSOSPage() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState<EmergencyType>("cardiac");
  const [symptoms, setSymptoms] = useState("");
  const [location, setLocation] = useState<GeoLocation>(DEFAULT_LOCATION);
  const [locating, setLocating] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState<"idle" | "confirming" | "sent">("idle");
  const [aiPreview, setAiPreview] = useState<{ severity?: string; hospital?: string } | null>(null);

  useEffect(() => {
    detectLocation();
  }, []);

  function detectLocation() {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          address: `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`,
        });
        setLocating(false);
      },
      () => {
        setLocation(DEFAULT_LOCATION);
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  async function handleConfirmSOS() {
    setSubmitting(true);
    setStep("confirming");
    const symptomText = symptoms || EMERGENCY_TYPE_TO_AI[selectedType];
    try {
      const [severityResult, hospitalResult] = await Promise.all([
        predictSeverity({ symptoms: symptomText }),
        recommendHospital({ emergency_type: EMERGENCY_TYPE_TO_AI[selectedType] }),
      ]);
      setAiPreview({
        severity: severityResult.severity,
        hospital: hospitalResult.recommended_hospital,
      });

      await createEmergency({
        type: selectedType,
        location,
        symptoms: symptoms || undefined,
        notes: `AI severity: ${severityResult.severity}. Recommended hospital: ${hospitalResult.recommended_hospital}`,
      });
      toast.success("Emergency request sent!");
      setConfirmOpen(false);
      setStep("sent");
      setTimeout(() => router.push("/dashboard/patient/track"), 2000);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
      setStep("idle");
    } finally {
      setSubmitting(false);
    }
  }

  const timelineItems = [
    {
      id: "1",
      title: "Select Emergency Type",
      description: selectedType
        ? EMERGENCY_TYPE_OPTIONS.find((t) => t.value === selectedType)?.label
        : undefined,
      time: "Step 1",
      status: selectedType ? ("completed" as const) : ("active" as const),
    },
    {
      id: "2",
      title: "Confirm Location",
      description: location.address,
      time: "Step 2",
      status: location ? ("completed" as const) : ("pending" as const),
    },
    {
      id: "3",
      title: "Describe Symptoms",
      description: symptoms || "Optional but helpful",
      time: "Step 3",
      status: symptoms ? ("completed" as const) : ("pending" as const),
    },
    {
      id: "4",
      title: "Send SOS",
      description: step === "sent" ? "Ambulance dispatched!" : "Tap the button below",
      time: "Step 4",
      status:
        step === "sent"
          ? ("completed" as const)
          : step === "confirming"
            ? ("active" as const)
            : ("pending" as const),
    },
  ];

  return (
    <DashboardLayout
      role="patient"
      title="Emergency SOS"
      subtitle="Help is one tap away — stay calm"
    >
      <div className="mx-auto max-w-4xl space-y-8">
        <FadeIn>
          <div className="flex flex-col items-center py-6">
            <div className="relative flex items-center justify-center">
              <AnimatePresence>
                {step !== "sent" && (
                  <>
                    <motion.div
                      className="absolute h-40 w-40 rounded-full border-2 border-emergency/30"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                      className="absolute h-52 w-52 rounded-full border border-emergency/20"
                      animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                    />
                  </>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setConfirmOpen(true)}
                disabled={step === "sent"}
                className={cn(
                  "relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full gradient-emergency text-white shadow-2xl pulse-emergency transition-opacity",
                  step === "sent" && "opacity-60 cursor-not-allowed"
                )}
              >
                {step === "sent" ? (
                  <CheckCircle2 className="h-12 w-12" />
                ) : (
                  <Siren className="h-12 w-12" />
                )}
                <span className="mt-2 text-sm font-bold tracking-wide">
                  {step === "sent" ? "SENT" : "SOS"}
                </span>
              </motion.button>
            </div>
            <p className="mt-6 text-center text-sm text-muted-foreground max-w-sm">
              Press and hold the emergency button to request immediate ambulance assistance
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-6 lg:grid-cols-2">
          <FadeIn delay={0.1}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-emergency" />
                  Emergency Type
                </CardTitle>
                <CardDescription>Select the type that best describes your situation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {EMERGENCY_TYPE_OPTIONS.map((type) => (
                    <motion.button
                      key={type.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedType(type.value)}
                      className={cn(
                        "flex flex-col items-start gap-1 rounded-xl border p-3 text-left transition-all",
                        selectedType === type.value
                          ? "border-emergency bg-emergency/10 ring-2 ring-emergency/30"
                          : "border-border hover:border-emergency/40 hover:bg-accent"
                      )}
                    >
                      <span className="text-xl">{type.icon}</span>
                      <span className="font-medium text-sm">{type.label}</span>
                      <span className="text-xs text-muted-foreground">{type.description}</span>
                    </motion.button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          <div className="space-y-6">
            <FadeIn delay={0.15}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Your Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3 rounded-lg bg-muted/50 p-3">
                    <Navigation className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{location.address}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={detectLocation}
                    disabled={locating}
                    className="w-full"
                  >
                    {locating ? "Detecting..." : "Refresh Location"}
                  </Button>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Symptoms</CardTitle>
                  <CardDescription>Describe what you&apos;re experiencing</CardDescription>
                </CardHeader>
                <CardContent>
                  <Label htmlFor="symptoms" className="sr-only">
                    Symptoms
                  </Label>
                  <Textarea
                    id="symptoms"
                    placeholder="e.g. Chest pain radiating to left arm, difficulty breathing..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    className="min-h-[100px]"
                  />
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>

        {aiPreview && (
          <FadeIn>
            <Card className="glass-card border-primary/30">
              <CardContent className="py-4 flex flex-wrap gap-4 text-sm">
                <span>
                  AI Severity: <Badge variant="emergency">{aiPreview.severity}</Badge>
                </span>
                <span>
                  Recommended: <strong>{aiPreview.hospital}</strong>
                </span>
              </CardContent>
            </Card>
          </FadeIn>
        )}

        <FadeIn delay={0.25}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Request Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline items={timelineItems} />
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-emergency">
              <Siren className="h-5 w-5" />
              Confirm Emergency Request
            </DialogTitle>
            <DialogDescription>
              This will immediately dispatch the nearest available ambulance to your location.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Type</span>
              <Badge variant="emergency">
                {EMERGENCY_TYPE_OPTIONS.find((t) => t.value === selectedType)?.label}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Location</span>
              <span className="font-medium text-right max-w-[200px] truncate">
                {location.address}
              </span>
            </div>
            {symptoms && (
              <div className="text-sm">
                <span className="text-muted-foreground">Symptoms</span>
                <p className="mt-1 rounded-lg bg-muted/50 p-2 text-xs">{symptoms}</p>
              </div>
            )}
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="emergency" onClick={handleConfirmSOS} disabled={submitting}>
              {submitting ? "Sending..." : "Confirm SOS"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
