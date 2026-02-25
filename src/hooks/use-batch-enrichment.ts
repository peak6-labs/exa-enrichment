"use client";

import { useState } from "react";
import type {
  EnrichmentInput,
  EnrichedPerson,
  BatchEnrichmentResponse,
} from "@/types/enrichment";
import { saveLookups } from "@/lib/storage";

interface BatchResult {
  input: EnrichmentInput;
  result: EnrichedPerson | null;
  error: string | null;
}

interface UseBatchEnrichmentReturn {
  loading: boolean;
  results: BatchResult[];
  error: string | null;
  enrich: (people: EnrichmentInput[], apiKey?: string | null) => Promise<void>;
  reset: () => void;
}

export function useBatchEnrichment(): UseBatchEnrichmentReturn {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<BatchResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function enrich(people: EnrichmentInput[], apiKey?: string | null) {
    setLoading(true);
    setResults([]);
    setError(null);

    try {
      const response = await fetch("/api/enrich-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ people, apiKey: apiKey || undefined }),
      });

      const data = (await response.json()) as
        | BatchEnrichmentResponse
        | { error: string };

      if (!response.ok) {
        throw new Error(
          "error" in data ? data.error : "Batch enrichment failed"
        );
      }

      const batchResults = (data as BatchEnrichmentResponse).results;
      setResults(batchResults);

      // Save all to history
      const lookups = batchResults.map((r) => ({
        id: crypto.randomUUID(),
        input: r.input,
        result: r.result,
        error: r.error,
        timestamp: Date.now(),
        source: "batch" as const,
      }));
      saveLookups(lookups);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "An error occurred";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResults([]);
    setError(null);
  }

  return { loading, results, error, enrich, reset };
}
