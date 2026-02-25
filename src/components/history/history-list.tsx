"use client";

import { useState } from "react";
import type { StoredLookup } from "@/types/enrichment";
import { HistoryItem } from "./history-item";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface HistoryListProps {
  lookups: StoredLookup[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function HistoryList({ lookups, onDelete, onClearAll }: HistoryListProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "single" | "batch">("all");
  const [clearDialogOpen, setClearDialogOpen] = useState(false);

  const filtered = lookups.filter((lookup) => {
    if (filter !== "all" && lookup.source !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      const name = (lookup.result?.name || lookup.input.name).toLowerCase();
      const company = (lookup.result?.company || lookup.input.company || "").toLowerCase();
      return name.includes(q) || company.includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="Search by name or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
        />
        <div className="flex gap-1">
          {(["all", "single", "batch"] as const).map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Button>
          ))}
        </div>
        {lookups.length > 0 && (
          <Dialog open={clearDialogOpen} onOpenChange={setClearDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="destructive" size="sm">
                Clear All
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Clear all history?</DialogTitle>
                <DialogDescription>
                  This will permanently delete all {lookups.length} saved lookups.
                  This action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setClearDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    onClearAll();
                    setClearDialogOpen(false);
                  }}
                >
                  Clear All
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">
          {lookups.length === 0
            ? "No lookups yet. Try enriching a person!"
            : "No results match your search."}
        </p>
      ) : (
        <div className="space-y-2">
          {filtered.map((lookup) => (
            <HistoryItem
              key={lookup.id}
              lookup={lookup}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
