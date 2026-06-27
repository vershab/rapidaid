export type {
  UserRole,
  User,
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  PaginatedResponse,
} from "./User";

export type {
  EmergencyType,
  EmergencyStatus,
  EmergencySeverity,
  Emergency,
  CreateEmergencyPayload,
  TrackEmergencyResponse,
} from "./Emergency";

export type { GeoLocation, Trip } from "./Trip";

export type { Driver, DriverStats } from "./Driver";

export type { Hospital, HospitalStats } from "./Hospital";

export type { NotificationType, Notification } from "./Notification";

export type {
  AIHealthResponse,
  SeverityPredictionRequest,
  SeverityPredictionResponse,
  ETAPredictionRequest,
  ETAPredictionResponse,
  HospitalRecommendationRequest,
  HospitalRecommendationResponse,
  AmbulanceAssignmentResponse,
  ChatMessage,
} from "./AI";

export type {
  DashboardStats,
  AdminAnalytics,
  AIDashboardData,
  HospitalAnalytics,
} from "./Analytics";
