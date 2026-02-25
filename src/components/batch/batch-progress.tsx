"use client";

import { Card, CardContent } from "@/components/ui/card";

interface BatchProgressProps {
  total: number;
}

export function BatchProgress({ total }: BatchProgressProps) {
  return (
    <Card>
      <CardContent className="py-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Processing {total} {total === 1 ? "person" : "people"}...
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div className="h-full animate-pulse rounded-full bg-primary" style={{ width: "100%" }} />
          </div>
          <p className="text-xs text-muted-foreground">
            This may take a moment. Please don&apos;t close the page.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
