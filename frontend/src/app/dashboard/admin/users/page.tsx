"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { ApiErrorState } from "@/components/ui/api-state";
import { TableSkeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/hooks/use-async-data";
import { getUsers } from "@/services/admin.service";
import type { User } from "@/types";

const roleBadgeVariant: Record<string, "default" | "emergency" | "medical" | "warning" | "secondary"> = {
  patient: "emergency",
  driver: "default",
  hospital: "medical",
  police: "warning",
  admin: "secondary",
};

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const { data, loading, error, retry } = useAsyncData(
    useCallback(() => getUsers(), []),
    []
  );

  const users = data?.data ?? [];

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <DashboardLayout role="admin" title="Users" subtitle="Loading...">
        <TableSkeleton rows={8} />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="admin" title="Users" subtitle="Manage platform users">
        <ApiErrorState message={error} onRetry={retry} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="admin" title="Users" subtitle="Manage platform users">
      <div className="space-y-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search users..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">All Users ({filtered.length})</CardTitle></CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="pb-3 font-medium">Name</th>
                    <th className="pb-3 font-medium">Email</th>
                    <th className="pb-3 font-medium">Role</th>
                    <th className="pb-3 font-medium">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((user: User, i: number) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-border/50 hover:bg-muted/30"
                    >
                      <td className="py-3 font-medium">{user.name}</td>
                      <td className="py-3 text-muted-foreground">{user.email}</td>
                      <td className="py-3">
                        <Badge variant={roleBadgeVariant[user.role] || "outline"} className="capitalize">
                          {user.role}
                        </Badge>
                      </td>
                      <td className="py-3 text-muted-foreground">{user.createdAt}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
