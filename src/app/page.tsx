"use client";

import { useEnrichment } from "@/hooks/use-enrichment";
import { useApiKey } from "@/hooks/use-api-key";
import { PersonForm } from "@/components/enrichment/person-form";
import { PersonResultCard } from "@/components/enrichment/person-result-card";
import { PersonResultSkeleton } from "@/components/enrichment/person-result-skeleton";

export default function LookupPage() {
  const { loading, result, error, message, enrich } = useEnrichment();
  const { apiKey } = useApiKey();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Person Enrichment</h1>
        <p className="text-muted-foreground">
          Enter a person&apos;s name to find their photo, title, company, location, and work history.
        </p>
      </div>

      {!apiKey && (
        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
          <p className="text-sm text-yellow-800">
            Enter your Exa API key in the header to get started.
          </p>
        </div>
      )}

      <PersonForm
        onSubmit={(input) => enrich(input, apiKey)}
        loading={loading}
        disabled={!apiKey}
      />

      {loading && <PersonResultSkeleton />}

      {error && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {message && !result && !loading && (
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>
      )}

      {result && <PersonResultCard person={result} />}
    </div>
  );
}
