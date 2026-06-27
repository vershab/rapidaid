"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Radio, Save, Shield } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FadeIn } from "@/components/ui/motion";
import toast from "react-hot-toast";

export default function PoliceSettingsPage() {
  const [station, setStation] = useState("Delhi Traffic Control — Sector 18");
  const [badge, setBadge] = useState("PC-2847");
  const [saving, setSaving] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Settings saved");
    setSaving(false);
  }

  return (
    <DashboardLayout role="police" title="Settings" subtitle="Control room preferences">
      <form onSubmit={handleSave} className="max-w-2xl space-y-6">
        <FadeIn>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Officer Profile
              </CardTitle>
              <CardDescription>Your control room identity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="station">Control Station</Label>
                <Input id="station" value={station} onChange={(e) => setStation(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="badge">Badge Number</Label>
                <Input id="badge" value={badge} onChange={(e) => setBadge(e.target.value)} />
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Radio className="h-5 w-5" />
                Alert Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: "emergency", label: "Emergency alerts", desc: "Critical incidents requiring immediate action" },
                { id: "corridor", label: "Green corridor updates", desc: "Route activation and clearance status" },
                { id: "ambulance", label: "Ambulance tracking", desc: "Unit status and ETA changes" },
              ].map((pref) => (
                <div key={pref.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium text-sm">{pref.label}</p>
                    <p className="text-xs text-muted-foreground">{pref.desc}</p>
                  </div>
                  <button
                    type="button"
                    className="relative h-6 w-12 rounded-full bg-primary"
                    aria-label={`Toggle ${pref.label}`}
                  >
                    <div className="absolute top-0.5 left-6 h-5 w-5 rounded-full bg-white shadow-md" />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.2}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Sound
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                {["Standard", "Urgent", "Silent"].map((mode) => (
                  <Button key={mode} type="button" variant={mode === "Urgent" ? "emergency" : "outline"} size="sm">
                    {mode}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button type="submit" variant="default" disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </motion.div>
      </form>
    </DashboardLayout>
  );
}
