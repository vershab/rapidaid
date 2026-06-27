import api from "@/lib/api";
import type { User } from "@/types/User";

// TODO: Backend route GET /api/auth/profile not implemented yet
export async function getProfile(): Promise<User> {
  const { data } = await api.get<User>("/auth/profile");
  return data;
}

// TODO: Backend route PUT /api/auth/profile not implemented yet
export async function updateProfile(payload: Partial<User>): Promise<User> {
  const { data } = await api.put<User>("/auth/profile", payload);
  return data;
}

// TODO: Backend route GET /api/users/:id not implemented yet
export async function getUserById(id: string): Promise<User> {
  const { data } = await api.get<User>(`/users/${id}`);
  return data;
}

// TODO: Backend route GET /api/users/contacts not implemented yet
export async function getEmergencyContacts(): Promise<
  { id: string; name: string; relationship: string; phone: string; isPrimary: boolean }[]
> {
  const { data } = await api.get("/users/contacts");
  return data;
}

// TODO: Backend route POST /api/users/contacts not implemented yet
export async function addEmergencyContact(payload: {
  name: string;
  relationship: string;
  phone: string;
  isPrimary?: boolean;
}): Promise<{ id: string; name: string; relationship: string; phone: string; isPrimary: boolean }> {
  const { data } = await api.post("/users/contacts", payload);
  return data;
}

// TODO: Backend route DELETE /api/users/contacts/:id not implemented yet
export async function deleteEmergencyContact(id: string): Promise<void> {
  await api.delete(`/users/contacts/${id}`);
}

// TODO: Backend route GET /api/users/medical-profile not implemented yet
export async function getMedicalProfile(): Promise<{
  bloodType?: string;
  allergies?: string;
  conditions?: string;
  medications?: string;
  notes?: string;
  height?: string;
  weight?: string;
  emergencyPhone?: string;
}> {
  const { data } = await api.get("/users/medical-profile");
  return data;
}

// TODO: Backend route PUT /api/users/medical-profile not implemented yet
export async function updateMedicalProfile(
  payload: Record<string, string | undefined>
): Promise<Record<string, string | undefined>> {
  const { data } = await api.put("/users/medical-profile", payload);
  return data;
}
