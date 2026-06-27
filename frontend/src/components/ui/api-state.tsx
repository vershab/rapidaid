"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ApiErrorStateProps {
  message?: string;
  onRetry?: () => void;
  title?: string;
}

export function ApiErrorState({
  message = "Unable to load data from the server.",
  onRetry,
  title = "Something went wrong",
}: ApiErrorStateProps) {
  return (
    <Card className="border-destructive/30">
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
          <AlertCircle className="h-6 w-6 text-destructive" />
        </div>
        <h3 className="font-semibold text-lg mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground max-w-md mb-4">{message}</p>
        {onRetry && (
          <Button variant="outline" onClick={onRetry} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Retry
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

interface ApiUnavailableStateProps {
  endpoint: string;
  title?: string;
}

export function ApiUnavailableState({
  endpoint,
  title = "Backend API not available",
}: ApiUnavailableStateProps) {
  return (
    <Card className="border-amber-500/30 bg-amber-500/5">
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        <div className="h-12 w-12 rounded-full bg-amber-500/10 flex items-center justify-center mb-4">
          <AlertCircle className="h-6 w-6 text-amber-600" />
        </div>
        <h3 className="font-semibold text-lg mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          {/* TODO: Implement backend route {endpoint} */}
          Waiting for backend route: <code className="text-xs">{endpoint}</code>
        </p>
      </CardContent>
    </Card>
  );
}
