import type { EmergencyStatus, EmergencyType } from "@/types";

export const EMERGENCY_TYPE_OPTIONS: {
  value: EmergencyType;
  label: string;
  icon: string;
  description: string;
}[] = [
  { value: "cardiac", label: "Cardiac", icon: "❤️", description: "Heart attack, chest pain" },
  { value: "stroke", label: "Stroke", icon: "🧠", description: "Sudden weakness, speech issues" },
  { value: "breathing", label: "Breathing", icon: "🫁", description: "Difficulty breathing" },
  { value: "accident", label: "Accident", icon: "🚗", description: "Road or workplace accident" },
  { value: "trauma", label: "Trauma", icon: "🩹", description: "Severe injury or bleeding" },
  { value: "other", label: "Other", icon: "⚠️", description: "Other medical emergency" },
];

export const STATUS_LABELS: Record<EmergencyStatus, string> = {
  pending: "Pending",
  dispatched: "Dispatched",
  en_route: "En Route",
  arrived: "Arrived",
  transporting: "Transporting",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const EMERGENCY_TYPE_TO_AI: Record<EmergencyType, string> = {
  cardiac: "heart attack",
  stroke: "stroke",
  breathing: "breathing difficulty",
  accident: "accident",
  trauma: "accident",
  other: "general emergency",
};
