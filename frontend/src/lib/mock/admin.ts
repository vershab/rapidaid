export const mockDashboardStats = {
  totalEmergencies: 12847,
  activeEmergencies: 23,
  avgResponseTime: 42,
  successRate: 97.8,
};

export const mockUsers = [
  { id: "1", name: "Sarah Johnson", email: "sarah@email.com", role: "patient" as const, createdAt: "2024-01-15" },
  { id: "2", name: "Mike Chen", email: "mike@email.com", role: "driver" as const, createdAt: "2024-02-20" },
  { id: "3", name: "Metro General", email: "admin@metro.com", role: "hospital" as const, createdAt: "2024-01-10" },
  { id: "4", name: "Officer Wright", email: "wright@police.gov", role: "police" as const, createdAt: "2024-03-05" },
  { id: "5", name: "Admin User", email: "admin@rapidaid.com", role: "admin" as const, createdAt: "2024-01-01" },
];

export const mockEmergencies = [
  { id: "E001", type: "cardiac", status: "en_route", severity: "critical", patientId: "P001", createdAt: "2024-06-26T10:30:00Z" },
  { id: "E002", type: "accident", status: "dispatched", severity: "high", patientId: "P002", createdAt: "2024-06-26T10:15:00Z" },
  { id: "E003", type: "stroke", status: "completed", severity: "critical", patientId: "P003", createdAt: "2024-06-26T09:45:00Z" },
  { id: "E004", type: "breathing", status: "pending", severity: "medium", patientId: "P004", createdAt: "2024-06-26T10:45:00Z" },
];

export const mockAnalytics = {
  emergencies: [
    { date: "Mon", count: 45 }, { date: "Tue", count: 52 }, { date: "Wed", count: 38 },
    { date: "Thu", count: 61 }, { date: "Fri", count: 55 }, { date: "Sat", count: 72 }, { date: "Sun", count: 48 },
  ],
  responseTime: [
    { date: "Mon", avg: 44 }, { date: "Tue", avg: 41 }, { date: "Wed", avg: 46 },
    { date: "Thu", avg: 39 }, { date: "Fri", avg: 42 }, { date: "Sat", avg: 38 }, { date: "Sun", avg: 43 },
  ],
  byType: [
    { type: "Cardiac", count: 320 }, { type: "Accident", count: 280 },
    { type: "Stroke", count: 150 }, { type: "Trauma", count: 200 }, { type: "Other", count: 120 },
  ],
  bySeverity: [
    { severity: "Critical", count: 180 }, { severity: "High", count: 340 },
    { severity: "Medium", count: 420 }, { severity: "Low", count: 130 },
  ],
};

export const mockAIDashboard = {
  severityDistribution: [
    { severity: "Critical", count: 180 }, { severity: "High", count: 340 },
    { severity: "Medium", count: 420 }, { severity: "Low", count: 130 },
  ],
  demandForecast: [
    { hour: "6AM", demand: 12 }, { hour: "9AM", demand: 28 }, { hour: "12PM", demand: 35 },
    { hour: "3PM", demand: 42 }, { hour: "6PM", demand: 55 }, { hour: "9PM", demand: 38 }, { hour: "12AM", demand: 18 },
  ],
  hotspots: [
    { lat: 28.6139, lng: 77.209, intensity: 0.9 },
    { lat: 28.5355, lng: 77.391, intensity: 0.7 },
    { lat: 28.7041, lng: 77.1025, intensity: 0.5 },
  ],
  etaAccuracy: 94.2,
  avgResponseTime: 42,
};
