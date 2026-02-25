"use client";

import { useHistory } from "@/hooks/use-history";
import { HistoryList } from "@/components/history/history-list";

export default function HistoryPage() {
  const { lookups, deleteLookup, clearAll } = useHistory();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Lookup History</h1>
        <p className="text-muted-foreground">
          Browse past enrichment lookups stored in your browser.
          {lookups.length > 0 && ` ${lookups.length} total.`}
        </p>
      </div>

      <HistoryList
        lookups={lookups}
        onDelete={deleteLookup}
        onClearAll={clearAll}
      />
    </div>
  );
}
