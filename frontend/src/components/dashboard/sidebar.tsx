"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Siren,
  MapPin,
  Heart,
  Users,
  History,
  Bell,
  Settings,
  Truck,
  Building2,
  Shield,
  BarChart3,
  Brain,
  Radio,
  FileText,
  Activity,
} from "lucide-react";
import type { UserRole } from "@/types";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const navConfig: Record<UserRole, NavItem[]> = {
  patient: [
    { label: "Dashboard", href: "/dashboard/patient", icon: LayoutDashboard },
    { label: "SOS", href: "/dashboard/patient/sos", icon: Siren },
    { label: "Track Ambulance", href: "/dashboard/patient/track", icon: MapPin },
    { label: "Medical Profile", href: "/dashboard/patient/profile", icon: Heart },
    { label: "Emergency Contacts", href: "/dashboard/patient/contacts", icon: Users },
    { label: "History", href: "/dashboard/patient/history", icon: History },
    { label: "Notifications", href: "/dashboard/patient/notifications", icon: Bell },
    { label: "Settings", href: "/dashboard/patient/settings", icon: Settings },
  ],
  driver: [
    { label: "Command Center", href: "/dashboard/driver", icon: LayoutDashboard },
    { label: "Active Trip", href: "/dashboard/driver/trip", icon: Truck },
    { label: "Navigation", href: "/dashboard/driver/navigation", icon: MapPin },
    { label: "Performance", href: "/dashboard/driver/performance", icon: Activity },
    { label: "Notifications", href: "/dashboard/driver/notifications", icon: Bell },
    { label: "Settings", href: "/dashboard/driver/settings", icon: Settings },
  ],
  hospital: [
    { label: "Dashboard", href: "/dashboard/hospital", icon: LayoutDashboard },
    { label: "Incoming Patients", href: "/dashboard/hospital/incoming", icon: Users },
    { label: "Patient Queue", href: "/dashboard/hospital/queue", icon: History },
    { label: "Resources", href: "/dashboard/hospital/resources", icon: Building2 },
    { label: "Analytics", href: "/dashboard/hospital/analytics", icon: BarChart3 },
    { label: "Notifications", href: "/dashboard/hospital/notifications", icon: Bell },
    { label: "Settings", href: "/dashboard/hospital/settings", icon: Settings },
  ],
  police: [
    { label: "Monitoring", href: "/dashboard/police", icon: Radio },
    { label: "Emergency Routes", href: "/dashboard/police/routes", icon: MapPin },
    { label: "Active Ambulances", href: "/dashboard/police/ambulances", icon: Truck },
    { label: "Green Corridor", href: "/dashboard/police/corridor", icon: Shield },
    { label: "Notifications", href: "/dashboard/police/notifications", icon: Bell },
    { label: "Settings", href: "/dashboard/police/settings", icon: Settings },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Users", href: "/dashboard/admin/users", icon: Users },
    { label: "Emergencies", href: "/dashboard/admin/emergencies", icon: Siren },
    { label: "Analytics", href: "/dashboard/admin/analytics", icon: BarChart3 },
    { label: "Reports", href: "/dashboard/admin/reports", icon: FileText },
    { label: "AI Dashboard", href: "/dashboard/admin/ai", icon: Brain },
    { label: "Settings", href: "/dashboard/admin/settings", icon: Settings },
  ],
};

interface SidebarProps {
  role: UserRole;
  collapsed?: boolean;
}

export function Sidebar({ role, collapsed }: SidebarProps) {
  const pathname = usePathname();
  const items = navConfig[role];

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-card/50 backdrop-blur-xl transition-all duration-300",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      <div className="flex h-16 items-center gap-3 border-b border-border px-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl gradient-emergency">
          <Siren className="h-4 w-4 text-white" />
        </div>
        {!collapsed && (
          <div>
            <p className="font-bold text-sm">RapidAid</p>
            <p className="text-[10px] text-muted-foreground capitalize">{role}</p>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg bg-primary/10 border border-primary/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <item.icon className="h-4 w-4 shrink-0 relative z-10" />
              {!collapsed && <span className="relative z-10">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export { navConfig };
