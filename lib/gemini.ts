import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

let cachedModelName: string | null = null;
let cachedModelList: string[] | null = null;

function getClient() {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in environment variables");
  }
  return new GoogleGenerativeAI(apiKey);
}

export function is429Error(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error);
  return msg.includes("429") || msg.includes("Too Many Requests") || msg.includes("quota");
}

const RATE_LIMIT_MESSAGE =
  "Rate limit reached. The free tier allows limited requests per day. Try again in a few minutes or check your quota: https://ai.google.dev/gemini-api/docs/rate-limits";

/** Clear cached model so next call can try a different one (e.g. after 429). */
export function clearModelCache() {
  cachedModelName = null;
}

/**
 * Fetch all model names that support generateContent. Cached for 10 minutes.
 */
export async function getAvailableModelNames(): Promise<string[]> {
  if (cachedModelList && cachedModelList.length > 0) return cachedModelList;

  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(
      `Failed to list Gemini models (${res.status}). Check GEMINI_API_KEY and that Generative Language API is enabled.`
    );
  }

  const data = (await res.json()) as {
    models?: Array<{
      name?: string;
      supportedGenerationMethods?: string[];
    }>;
  };

  const names =
    data.models
      ?.filter((m) =>
        m.supportedGenerationMethods?.some(
          (method) => method?.toLowerCase() === "generatecontent"
        )
      )
      .map((m) => (m.name ?? "").replace(/^models\//, ""))
      .filter(Boolean) ?? [];

  if (names.length === 0) {
    throw new Error(
      "No Gemini model with generateContent found. Check your API key and quota."
    );
  }

  cachedModelList = names;
  return names;
}

/**
 * Fetch available models and return the first that supports generateContent.
 * Use getAvailableModelNames() and retry with another model on 429.
 */
export async function getAvailableModelName(exclude?: string): Promise<string> {
  const names = await getAvailableModelNames();
  const filtered = exclude ? names.filter((n) => n !== exclude) : names;
  if (filtered.length === 0) {
    throw new Error("No other Gemini model available to try.");
  }
  if (!exclude && cachedModelName && names.includes(cachedModelName)) {
    return cachedModelName;
  }
  const chosen = filtered[0];
  if (!exclude) cachedModelName = chosen;
  return chosen;
}

/**
 * Strip markdown code fences so we can parse JSON from Gemini output.
 */
function extractJSON(text: string): string {
  const trimmed = text.trim();
  const codeBlock = trimmed.match(/^```(?:json)?\s*([\s\S]*?)```$/);
  if (codeBlock) return codeBlock[1].trim();
  return trimmed;
}

/**
 * Try to extract and repair truncated or malformed JSON array from Gemini output.
 */
function tryParseJSONArray(raw: string): unknown[] | null {
  let str = raw.trim();
  const start = str.indexOf("[");
  if (start === -1) return null;
  str = str.slice(start);
  // If truncated, try to close the array and fix common issues
  const lastBracket = str.lastIndexOf("]");
  if (lastBracket === -1) {
    str = str.replace(/,(\s*)$/, "$1") + "]";
  } else {
    str = str.slice(0, lastBracket + 1);
  }
  str = str.replace(/,(\s*[}\]])/g, "$1");
  try {
    const parsed = JSON.parse(str);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Call Gemini with a single prompt and return the response as parsed JSON.
 * For array responses, tries to repair truncated output. Throws on failure.
 */
export async function generateJSON<T = object>(prompt: string): Promise<T> {
  const genAI = getClient();
  const modelName = await getAvailableModelName();
  const model = genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      maxOutputTokens: 2048,
      temperature: 0.2,
    },
  });

  const result = await model.generateContent(prompt);
  const response = result.response;
  const text = response.text();
  if (!text) throw new Error("Empty response from Gemini");

  const raw = extractJSON(text);

  try {
    return JSON.parse(raw) as T;
  } catch {
    const repaired = tryParseJSONArray(raw);
    if (repaired !== null) return repaired as T;
    throw new Error("Invalid JSON from Gemini");
  }
}
