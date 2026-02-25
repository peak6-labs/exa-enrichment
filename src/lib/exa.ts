import Exa from "exa-js";

let defaultClient: Exa | null = null;

export function getExaClient(apiKey?: string): Exa {
  // User-provided key: create a fresh instance each time
  if (apiKey) {
    return new Exa(apiKey);
  }

  // Fallback to env var with singleton caching
  if (!defaultClient) {
    const envKey = process.env.EXA_API_KEY;
    if (!envKey) {
      throw new Error(
        "No API key provided. Please enter your Exa API key in the header."
      );
    }
    defaultClient = new Exa(envKey);
  }
  return defaultClient;
}
