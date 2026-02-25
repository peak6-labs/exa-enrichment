import type { EnrichmentInput, EnrichedPerson } from "@/types/enrichment";

const NAME_HEADERS = ["name", "full_name", "fullname", "person", "person_name"];
const COMPANY_HEADERS = ["company", "organization", "org", "employer", "company_name"];
const LINKEDIN_HEADERS = ["linkedin_url", "linkedin", "linkedinurl", "linkedin_profile", "profile_url"];

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && i + 1 < line.length && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function findColumnIndex(headers: string[], candidates: string[]): number {
  const normalized = headers.map((h) => h.toLowerCase().trim().replace(/[^a-z_]/g, ""));
  return normalized.findIndex((h) => candidates.includes(h));
}

export function parseCSV(csvText: string): EnrichmentInput[] {
  const lines = csvText.split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) return [];

  const headers = parseCSVLine(lines[0]);
  const nameIdx = findColumnIndex(headers, NAME_HEADERS);

  if (nameIdx === -1) {
    throw new Error('CSV must have a "name" column');
  }

  const companyIdx = findColumnIndex(headers, COMPANY_HEADERS);
  const linkedinIdx = findColumnIndex(headers, LINKEDIN_HEADERS);

  const results: EnrichmentInput[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    const name = values[nameIdx]?.trim();
    if (!name) continue;

    const input: EnrichmentInput = { name };
    if (companyIdx !== -1 && values[companyIdx]?.trim()) {
      input.company = values[companyIdx].trim();
    }
    if (linkedinIdx !== -1 && values[linkedinIdx]?.trim()) {
      input.linkedinUrl = values[linkedinIdx].trim();
    }
    results.push(input);
  }

  return results;
}

function escapeCSV(value: string | null | undefined): string {
  if (!value) return "";
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function generateCSV(
  results: { input: EnrichmentInput; result: EnrichedPerson | null }[]
): string {
  const headers = [
    "name",
    "input_company",
    "input_linkedin_url",
    "title",
    "company",
    "location",
    "bio",
    "photo_url",
    "linkedin_url",
    "work_history",
    "confidence",
    "source_urls",
  ];

  const rows = results.map(({ input, result }) => [
    escapeCSV(input.name),
    escapeCSV(input.company),
    escapeCSV(input.linkedinUrl),
    escapeCSV(result?.title),
    escapeCSV(result?.company),
    escapeCSV(result?.location),
    escapeCSV(result?.bio),
    escapeCSV(result?.photoUrl),
    escapeCSV(result?.linkedinUrl),
    escapeCSV(
      result?.workHistory
        ?.map((wh) => `${wh.title} at ${wh.company}${wh.current ? " (current)" : ""}`)
        .join("; ")
    ),
    escapeCSV(result?.confidence),
    escapeCSV(result?.sourceUrls?.join("; ")),
  ]);

  return [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
}
