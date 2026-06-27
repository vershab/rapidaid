import type { Driver, Emergency, Hospital, Notification } from "@/types";

export const MOCK_DRIVER: Driver = {
  id: "drv-001",
  name: "Rajesh Kumar",
  phone: "+91 98765 43210",
  vehicleNumber: "DL-01-AB-1234",
  vehicleType: "Advanced Life Support",
  rating: 4.8,
  isAvailable: true,
  location: { lat: 28.6139, lng: 77.209, address: "Connaught Place, New Delhi" },
};

export const MOCK_DRIVER_STATS = {
  todayTrips: 7,
  totalTrips: 342,
  rating: 4.8,
  avgResponseTime: 4.2,
};

export const MOCK_INCOMING_REQUEST: Emergency = {
  id: "emg-1042",
  type: "cardiac",
  status: "pending",
  severity: "critical",
  location: { lat: 28.6289, lng: 77.2065, address: "Karol Bagh, New Delhi" },
  symptoms: "Chest pain, difficulty breathing",
  patientId: "pat-8821",
  eta: 8,
  createdAt: new Date(Date.now() - 120000).toISOString(),
  updatedAt: new Date().toISOString(),
};

export const MOCK_CURRENT_TRIP: Emergency = {
  id: "emg-1038",
  type: "accident",
  status: "transporting",
  severity: "high",
  location: { lat: 28.5355, lng: 77.391, address: "Noida Sector 18" },
  symptoms: "Multiple trauma, conscious",
  notes: "Green corridor requested",
  patientId: "pat-7712",
  driverId: "drv-001",
  hospitalId: "hosp-001",
  eta: 12,
  createdAt: new Date(Date.now() - 1800000).toISOString(),
  updatedAt: new Date().toISOString(),
};

export const MOCK_HOSPITAL: Hospital = {
  id: "hosp-001",
  name: "Apollo Emergency Centre",
  address: "Sarita Vihar, New Delhi",
  phone: "+91 11 2692 5858",
  beds: { total: 120, available: 34, icu: 12 },
  location: { lat: 28.5244, lng: 77.2895 },
};

export const MOCK_HOSPITAL_STATS = {
  incomingPatients: 5,
  icuBeds: { total: 24, available: 6 },
  beds: { total: 120, available: 34 },
  doctors: { total: 48, available: 22 },
  ventilators: { total: 18, available: 7 },
};

