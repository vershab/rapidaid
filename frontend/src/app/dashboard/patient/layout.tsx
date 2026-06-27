import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Dashboard | RapidAid",
  description: "Manage emergencies, track ambulances, and access your medical profile.",
};

export default function PatientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
