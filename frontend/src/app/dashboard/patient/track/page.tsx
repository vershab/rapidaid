"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Share2,
  Star,
  Truck,
  Navigation,
  Clock,
} from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { RapidAidMap, ETACard } from "@/components/maps/rapid-aid-map";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ApiErrorState } from "@/components/ui/api-state";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { getActiveEmergency, trackEmergency } from "@/services/emergency.service";
import { assignAmbulance } from "@/services/ai.service";
import { STATUS_LABELS } from "@/constants/emergency";
import type { Driver, Emergency, GeoLocation } from "@/types";
import { cn } from "@/lib/utils";

export default function PatientTrackPage() {
  const [driver, setDriver] = useState<Driver | null>(null);
  const [driverLocation, setDriverLocation] = useState<GeoLocation | undefined>();
  const [eta, setEta] = useState(8);
  const [sheetExpanded, setSheetExpanded] = useState(true);

  const fetchTracking = useCallback(async () => {
    const active = await getActiveEmergency();
    if (!active) return { emergency: null as Emergency | null };

    const tracking = await trackEmergency(active.id);
    let assignment = null;
    try {
      assignment = await assignAmbulance();
    } catch {
      /* driver assignment optional */
    }

    return { emergency: tracking.emergency, tracking, assignment };
  }, []);

  const { data, loading, error, retry } = useAsyncData(fetchTracking, []);

  const emergency = data?.emergency ?? null;

  useEffect(() => {
    if (!data) return;
    if (data.tracking?.driverLocation) setDriverLocation(data.tracking.driverLocation);
    if (data.tracking?.eta) setEta(data.tracking.eta);
    if (data.assignment) {
      setDriver({
        id: "assigned",
        name: data.assignment.driver,
        phone: "",
        vehicleNumber: data.assignment.ambulance_number,
        vehicleType: "Ambulance",
        rating: 4.8,
        isAvailable: false,
        location: data.tracking?.driverLocation,
      });
      setEta(data.assignment.eta_minutes);
    }
  }, [data]);

  useEffect(() => {
    if (!emergency) return;
    const interval = setInterval(() => {
      setEta((prev) => Math.max(1, prev - 0.1));
    }, 6000);
    return () => clearInterval(interval);
  }, [emergency]);

  function handleShare() {
    const vehicle = driver?.vehicleNumber ?? "ambulance";
    const text = `I'm being assisted by RapidAid. Ambulance ${vehicle} is ${Math.ceil(eta)} min away.`;
    if (navigator.share) {
      navigator.share({ title: "RapidAid Tracking", text }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      toast.success("Tracking link copied to clipboard");
    }
  }

  if (loading) {
    return (
      <DashboardLayout role="patient" title="Track Ambulance" subtitle="Live tracking">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="patient" title="Track Ambulance" subtitle="Live tracking">
        <ApiErrorState message={error} onRetry={retry} />
      </DashboardLayout>
    );
  }

  if (!emergency) {
    return (
      <DashboardLayout role="patient" title="Track Ambulance" subtitle="No active emergency">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Truck className="h-16 w-16 text-muted-foreground/40 mb-4" />
          <h3 className="text-lg font-semibold">No Active Emergency</h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-sm">
            You don&apos;t have an active ambulance request. Use SOS to request help.
          </p>
          <Button variant="emergency" className="mt-6" asChild>
            <a href="/dashboard/patient/sos">Send SOS</a>
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  const patientLocation = emergency.location;
  const route = driverLocation
    ? [
        { lat: driverLocation.lat, lng: driverLocation.lng },
        {
          lat: (driverLocation.lat + patientLocation.lat) / 2,
          lng: (driverLocation.lng + patientLocation.lng) / 2,
        },
        { lat: patientLocation.lat, lng: patientLocation.lng },
      ]
    : [];

  const markers = [
    {
      id: "patient",
      position: { lat: patientLocation.lat, lng: patientLocation.lng },
      type: "patient" as const,
      label: "You",
    },
    ...(driverLocation
      ? [
          {
            id: "driver",
            position: { lat: driverLocation.lat, lng: driverLocation.lng },
            type: "driver" as const,
            label: driver?.name ?? "Driver",
          },
        ]
      : []),
  ];

  return (
    <DashboardLayout role="patient" title="Track Ambulance" subtitle="Live tracking in progress">
      <div className="relative -m-6 flex flex-col" style={{ height: "calc(100vh - 4rem)" }}>
        <div className="relative flex-1 min-h-[400px]">
          <RapidAidMap
            center={patientLocation}
            zoom={14}
            markers={markers}
            route={route}
            className="absolute inset-0 h-full"
          />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-4 left-4 right-4 z-10 flex justify-center"
          >
            <div className="glass-card rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
              <div className="h-2 w-2 rounded-full bg-medical animate-pulse" />
              <span className="text-sm font-medium">
                {STATUS_LABELS[emergency.status]} · {Math.ceil(eta)} min away
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className={cn(
            "relative z-20 border-t border-border bg-card/95 backdrop-blur-xl rounded-t-2xl shadow-2xl transition-all",
            sheetExpanded ? "pb-6" : "pb-2"
          )}
        >
          <button
            onClick={() => setSheetExpanded(!sheetExpanded)}
            className="flex w-full justify-center py-3 cursor-pointer"
            aria-label={sheetExpanded ? "Collapse" : "Expand"}
          >
            <div className="h-1 w-10 rounded-full bg-border" />
          </button>

          {sheetExpanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="px-6 space-y-4"
            >
              <ETACard eta={Math.ceil(eta)} distance="3.2 km" />

              {driver && (
                <div className="flex items-center gap-4 rounded-xl border border-border bg-muted/30 p-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full gradient-primary text-white font-bold text-lg shrink-0">
                    {driver.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold truncate">{driver.name}</p>
                      <div className="flex items-center gap-0.5 text-warning">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        <span className="text-xs font-medium">{driver.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{driver.vehicleType}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        <Truck className="h-3 w-3 mr-1" />
                        {driver.vehicleNumber}
                      </Badge>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-3 gap-3">
                {driver?.phone && (
                  <Button variant="outline" className="flex-col h-auto py-3 gap-1.5" asChild>
                    <a href={`tel:${driver.phone}`}>
                      <Phone className="h-5 w-5 text-primary" />
                      <span className="text-xs">Call</span>
                    </a>
                  </Button>
                )}
                <Button variant="outline" className="flex-col h-auto py-3 gap-1.5">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <span className="text-xs">Chat</span>
                </Button>
                <Button
                  variant="outline"
                  className="flex-col h-auto py-3 gap-1.5"
                  onClick={handleShare}
                >
                  <Share2 className="h-5 w-5 text-primary" />
                  <span className="text-xs">Share</span>
                </Button>
              </div>

              <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1">
                <Navigation className="h-3.5 w-3.5" />
                <span>{patientLocation.address}</span>
                <Clock className="h-3.5 w-3.5 ml-auto" />
                <span>Updated just now</span>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
