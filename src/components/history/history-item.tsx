"use client";

import type { StoredLookup } from "@/types/enrichment";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface HistoryItemProps {
  lookup: StoredLookup;
  onDelete: (id: string) => void;
}

export function HistoryItem({ lookup, onDelete }: HistoryItemProps) {
  const date = new Date(lookup.timestamp);

  return (
    <Card>
      <CardContent className="flex items-center gap-4 py-4">
        {lookup.result?.photoUrl ? (
          <img
            src={lookup.result.photoUrl}
            alt={lookup.result.name}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground">
            {lookup.input.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate font-medium">
              {lookup.result?.name || lookup.input.name}
            </p>
            <Badge variant="outline" className="text-xs">
              {lookup.source}
            </Badge>
            {lookup.result && (
              <Badge variant="secondary" className="text-xs">
                {lookup.result.confidence}
              </Badge>
            )}
          </div>
          <p className="truncate text-sm text-muted-foreground">
            {lookup.result
              ? [lookup.result.title, lookup.result.company]
                  .filter(Boolean)
                  .join(" at ") || "No details"
              : lookup.error || "No results"}
          </p>
        </div>

        <p className="shrink-0 text-xs text-muted-foreground">
          {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </p>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(lookup.id)}
          className="shrink-0 text-muted-foreground hover:text-destructive"
        >
          Delete
        </Button>
      </CardContent>
    </Card>
  );
}
