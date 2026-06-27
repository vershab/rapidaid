"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { Ambulance, Clock, MapPin, UserPlus } from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn } from "@/components/ui/motion";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { getIncomingPatients, admitPatient } from "@/services/hospital.service";
import { getApiErrorMessage } from "@/lib/api";

export default function HospitalIncomingPage() {
  const { data, loading, error, retry, refetch } = useAsyncData(
    useCallback(() => getIncomingPatients(), []),
    []
  );
  const patients = data ?? [];

  async function handleAdmit(id: string) {
    try {
      await admitPatient(id);
      toast.success("Patient admitted");
      await refetch();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  }

  if (loading) {
    return (
      <DashboardLayout role="hospital" title="Incoming Patients" subtitle="Loading...">
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="hospital" title="Incoming Patients" subtitle="En route patients">
        <ApiErrorState message={error} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="hospital" title="Incoming Patients" subtitle={`${patients.length} en route`}>
      {patients.length === 0 ? (
        <Card className="glass-card">
          <CardContent className="py-16 text-center text-muted-foreground">
            No incoming patients at this time
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {patients.map((patient, index) => (
            <FadeIn key={patient.id} delay={index * 0.08}>
              <motion.div whileHover={{ scale: 1.02 }}>
                <Card className="glass-card border-border/50 overflow-hidden">
                  <div
                    className={`h-1 ${
                      patient.severity === "critical" ? "gradient-emergency" : "gradient-primary"
                    }`}
                  />
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base capitalize">{patient.type} Case</CardTitle>
                      <Badge variant="emergency">{patient.severity}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm">{patient.symptoms}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {patient.location.address}
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Ambulance className="h-4 w-4 text-primary" />
                        En route
                      </span>
                      {patient.eta && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-medical" />
                          ETA {patient.eta} min
                        </span>
                      )}
                    </div>
                    <Button variant="medical" className="w-full" onClick={() => handleAdmit(patient.id)}>
                      <UserPlus className="h-4 w-4" />
                      Admit Patient
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
