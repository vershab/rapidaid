"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Heart, Truck, Building2, Shield, Settings, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store";
import type { UserRole } from "@/types";
import { cn } from "@/lib/utils";

const roles: {
  id: UserRole;
  title: string;
  description: string;
  icon: typeof Heart;
  color: string;
}[] = [
  { id: "patient", title: "Patient", description: "Request emergency help and track ambulances", icon: Heart, color: "from-red-500 to-rose-600" },
  { id: "driver", title: "Ambulance Driver", description: "Respond to emergencies and navigate routes", icon: Truck, color: "from-blue-500 to-indigo-600" },
  { id: "hospital", title: "Hospital", description: "Manage incoming patients and resources", icon: Building2, color: "from-emerald-500 to-green-600" },
  { id: "police", title: "Police", description: "Monitor emergencies and manage green corridors", icon: Shield, color: "from-amber-500 to-orange-600" },
  { id: "admin", title: "Administrator", description: "Manage users, analytics, and system settings", icon: Settings, color: "from-purple-500 to-violet-600" },
];

export default function RoleSelectionPage() {
  const router = useRouter();
  const { setRole } = useAuthStore();

  function selectRole(role: UserRole) {
    setRole(role);
    router.push(`/dashboard/${role}`);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-muted/30">
      <div className="w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl font-bold mb-2">Choose Your Role</h1>
          <p className="text-muted-foreground">
            Select how you&apos;ll use RapidAid. You can change this later in settings.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {roles.map((role, i) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card
                className="group cursor-pointer hover:shadow-lg hover:border-primary/30 transition-all duration-300 h-full"
                onClick={() => selectRole(role.id)}
              >
                <CardContent className="p-6 flex flex-col h-full">
                  <div className={cn("h-12 w-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4", role.color)}>
                    <role.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{role.title}</h3>
                  <p className="text-sm text-muted-foreground flex-1">{role.description}</p>
                  <Button variant="ghost" size="sm" className="mt-4 w-full group-hover:bg-primary/10">
                    Continue <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
