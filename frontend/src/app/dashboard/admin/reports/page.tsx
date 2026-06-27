"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Loader2 } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getReports } from "@/services/admin.service";
import { getApiErrorMessage } from "@/lib/api";
import toast from "react-hot-toast";

const reports = [
  { id: "monthly", title: "Monthly Emergency Report", desc: "Complete overview of all emergencies this month" },
  { id: "response", title: "Response Time Analysis", desc: "Detailed response time metrics and trends" },
  { id: "drivers", title: "Driver Performance Report", desc: "Individual driver stats and ratings" },
  { id: "hospitals", title: "Hospital Capacity Report", desc: "Bed utilization and patient flow analysis" },
  { id: "ai", title: "AI Accuracy Report", desc: "ML model performance and prediction accuracy" },
];

export default function AdminReportsPage() {
  const [loading, setLoading] = useState<string | null>(null);

  async function downloadReport(id: string) {
    setLoading(id);
    try {
      await getReports(id);
      toast.success("Report generated successfully");
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(null);
    }
  }

  return (
    <DashboardLayout role="admin" title="Reports" subtitle="Generate and download reports">
      <div className="grid md:grid-cols-2 gap-4">
        {reports.map((report, i) => (
          <motion.div key={report.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="hover:border-primary/20 transition-colors">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{report.title}</CardTitle>
                    <CardDescription className="mt-1">{report.desc}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadReport(report.id)}
                  disabled={loading === report.id}
                >
                  {loading === report.id ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Download className="h-4 w-4 mr-2" />
                  )}
                  Download
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </DashboardLayout>
  );
}
