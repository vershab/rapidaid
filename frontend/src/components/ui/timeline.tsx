"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  time: string;
  status?: "completed" | "active" | "pending";
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

export function Timeline({ items, className }: TimelineProps) {
  return (
    <div className={cn("space-y-0", className)}>
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex gap-4"
        >
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "h-3 w-3 rounded-full border-2",
                item.status === "completed" && "bg-medical border-medical",
                item.status === "active" && "bg-primary border-primary animate-pulse",
                item.status === "pending" && "bg-muted border-border"
              )}
            />
            {index < items.length - 1 && (
              <div className="w-0.5 flex-1 bg-border my-1 min-h-[40px]" />
            )}
          </div>
          <div className="pb-6">
            <p className="font-medium text-sm">{item.title}</p>
            {item.description && (
              <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
            )}
            <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
