import type { EnrichedPerson, WorkHistoryEntry } from "@/types/enrichment";

// Use a loose interface to avoid strict type conflicts with exa-js SDK Entity unions
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ExaResult = Record<string, any> & {
  url: string;
};

interface SummaryData {
  name?: string;
  title?: string;
  company?: string;
  location?: string;
  bio?: string;
  workHistory?: Array<{
    title?: string;
    company?: string;
    current?: boolean;
  }>;
}

function parseSummary(summary: string | undefined): SummaryData | null {
  if (!summary) return null;
  try {
    return JSON.parse(summary) as SummaryData;
  } catch {
    return null;
  }
}

function extractLinkedInUrl(url: string): string | null {
  if (url.includes("linkedin.com/in/")) return url;
  return null;
}

export function parseExaResult(
  result: ExaResult,
  confidence: "high" | "medium" | "low"
): EnrichedPerson {
  const summaryData = parseSummary(result.summary);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const entities = result.entities as Array<Record<string, any>> | undefined;
  const personEntity = entities?.find((e) => e.type === "person");

  // Build work history from entity data or summary
  let workHistory: WorkHistoryEntry[] = [];
  if (personEntity?.properties?.workHistory?.length) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    workHistory = personEntity.properties.workHistory.map((wh: any) => ({
      title: wh.title || "Unknown",
      company: wh.company?.name || "Unknown",
      current: !wh.dates?.to,
    }));
  } else if (summaryData?.workHistory?.length) {
    workHistory = summaryData.workHistory.map((wh) => ({
      title: wh.title || "Unknown",
      company: wh.company || "Unknown",
      current: wh.current ?? false,
    }));
  }

  return {
    name: summaryData?.name || personEntity?.properties?.name || result.title || "Unknown",
    title: summaryData?.title || null,
    company: summaryData?.company || null,
    photoUrl: result.image || null,
    linkedinUrl: extractLinkedInUrl(result.url),
    location: summaryData?.location || personEntity?.properties?.location || null,
    bio: summaryData?.bio || null,
    workHistory,
    sourceUrls: [result.url],
    confidence,
  };
}
