import { NextResponse } from "next/server";
import type {
  BatchEnrichmentRequest,
  BatchEnrichmentResponse,
  EnrichmentInput,
  EnrichedPerson,
} from "@/types/enrichment";
import { enrichPerson } from "@/lib/enrich-person";

const MAX_BATCH_SIZE = 100;
const DELAY_MS = 200;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BatchEnrichmentRequest & {
      apiKey?: string;
    };

    if (!Array.isArray(body.people) || body.people.length === 0) {
      return NextResponse.json(
        { error: "Request must include a non-empty 'people' array" },
        { status: 400 }
      );
    }

    if (body.people.length > MAX_BATCH_SIZE) {
      return NextResponse.json(
        { error: `Batch size cannot exceed ${MAX_BATCH_SIZE} people` },
        { status: 400 }
      );
    }

    const results: BatchEnrichmentResponse["results"] = [];

    for (let i = 0; i < body.people.length; i++) {
      const person = body.people[i];

      if (!person.name?.trim()) {
        results.push({
          input: person,
          result: null,
          error: "Name is required",
        });
        continue;
      }

      try {
        const input: EnrichmentInput = {
          name: person.name.trim(),
          company: person.company?.trim() || undefined,
          linkedinUrl: person.linkedinUrl?.trim() || undefined,
        };

        const result: EnrichedPerson | null = await enrichPerson(
          input,
          body.apiKey
        );
        results.push({
          input,
          result,
          error: result ? null : "No results found",
        });
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Enrichment failed";
        results.push({ input: person, result: null, error: message });
      }

      // Rate limit delay between requests
      if (i < body.people.length - 1) {
        await delay(DELAY_MS);
      }
    }

    return NextResponse.json({ results } satisfies BatchEnrichmentResponse);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