export const MOCK_PATIENT_QUEUE: Emergency[] = [
  {
    id: "emg-1035",
    type: "stroke",
    status: "arrived",
    severity: "critical",
    location: { lat: 28.61, lng: 77.21, address: "AIIMS Trauma Bay" },
    symptoms: "Facial droop, slurred speech",
    patientId: "pat-6601",
    hospitalId: "hosp-001",
    createdAt: new Date(Date.now() - 900000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "emg-1032",
    type: "breathing",
    status: "arrived",
    severity: "high",
    location: { lat: 28.61, lng: 77.21, address: "ER Triage" },
    symptoms: "Severe asthma attack",
    patientId: "pat-5590",
    hospitalId: "hosp-001",
    createdAt: new Date(Date.now() - 2400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "emg-1029",
    type: "trauma",
    status: "transporting",
    severity: "medium",
    location: { lat: 28.55, lng: 77.25, address: "En route" },
    symptoms: "Fracture, stable vitals",
    patientId: "pat-4488",
    hospitalId: "hosp-001",
    eta: 6,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const MOCK_INCOMING_PATIENTS: Emergency[] = [
  MOCK_CURRENT_TRIP,
  {
    id: "emg-1040",
    type: "cardiac",
    status: "en_route",
    severity: "critical",
    location: { lat: 28.57, lng: 77.32, address: "Mayur Vihar Phase 3" },
    symptoms: "Cardiac arrest, CPR in progress",
    patientId: "pat-9934",
    driverId: "drv-002",
    hospitalId: "hosp-001",
    eta: 9,
    createdAt: new Date(Date.now() - 600000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const MOCK_EMERGENCIES: Emergency[] = [
  MOCK_INCOMING_REQUEST,
  MOCK_CURRENT_TRIP,
  ...MOCK_INCOMING_PATIENTS,
];

export const MOCK_AMBULANCES = [
  { id: "amb-1", driver: "Rajesh Kumar", vehicle: "DL-01-AB-1234", status: "transporting", eta: 12, location: { lat: 28.55, lng: 77.28 } },
  { id: "amb-2", driver: "Suresh Patel", vehicle: "DL-02-CD-5678", status: "en_route", eta: 9, location: { lat: 28.57, lng: 77.32 } },
  { id: "amb-3", driver: "Amit Singh", vehicle: "DL-03-EF-9012", status: "available", eta: 0, location: { lat: 28.61, lng: 77.21 } },
  { id: "amb-4", driver: "Vikram Rao", vehicle: "DL-04-GH-3456", status: "en_route", eta: 15, location: { lat: 28.5, lng: 77.35 } },
];

export const MOCK_GREEN_CORRIDOR = {
  active: true,
  emergencyId: "emg-1038",
  route: "Noida Sector 18 → Apollo Emergency Centre",
  clearanceLevel: "Priority Alpha",
  etaReduction: "42%",
  checkpoints: 6,
  activatedAt: new Date(Date.now() - 900000).toISOString(),
};

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", title: "New Emergency Request", message: "Critical cardiac case in Karol Bagh — 2.4 km away", type: "emergency", read: false, createdAt: new Date(Date.now() - 120000).toISOString() },
  { id: "n2", title: "Green Corridor Active", message: "Priority route cleared for EMG-1038", type: "warning", read: false, createdAt: new Date(Date.now() - 900000).toISOString() },
  { id: "n3", title: "Trip Completed", message: "Patient delivered to Apollo Emergency Centre", type: "success", read: true, createdAt: new Date(Date.now() - 7200000).toISOString() },
  { id: "n4", title: "System Update", message: "RapidAid v2.1 deployed with improved routing", type: "info", read: true, createdAt: new Date(Date.now() - 86400000).toISOString() },
];

export const MOCK_PERFORMANCE_CHART = [
  { day: "Mon", trips: 6, rating: 4.7, responseTime: 4.5 },
  { day: "Tue", trips: 8, rating: 4.8, responseTime: 4.1 },
  { day: "Wed", trips: 5, rating: 4.9, responseTime: 3.8 },
  { day: "Thu", trips: 9, rating: 4.8, responseTime: 4.0 },
  { day: "Fri", trips: 7, rating: 4.8, responseTime: 4.2 },
  { day: "Sat", trips: 4, rating: 4.9, responseTime: 3.5 },
  { day: "Sun", trips: 3, rating: 5.0, responseTime: 3.2 },
];

export const MOCK_HOSPITAL_ANALYTICS = {
  admissions: [
    { date: "Mon", count: 18 },
    { date: "Tue", count: 24 },
    { date: "Wed", count: 21 },
    { date: "Thu", count: 28 },
    { date: "Fri", count: 22 },
    { date: "Sat", count: 15 },
    { date: "Sun", count: 12 },
  ],
  byType: [
    { type: "Cardiac", count: 32 },
    { type: "Trauma", count: 28 },
    { type: "Stroke", count: 18 },
    { type: "Respiratory", count: 22 },
    { type: "Other", count: 14 },
  ],
  bedUtilization: [
    { hour: "00", icu: 75, general: 62 },
    { hour: "06", icu: 80, general: 68 },
    { hour: "12", icu: 92, general: 78 },
    { hour: "18", icu: 88, general: 72 },
  ],
};

export const CHART_COLORS = {
  primary: "#3b82f6",
  medical: "#10b981",
  emergency: "#ef4444",
  warning: "#f59e0b",
  muted: "#64748b",
};
