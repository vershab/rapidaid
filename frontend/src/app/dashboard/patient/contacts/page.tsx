"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Plus, Star, Trash2, UserPlus, Users } from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ApiErrorState } from "@/components/ui/api-state";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import {
  addEmergencyContact,
  deleteEmergencyContact,
  getEmergencyContacts,
} from "@/services/user.service";
import { getApiErrorMessage } from "@/lib/api";
import { cn } from "@/lib/utils";

type EmergencyContact = {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  isPrimary: boolean;
};

const emptyContact: Omit<EmergencyContact, "id"> = {
  name: "",
  relationship: "",
  phone: "",
  email: "",
  isPrimary: false,
};

export default function PatientContactsPage() {
  const fetchContacts = useCallback(() => getEmergencyContacts(), []);
  const { data, loading, error, retry, refetch } = useAsyncData(fetchContacts, []);
  const contacts = data ?? [];

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyContact);
  const [saving, setSaving] = useState(false);

  function openAdd() {
    setEditingId(null);
    setForm(emptyContact);
    setDialogOpen(true);
  }

  function openEdit(contact: EmergencyContact) {
    setEditingId(contact.id);
    setForm({
      name: contact.name,
      relationship: contact.relationship,
      phone: contact.phone,
      email: contact.email ?? "",
      isPrimary: contact.isPrimary,
    });
    setDialogOpen(true);
  }

  async function handleSave() {
    if (!form.name || !form.phone) {
      toast.error("Name and phone are required");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        toast.error("Contact updates are not supported yet. Delete and re-add the contact.");
      } else {
        await addEmergencyContact({
          name: form.name,
          relationship: form.relationship,
          phone: form.phone,
          isPrimary: form.isPrimary,
        });
        toast.success("Contact added");
        await refetch();
      }
      setDialogOpen(false);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteEmergencyContact(id);
      toast.success("Contact removed");
      await refetch();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  }

  function setPrimary(_id: string) {
    toast.error("Setting primary contact requires backend support");
  }

  if (loading) {
    return (
      <DashboardLayout role="patient" title="Emergency Contacts" subtitle="Loading...">
        <CardSkeleton />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="patient" title="Emergency Contacts" subtitle="People notified during SOS">
        <ApiErrorState message={error} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      role="patient"
      title="Emergency Contacts"
      subtitle="People notified automatically during an SOS"
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <FadeIn>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{contacts.length} contacts saved</p>
                <p className="text-sm text-muted-foreground">
                  {contacts.filter((c) => c.isPrimary).length} primary contact
                </p>
              </div>
            </div>
            <Button onClick={openAdd} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Contact
            </Button>
          </div>
        </FadeIn>

        <StaggerContainer className="space-y-4">
          <AnimatePresence mode="popLayout">
            {contacts.map((contact) => (
              <StaggerItem key={contact.id}>
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <Card
                    className={cn(
                      "glass-card transition-all hover:shadow-md",
                      contact.isPrimary && "ring-2 ring-primary/20 border-primary/30"
                    )}
                  >
                    <CardContent className="flex items-center gap-4 p-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold shrink-0">
                        {contact.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold">{contact.name}</p>
                          {contact.isPrimary && (
                            <Badge variant="default" className="gap-1">
                              <Star className="h-3 w-3 fill-current" />
                              Primary
                            </Badge>
                          )}
                          <Badge variant="outline">{contact.relationship}</Badge>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-1.5 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5" />
                            {contact.phone}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {!contact.isPrimary && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setPrimary(contact.id)}
                            title="Set as primary"
                          >
                            <Star className="h-4 w-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" onClick={() => openEdit(contact)}>
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(contact.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            ))}
          </AnimatePresence>
        </StaggerContainer>

        {contacts.length === 0 && (
          <Card className="glass-card">
            <CardContent className="flex flex-col items-center py-12 text-center">
              <UserPlus className="h-12 w-12 text-muted-foreground/40 mb-4" />
              <CardTitle className="text-base">No emergency contacts</CardTitle>
              <CardDescription className="mt-2">
                Add people who should be notified during an emergency
              </CardDescription>
              <Button onClick={openAdd} className="mt-4 gap-2">
                <Plus className="h-4 w-4" />
                Add First Contact
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Contact" : "Add Emergency Contact"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Sarah Morgan"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="relationship">Relationship</Label>
              <Input
                id="relationship"
                value={form.relationship}
                onChange={(e) => setForm((f) => ({ ...f, relationship: e.target.value }))}
                placeholder="Spouse, Parent, Friend..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Phone</Label>
              <Input
                id="contactPhone"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Email (optional)</Label>
              <Input
                id="contactEmail"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="email@example.com"
              />
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isPrimary}
                onChange={(e) => setForm((f) => ({ ...f, isPrimary: e.target.checked }))}
                className="h-4 w-4 rounded accent-primary"
              />
              <span className="text-sm">Set as primary contact</span>
            </label>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : editingId ? "Update" : "Add Contact"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
