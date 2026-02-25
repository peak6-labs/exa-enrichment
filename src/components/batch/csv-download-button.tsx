"use client";

import type { EnrichmentInput, EnrichedPerson } from "@/types/enrichment";
import { generateCSV } from "@/lib/csv";
import { Button } from "@/components/ui/button";

interface CSVDownloadButtonProps {
  results: { input: EnrichmentInput; result: EnrichedPerson | null }[];
}

export function CSVDownloadButton({ results }: CSVDownloadButtonProps) {
  function handleDownload() {
    const csv = generateCSV(results);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `enrichment-results-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Button onClick={handleDownload} variant="outline">
      Download CSV
    </Button>
  );
}
