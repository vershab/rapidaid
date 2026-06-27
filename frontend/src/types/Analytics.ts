export interface DashboardStats {
  totalEmergencies: number;
  activeEmergencies: number;
  avgResponseTime: number;
  successRate: number;
}

export interface AdminAnalytics {
  emergencies: { date: string; count: number }[];
  responseTime: { date: string; avg: number }[];
  byType: { type: string; count: number }[];
  bySeverity: { severity: string; count: number }[];
}

export interface AIDashboardData {
  severityDistribution: { severity: string; count: number }[];
  demandForecast: { hour: string; demand: number }[];
  hotspots: { lat: number; lng: number; intensity: number }[];
  etaAccuracy: number;
  avgResponseTime: number;
}

export interface HospitalAnalytics {
  admissions: { date: string; count: number }[];
  bedUtilization: { date: string; rate: number }[];
  avgWaitTime: number;
  peakHours: { hour: string; count: number }[];
}
