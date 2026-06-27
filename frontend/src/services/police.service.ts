import api from "@/lib/api";
import type { Emergency } from "@/types/Emergency";

// TODO: Backend route GET /api/police/emergencies not implemented yet
export async function getActiveEmergencies(): Promise<Emergency[]> {
  const { data } = await api.get<Emergency[]>("/police/emergencies");
  return data;
}

// TODO: Backend route GET /api/police/ambulances not implemented yet
export async function getAmbulances(): Promise<
  {
    id: string;
    vehicleNumber: string;
    driverName: string;
    status: "available" | "busy" | "offline";
    location?: { lat: number; lng: number };
  }[]
> {
  const { data } = await api.get("/police/ambulances");
  return data;
}

// TODO: Backend route GET /api/police/corridor not implemented yet
export async function getGreenCorridor(): Promise<{
  active: boolean;
  emergencyId: string;
  route: string;
  clearanceLevel: string;
  etaReduction: string;
  checkpoints: number;
}> {
  const { data } = await api.get("/police/corridor");
  return data;
}

// TODO: Backend route POST /api/police/corridor/activate not implemented yet
export async function activateGreenCorridor(emergencyId: string): Promise<void> {
  await api.post("/police/corridor/activate", { emergencyId });
}

// TODO: Backend route POST /api/police/corridor/deactivate not implemented yet
export async function deactivateGreenCorridor(): Promise<void> {
  await api.post("/police/corridor/deactivate");
}

// TODO: Backend route GET /api/police/routes not implemented yet
export async function getPriorityRoutes(): Promise<
  { emergencyId: string; route: string; clearanceLevel: string; checkpoints: number }[]
> {
  const { data } = await api.get("/police/routes");
  return data;
}
