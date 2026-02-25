"use client";

import { useState } from "react";
import type { EnrichmentInput } from "@/types/enrichment";
import { useBatchEnrichment } from "@/hooks/use-batch-enrichment";
import { useApiKey } from "@/hooks/use-api-key";
import { CSVUpload } from "@/components/batch/csv-upload";
import { BatchProgress } from "@/components/batch/batch-progress";
import { BatchResultsTable } from "@/components/batch/batch-results-table";
import { CSVDownloadButton } from "@/components/batch/csv-download-button";
import { Button } from "@/components/ui/button";

export default function BatchPage() {
  const { loading, results, error, enrich, reset } = useBatchEnrichment();
  const { apiKey } = useApiKey();
  const [parsed, setParsed] = useState<EnrichmentInput[] | null>(null);

  function handleParsed(people: EnrichmentInput[]) {
    setParsed(people);
    reset();
  }

  function handleEnrich() {
    if (parsed) {
      enrich(parsed, apiKey);
    }
  }

  function handleReset() {
    setParsed(null);
    reset();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Batch Enrichment</h1>
        <p className="text-muted-foreground">
          Upload a CSV file to enrich multiple people at once. Max 100 per batch.
        </p>
      </div>

      {!apiKey && (
        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
          <p className="text-sm text-yellow-800">
            Enter your Exa API key in the header to get started.
          </p>
        </div>
      )}

      <CSVUpload onParsed={handleParsed} disabled={loading || !apiKey} />

      {parsed && !loading && results.length === 0 && (
        <div className="flex items-center gap-3 rounded-lg border p-4">
          <p className="flex-1 text-sm">
            Found <strong>{parsed.length}</strong>{" "}
            {parsed.length === 1 ? "person" : "people"} in CSV. Ready to
            enrich.
          </p>
          <Button onClick={handleEnrich} disabled={!apiKey}>
            Start Enrichment
          </Button>
        </div>
      )}

      {loading && parsed && <BatchProgress total={parsed.length} />}

      {error && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {results.length > 0 && (
        <>
          <div className="flex gap-2">
            <CSVDownloadButton results={results} />
            <Button variant="outline" onClick={handleReset}>
              New Batch
            </Button>
          </div>
          <BatchResultsTable results={results} />
        </>
      )}
    </div>
  );
}
