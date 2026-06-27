"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Lock,
  LogOut,
  Moon,
  Shield,
  Smartphone,
  User,
  Volume2,
} from "lucide-react";
import toast from "react-hot-toast";
import { useTheme } from "next-themes";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { CardSkeleton } from "@/components/ui/skeleton";
import { getProfile, updateProfile } from "@/services/user.service";
import { logout } from "@/services/auth.service";
import { ApiErrorState } from "@/components/ui/api-state";
import { useAsyncData } from "@/hooks/use-async-data";
import { getApiErrorMessage } from "@/lib/api";
import type { User as UserType } from "@/types";
import { cn } from "@/lib/utils";

interface NotificationPrefs {
  pushEnabled: boolean;
  smsEnabled: boolean;
  emailEnabled: boolean;
  emergencyAlerts: boolean;
  soundEnabled: boolean;
}

const DEFAULT_PREFS: NotificationPrefs = {
  pushEnabled: true,
  smsEnabled: true,
  emailEnabled: true,
  emergencyAlerts: true,
  soundEnabled: true,
};

function ToggleRow({
  label,
  description,
  checked,
  onChange,
  icon: Icon,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="flex items-start gap-3">
        <Icon className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
        <div>
          <p className="font-medium text-sm">{label}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer",
          checked ? "bg-primary" : "bg-muted"
        )}
      >
        <motion.span
          layout
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-5" : "translate-x-0.5"
          )}
        />
      </button>
    </div>
  );
}

export default function PatientSettingsPage() {
  const { theme, setTheme } = useTheme();
  const { data: user, loading, error, retry, refetch } = useAsyncData(getProfile, []);
  const [saving, setSaving] = useState(false);
  const [formUser, setFormUser] = useState<UserType | null>(null);
  const [prefs, setPrefs] = useState<NotificationPrefs>(DEFAULT_PREFS);

  useEffect(() => {
    if (user) setFormUser(user);
  }, [user]);

  async function handleSaveAccount() {
    if (!formUser) return;
    setSaving(true);
    try {
      await updateProfile({ name: formUser.name, email: formUser.email, phone: formUser.phone });
      toast.success("Account settings saved");
      await refetch();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    try {
      await logout();
      toast.success("Logged out");
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  }

  function updatePref<K extends keyof NotificationPrefs>(key: K, value: NotificationPrefs[K]) {
    setPrefs((prev) => ({ ...prev, [key]: value }));
    toast.success("Preference updated");
  }

  if (loading) {
    return (
      <DashboardLayout role="patient" title="Settings" subtitle="Manage your account">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error || !formUser) {
    return (
      <DashboardLayout role="patient" title="Settings" subtitle="Manage your account">
        <ApiErrorState message={error ?? "Unable to load settings"} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="patient" title="Settings" subtitle="Manage your account and preferences">
      <div className="mx-auto max-w-3xl">
        <Tabs defaultValue="account">
          <TabsList className="mb-6">
            <TabsTrigger value="account" className="gap-2">
              <User className="h-4 w-4" />
              Account
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="appearance" className="gap-2">
              <Moon className="h-4 w-4" />
              Appearance
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
          </TabsList>

          <TabsContent value="account">
            <FadeIn>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={formUser.name}
                      onChange={(e) => setFormUser((u) => u && { ...u, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formUser.email}
                      onChange={(e) => setFormUser((u) => u && { ...u, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="settingsPhone">Phone</Label>
                    <Input
                      id="settingsPhone"
                      value={formUser.phone ?? ""}
                      onChange={(e) => setFormUser((u) => u && { ...u, phone: e.target.value })}
                    />
                  </div>
                  <Button onClick={handleSaveAccount} disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                  </Button>
                </CardContent>
              </Card>
            </FadeIn>
          </TabsContent>

          <TabsContent value="notifications">
            <FadeIn>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Control how you receive alerts</CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border">
                  <ToggleRow
                    icon={Smartphone}
                    label="Push Notifications"
                    description="Receive alerts on your device"
                    checked={prefs.pushEnabled}
                    onChange={(v) => updatePref("pushEnabled", v)}
                  />
                  <ToggleRow
                    icon={Bell}
                    label="SMS Alerts"
                    description="Text messages for critical updates"
                    checked={prefs.smsEnabled}
                    onChange={(v) => updatePref("smsEnabled", v)}
                  />
                  <ToggleRow
                    icon={Bell}
                    label="Email Notifications"
                    description="Summary emails and receipts"
                    checked={prefs.emailEnabled}
                    onChange={(v) => updatePref("emailEnabled", v)}
                  />
                  <ToggleRow
                    icon={Shield}
                    label="Emergency Alerts"
                    description="Always-on alerts during active SOS"
                    checked={prefs.emergencyAlerts}
                    onChange={(v) => updatePref("emergencyAlerts", v)}
                  />
                  <ToggleRow
                    icon={Volume2}
                    label="Sound Alerts"
                    description="Play sound for emergency notifications"
                    checked={prefs.soundEnabled}
                    onChange={(v) => updatePref("soundEnabled", v)}
                  />
                </CardContent>
              </Card>
            </FadeIn>
          </TabsContent>

          <TabsContent value="appearance">
            <FadeIn>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Appearance</CardTitle>
                  <CardDescription>Customize how RapidAid looks</CardDescription>
                </CardHeader>
                <CardContent>
                  <StaggerContainer className="grid grid-cols-3 gap-3">
                    {(["light", "dark", "system"] as const).map((mode) => (
                      <StaggerItem key={mode}>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setTheme(mode)}
                          className={cn(
                            "flex flex-col items-center gap-2 rounded-xl border p-4 transition-all cursor-pointer",
                            theme === mode
                              ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                              : "border-border hover:border-primary/40"
                          )}
                        >
                          <Moon className="h-6 w-6" />
                          <span className="text-sm font-medium capitalize">{mode}</span>
                        </motion.button>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </CardContent>
              </Card>
            </FadeIn>
          </TabsContent>

          <TabsContent value="security">
            <FadeIn>
              <div className="space-y-4">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="h-5 w-5" />
                      Password
                    </CardTitle>
                    <CardDescription>Manage your account password</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline">Change Password</Button>
                  </CardContent>
                </Card>

                <Card className="glass-card border-destructive/20">
                  <CardHeader>
                    <CardTitle className="text-destructive">Danger Zone</CardTitle>
                    <CardDescription>Irreversible account actions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="destructive" onClick={handleLogout} className="gap-2">
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </FadeIn>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
