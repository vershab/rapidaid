import type { Driver, Emergency, Notification, User } from "@/types";

export const MOCK_USER: User = {
  id: "pat-001",
  email: "alex.morgan@email.com",
  name: "Alex Morgan",
  role: "patient",
  phone: "+1 (555) 234-5678",
  avatar: undefined,
  createdAt: "2024-03-15T10:00:00Z",
};

export interface MedicalProfile {
  bloodType: string;
  height: string;
  weight: string;
  allergies: string;
  medications: string;
  conditions: string;
  emergencyNotes: string;
  organDonor: boolean;
}

export const MOCK_MEDICAL_PROFILE: MedicalProfile = {
  bloodType: "O+",
  height: "175 cm",
  weight: "72 kg",
  allergies: "Penicillin, Shellfish",
  medications: "Lisinopril 10mg daily, Metformin 500mg twice daily",
  conditions: "Type 2 Diabetes, Hypertension",
  emergencyNotes: "Carries EpiPen. Prefers AIIMS Hospital if possible.",
  organDonor: true,
};

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  isPrimary: boolean;
}

export const MOCK_CONTACTS: EmergencyContact[] = [
  {
    id: "c1",
    name: "Sarah Morgan",
    relationship: "Spouse",
    phone: "+1 (555) 987-6543",
    email: "sarah.m@email.com",
    isPrimary: true,
  },
  {
    id: "c2",
    name: "James Morgan",
    relationship: "Brother",
    phone: "+1 (555) 456-7890",
    isPrimary: false,
  },
  {
    id: "c3",
    name: "Dr. Priya Sharma",
    relationship: "Primary Care",
    phone: "+1 (555) 321-0987",
    email: "dr.sharma@clinic.com",
    isPrimary: false,
  },
];

export const MOCK_DRIVER: Driver = {
  id: "drv-042",
  name: "Rajesh Kumar",
  phone: "+91 98765 43210",
  vehicleNumber: "DL-01-AB-1234",
  vehicleType: "Advanced Life Support",
  rating: 4.9,
  isAvailable: false,
  location: { lat: 28.6205, lng: 77.215, address: "Ring Road, New Delhi" },
};

export const MOCK_ACTIVE_EMERGENCY: Emergency = {
  id: "emg-789",
  type: "cardiac",
  status: "en_route",
  severity: "high",
  location: {
    lat: 28.6139,
    lng: 77.209,
    address: "Connaught Place, New Delhi",
  },
  symptoms: "Chest pain, shortness of breath",
  patientId: "pat-001",
  driverId: "drv-042",
  eta: 8,
  createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
  updatedAt: new Date().toISOString(),
};

export const MOCK_EMERGENCIES: Emergency[] = [
  {
    id: "emg-001",
    type: "accident",
    status: "completed",
    severity: "medium",
    location: { lat: 28.5355, lng: 77.391, address: "Noida Sector 18" },
    symptoms: "Minor lacerations, possible fracture",
    patientId: "pat-001",
    driverId: "drv-012",
    eta: 0,
    createdAt: "2025-11-02T14:30:00Z",
    updatedAt: "2025-11-02T15:45:00Z",
  },
  {
    id: "emg-002",
    type: "breathing",
    status: "completed",
    severity: "high",
    location: { lat: 28.6139, lng: 77.209, address: "Karol Bagh, Delhi" },
    symptoms: "Severe asthma attack",
    patientId: "pat-001",
    driverId: "drv-028",
    createdAt: "2025-09-18T08:15:00Z",
    updatedAt: "2025-09-18T09:00:00Z",
  },
  {
    id: "emg-003",
    type: "cardiac",
    status: "cancelled",
    severity: "low",
    location: { lat: 28.7041, lng: 77.1025, address: "Rohini, Delhi" },
    symptoms: "False alarm - anxiety related",
    patientId: "pat-001",
    createdAt: "2025-07-22T19:00:00Z",
    updatedAt: "2025-07-22T19:20:00Z",
  },
  {
    id: "emg-004",
    type: "stroke",
    status: "completed",
    severity: "critical",
    location: { lat: 28.4595, lng: 77.0266, address: "Gurgaon Sector 29" },
    symptoms: "Facial drooping, slurred speech",
    patientId: "pat-001",
    driverId: "drv-015",
    hospitalId: "hosp-003",
    createdAt: "2025-05-10T11:20:00Z",
    updatedAt: "2025-05-10T12:30:00Z",
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    title: "Ambulance En Route",
    message: "Rajesh Kumar is 8 minutes away. Stay calm and keep your phone accessible.",
    type: "emergency",
    read: false,
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  },
  {
    id: "n2",
    title: "Emergency Dispatched",
    message: "Your SOS request has been received. Ambulance DL-01-AB-1234 assigned.",
    type: "success",
    read: false,
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
  },
  {
    id: "n3",
    title: "Profile Updated",
    message: "Your medical profile was successfully updated.",
    type: "info",
    read: true,
    createdAt: "2025-11-28T10:00:00Z",
  },
  {
    id: "n4",
    title: "Response Time Improved",
    message: "Average response time in your area improved by 15% this month.",
    type: "info",
    read: true,
    createdAt: "2025-11-25T09:00:00Z",
  },
  {
    id: "n5",
    title: "Health Check Reminder",
    message: "It's been 6 months since your last check-up. Schedule an appointment.",
    type: "warning",
    read: true,
    createdAt: "2025-11-20T08:00:00Z",
  },
];

export const MOCK_RESPONSE_TREND = [
  { month: "Jul", time: 11.2 },
  { month: "Aug", time: 10.8 },
  { month: "Sep", time: 9.5 },
  { month: "Oct", time: 8.9 },
  { month: "Nov", time: 8.2 },
  { month: "Dec", time: 7.8 },
];

export const MOCK_TYPE_DISTRIBUTION = [
  { name: "Cardiac", value: 35, color: "#ef4444" },
  { name: "Accident", value: 28, color: "#f59e0b" },
  { name: "Breathing", value: 18, color: "#3b82f6" },
  { name: "Stroke", value: 12, color: "#8b5cf6" },
  { name: "Other", value: 7, color: "#64748b" },
];

export const EMERGENCY_TYPE_OPTIONS = [
  { value: "cardiac" as const, label: "Cardiac", icon: "❤️", description: "Chest pain, heart attack" },
  { value: "accident" as const, label: "Accident", icon: "🚗", description: "Road accident, fall" },
  { value: "stroke" as const, label: "Stroke", icon: "🧠", description: "Facial drooping, numbness" },
  { value: "breathing" as const, label: "Breathing", icon: "🫁", description: "Asthma, choking" },
  { value: "trauma" as const, label: "Trauma", icon: "🩹", description: "Severe injury, bleeding" },
  { value: "other" as const, label: "Other", icon: "⚠️", description: "Other emergency" },
];

export const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  dispatched: "Dispatched",
  en_route: "En Route",
  arrived: "Arrived",
  transporting: "Transporting",
  completed: "Completed",
  cancelled: "Cancelled",
};
