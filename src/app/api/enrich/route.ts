import { NextResponse } from "next/server";
import type { EnrichmentInput } from "@/types/enrichment";
import { enrichPerson } from "@/lib/enrich-person";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnrichmentInput & {
      apiKey?: string;
    };

    if (!body.name?.trim()) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    const result = await enrichPerson(
      {
        name: body.name.trim(),
        company: body.company?.trim() || undefined,
        linkedinUrl: body.linkedinUrl?.trim() || undefined,
      },
      body.apiKey
    );

    if (!result) {
      return NextResponse.json(
        { result: null, message: "No results found for this person" },
        { status: 200 }
      );
    }

    return NextResponse.json({ result });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";

    if (message.includes("429") || message.includes("rate limit")) {
      return NextResponse.json(
        { error: "Rate limit exceeded, try again shortly" },
        { status: 429 }
      );
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
