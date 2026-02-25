"use client";

import { useState } from "react";
import type { EnrichmentInput, EnrichedPerson } from "@/types/enrichment";
import { saveLookup } from "@/lib/storage";

interface UseEnrichmentReturn {
  loading: boolean;
  result: EnrichedPerson | null;
  error: string | null;
  message: string | null;
  enrich: (input: EnrichmentInput, apiKey?: string | null) => Promise<void>;
  reset: () => void;
}

export function useEnrichment(): UseEnrichmentReturn {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EnrichedPerson | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function enrich(input: EnrichmentInput, apiKey?: string | null) {
    setLoading(true);
    setResult(null);
    setError(null);
    setMessage(null);

    try {
      const response = await fetch("/api/enrich", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, apiKey: apiKey || undefined }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Enrichment failed");
      }

      setResult(data.result);
      if (!data.result) {
        setMessage(data.message || "No results found");
      }

      saveLookup({
        id: crypto.randomUUID(),
        input,
        result: data.result,
        error: data.result ? null : (data.message || "No results found"),
        timestamp: Date.now(),
        source: "single",
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "An error occurred";
      setError(msg);

      saveLookup({
        id: crypto.randomUUID(),
        input,
        result: null,
        error: msg,
        timestamp: Date.now(),
        source: "single",
      });
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResult(null);
    setError(null);
    setMessage(null);
  }

  return { loading, result, error, message, enrich, reset };
}
