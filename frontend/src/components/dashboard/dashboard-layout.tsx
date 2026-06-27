"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { useAuthStore, useUIStore } from "@/store";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { PageTransition } from "@/components/ui/motion";
import type { UserRole } from "@/types";
import { ChatbotWidget } from "@/components/features/chatbot/chatbot-widget";
import { VoiceAssistant } from "@/components/features/voice/voice-assistant";
import { AuthGuard } from "@/components/auth/auth-guard";
import { connectSocket, disconnectSocket } from "@/services/socket.service";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: UserRole;
  title: string;
  subtitle?: string;
}

export function DashboardLayout({
  children,
  role,
  title,
  subtitle,
}: DashboardLayoutProps) {
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const { token } = useAuthStore();

  useEffect(() => {
    connectSocket(token ?? undefined);
    return () => disconnectSocket();
  }, [token]);

  return (
    <AuthGuard allowedRoles={[role]}>
    <div className="flex h-screen overflow-hidden bg-background">
      <div className={cn("hidden lg:flex", !sidebarOpen && "lg:hidden")}>
        <Sidebar role={role} />
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative w-64 h-full" onClick={(e) => e.stopPropagation()}>
            <Sidebar role={role} />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar title={title} subtitle={subtitle} />
        <main className="flex-1 overflow-y-auto p-6">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>

      <ChatbotWidget />
      <VoiceAssistant />
    </div>
    </AuthGuard>
  );
}
