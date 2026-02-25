import type { StoredLookup } from "@/types/enrichment";

const STORAGE_KEY = "exa-enrichment-history";
const MAX_LOOKUPS = 500;

export function getLookups(): StoredLookup[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? (JSON.parse(data) as StoredLookup[]) : [];
  } catch {
    return [];
  }
}

export function saveLookup(lookup: StoredLookup): void {
  const lookups = getLookups();
  lookups.unshift(lookup);
  if (lookups.length > MAX_LOOKUPS) {
    lookups.length = MAX_LOOKUPS;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lookups));
}

export function saveLookups(newLookups: StoredLookup[]): void {
  const lookups = getLookups();
  lookups.unshift(...newLookups);
  if (lookups.length > MAX_LOOKUPS) {
    lookups.length = MAX_LOOKUPS;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lookups));
}

export function deleteLookup(id: string): void {
  const lookups = getLookups().filter((l) => l.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lookups));
}

export function clearLookups(): void {
  localStorage.removeItem(STORAGE_KEY);
}

// API Key helpers
const API_KEY_STORAGE_KEY = "exa-api-key";

export function getApiKey(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(API_KEY_STORAGE_KEY) || null;
}

export function setApiKey(key: string): void {
  localStorage.setItem(API_KEY_STORAGE_KEY, key);
}

export function clearApiKey(): void {
  localStorage.removeItem(API_KEY_STORAGE_KEY);
}
