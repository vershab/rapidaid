import aiApi from "@/lib/ai-api";
import type {
  AIHealthResponse,
  AmbulanceAssignmentResponse,
  ETAPredictionRequest,
  ETAPredictionResponse,
  HospitalRecommendationRequest,
  HospitalRecommendationResponse,
  SeverityPredictionRequest,
  SeverityPredictionResponse,
} from "@/types/AI";

/** GET / — AI service health check */
export async function getAIHealth(): Promise<AIHealthResponse> {
  const { data } = await aiApi.get<AIHealthResponse>("/");
  return data;
}

/** POST /predict-severity */
export async function predictSeverity(
  payload: SeverityPredictionRequest
): Promise<SeverityPredictionResponse> {
  const { data } = await aiApi.post<SeverityPredictionResponse>(
    "/predict-severity",
    payload
  );
  return data;
}

/** POST /predict-eta */
export async function predictETA(payload: ETAPredictionRequest): Promise<ETAPredictionResponse> {
  const { data } = await aiApi.post<ETAPredictionResponse>("/predict-eta", payload);
  return data;
}

/** POST /recommend-hospital */
export async function recommendHospital(
  payload: HospitalRecommendationRequest
): Promise<HospitalRecommendationResponse> {
  const { data } = await aiApi.post<HospitalRecommendationResponse>(
    "/recommend-hospital",
    payload
  );
  return data;
}

/** GET /assign-ambulance */
export async function assignAmbulance(): Promise<AmbulanceAssignmentResponse> {
  const { data } = await aiApi.get<AmbulanceAssignmentResponse>("/assign-ambulance");
  return data;
}

// TODO: Backend route GET /api/ai/demand-forecast not implemented yet (Express proxy)
export async function getDemandForecast(): Promise<{
  forecast: { hour: string; demand: number }[];
}> {
  throw new Error("TODO: GET /api/ai/demand-forecast — backend route not implemented");
}

// TODO: Backend route GET /api/ai/hotspots not implemented yet
export async function getHotspots(): Promise<{
  hotspots: { lat: number; lng: number; intensity: number }[];
}> {
  throw new Error("TODO: GET /api/ai/hotspots — backend route not implemented");
}

// TODO: Backend route GET /api/ai/eta-accuracy not implemented yet
export async function getEtaAccuracy(): Promise<{
  accuracy: number;
  predictions: { predicted: number; actual: number; date: string }[];
}> {
  throw new Error("TODO: GET /api/ai/eta-accuracy — backend route not implemented");
}

// TODO: Backend route GET /api/ai/response-time not implemented yet
export async function getResponseTimeAnalytics(): Promise<{
  avgResponseTime: number;
  trend: { date: string; avg: number }[];
}> {
  throw new Error("TODO: GET /api/ai/response-time — backend route not implemented");
}

// TODO: Backend route GET /api/ai/severity-distribution not implemented yet
export async function getSeverityDistribution(): Promise<{
  distribution: { severity: string; count: number }[];
}> {
  throw new Error("TODO: GET /api/ai/severity-distribution — backend route not implemented");
}

// TODO: Backend route POST /api/ai/chat not implemented yet
export async function chatWithAI(_message: string): Promise<never> {
  throw new Error("TODO: POST /api/ai/chat — backend route not implemented");
}

// TODO: Backend route GET /api/ai/dashboard not implemented yet
export async function getAIDashboard(): Promise<never> {
  throw new Error("TODO: GET /api/ai/dashboard — backend route not implemented");
}
