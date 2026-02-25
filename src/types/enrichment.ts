export interface EnrichmentInput {
  name: string;
  company?: string;
  linkedinUrl?: string;
}

export interface WorkHistoryEntry {
  title: string;
  company: string;
  current: boolean;
}

export interface EnrichedPerson {
  name: string;
  title: string | null;
  company: string | null;
  photoUrl: string | null;
  linkedinUrl: string | null;
  location: string | null;
  bio: string | null;
  workHistory: WorkHistoryEntry[];
  sourceUrls: string[];
  confidence: "high" | "medium" | "low";
}

export interface StoredLookup {
  id: string;
  input: EnrichmentInput;
  result: EnrichedPerson | null;
  error: string | null;
  timestamp: number;
  source: "single" | "batch";
}

export interface BatchEnrichmentRequest {
  people: EnrichmentInput[];
}

export interface BatchEnrichmentResponse {
  results: {
    input: EnrichmentInput;
    result: EnrichedPerson | null;
    error: string | null;
  }[];
}
