export interface AIHealthResponse {
  status: string;
  message: string;
}

export interface SeverityPredictionRequest {
  symptoms: string;
}

export interface SeverityPredictionResponse {
  severity: string;
  score: number;
}

export interface ETAPredictionRequest {
  distance: number;
  speed: number;
}

export interface ETAPredictionResponse {
  eta_minutes: number;
}

export interface HospitalRecommendationRequest {
  emergency_type: string;
}

export interface HospitalRecommendationResponse {
  recommended_hospital: string;
}

export interface AmbulanceAssignmentResponse {
  driver: string;
  ambulance_number: string;
  distance_km: number;
  eta_minutes: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
