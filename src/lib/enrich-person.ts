import type { EnrichmentInput, EnrichedPerson } from "@/types/enrichment";
import { getExaClient } from "./exa";
import { parseExaResult } from "./parse-exa-result";

const SUMMARY_SCHEMA = {
  type: "object",
  properties: {
    name: { type: "string", description: "Full name of the person" },
    title: { type: "string", description: "Current job title" },
    company: { type: "string", description: "Current company or organization" },
    location: { type: "string", description: "City, state/country location" },
    bio: { type: "string", description: "Brief professional bio or summary" },
    workHistory: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          company: { type: "string" },
          current: { type: "boolean" },
        },
      },
      description: "Work experience history",
    },
  },
};

export async function enrichPerson(
  input: EnrichmentInput,
  apiKey?: string
): Promise<EnrichedPerson | null> {
  const exa = getExaClient(apiKey);

  // Tier 1: LinkedIn URL — direct content extraction
  if (input.linkedinUrl) {
    try {
      const response = await exa.getContents([input.linkedinUrl], {
        summary: { query: "Extract this person's professional profile", schema: SUMMARY_SCHEMA },
      });
      if (response.results.length > 0) {
        return parseExaResult(response.results[0], "high");
      }
    } catch {
      // Fall through to search-based approaches
    }
  }

  // Tier 2: Name + Company — targeted people search
  if (input.company) {
    try {
      const query = `${input.name} ${input.company}`;
      const response = await exa.searchAndContents(query, {
        category: "people" as const,
        numResults: 3,
        includeDomains: ["linkedin.com"],
        summary: { query: "Extract this person's professional profile", schema: SUMMARY_SCHEMA },
      });
      if (response.results.length > 0) {
        const best = response.results[0];
        return parseExaResult(best, "high");
      }
    } catch {
      // Fall through to broader search
    }
  }

  // Tier 3: Name only — broad people search
  try {
    const response = await exa.searchAndContents(input.name, {
      category: "people" as const,
      numResults: 5,
      summary: { query: "Extract this person's professional profile", schema: SUMMARY_SCHEMA },
    });
    if (response.results.length > 0) {
      const best = response.results[0];
      const confidence = input.company ? "medium" : "low";
      return parseExaResult(best, confidence);
    }
  } catch {
    // No results found
  }

  return null;
}
