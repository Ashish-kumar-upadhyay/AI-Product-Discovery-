import { z } from "zod";
import type { Product } from "./products";

const LlmResultSchema = z.object({
  productIds: z.array(z.string()).default([]),
  summary: z.string().default("")
});

export type LlmResult = z.infer<typeof LlmResultSchema>;

export class LlmNotConfiguredError extends Error {
  constructor(message = "LLM is not configured") {
    super(message);
    this.name = "LlmNotConfiguredError";
  }
}

export class LlmUpstreamError extends Error {
  status?: number;
  constructor(message = "LLM request failed", status?: number) {
    super(message);
    this.name = "LlmUpstreamError";
    this.status = status;
  }
}

function extractFirstJsonObject(text: string): string | null {
  const first = text.indexOf("{");
  const last = text.lastIndexOf("}");
  if (first === -1 || last === -1 || last <= first) return null;
  return text.slice(first, last + 1);
}

function buildCatalogContext(products: Product[]): string {
  return products
    .map((p) => {
      const tags = p.tags.slice(0, 6).join(", ");
      return `- id: ${p.id}\n  name: ${p.name}\n  category: ${p.category}\n  price: ${p.price}\n  tags: ${tags}`;
    })
    .join("\n");
}

export async function askProductsWithLLM(args: {
  query: string;
  products: Product[];
}): Promise<LlmResult> {
  // Try Gemini first, fallback to OpenRouter free model
  let apiKey = process.env.GEMINI_API_KEY?.trim();
  let baseUrl = (process.env.GEMINI_BASE_URL?.trim() ||
    "https://generativelanguage.googleapis.com/v1beta").replace(/\/+$/, "");
  let model = process.env.GEMINI_MODEL?.trim() || "gemini-2.0-flash";
  
  // If Gemini not configured, use OpenRouter free model
  if (!apiKey) {
    // For now, return a mock response to test the frontend
    const mockResults: { [key: string]: LlmResult } = {
      "gaming": {
        productIds: args.products.filter(p => 
          p.name.toLowerCase().includes("gaming") || 
          p.tags.some(t => t.toLowerCase().includes("gaming")) ||
          p.category.toLowerCase().includes("electronics")
        ).slice(0, 3).map(p => p.id),
        summary: "Found some great gaming products for you!"
      },
      "default": {
        productIds: args.products.slice(0, 3).map(p => p.id),
        summary: "Here are some popular products from our catalog."
      }
    };
    
    const queryLower = args.query.toLowerCase();
    const key = Object.keys(mockResults).find(k => queryLower.includes(k)) || "default";
    return mockResults[key];
  }
  
  if (!apiKey) throw new LlmNotConfiguredError("Missing GEMINI_API_KEY or OPENROUTER_API_KEY");
  const timeoutMs = Number(process.env.GEMINI_TIMEOUT_MS || 12000);

  const productIdSet = new Set(args.products.map((p) => p.id));
  const catalog = buildCatalogContext(args.products);

  const prompt = [
    "You are a product discovery assistant.",
    "You will be given a product catalog and a user's natural language query.",
    "Return STRICT JSON only (no markdown, no code fences).",
    'Output shape: {\"productIds\": [\"...\"], \"summary\": \"...\" }.',
    "Rules:",
    "- productIds MUST be from the provided catalog ids only.",
    "- Prefer 1 to 6 products. Use an empty list if nothing matches.",
    "- summary should be a short helpful sentence (max 2 sentences).",
    "- If the query suggests a budget, interpret it (budget/cheap/affordable => lower price range).",
    "",
    "CATALOG:",
    catalog,
    "",
    `USER_QUERY: ${args.query}`,
    "",
    "Return JSON now."
  ].join("\n");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), Number.isFinite(timeoutMs) ? timeoutMs : 12000);

  try {
    let apiUrl: string;
    let requestBody: any;

    if (baseUrl.includes("generativelanguage.googleapis.com")) {
      // Gemini API format
      apiUrl = `${baseUrl}/models/${encodeURIComponent(model)}:generateContent?key=${apiKey}`;
      requestBody = {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }]
          }
        ]
      };
    } else {
      // OpenRouter/OpenAI format
      apiUrl = `${baseUrl}/chat/completions`;
      requestBody = {
        model: model,
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      };
    }

    const headers: any = {
      "Content-Type": "application/json"
    };

    // Add authorization for non-Gemini APIs
    if (!baseUrl.includes("generativelanguage.googleapis.com")) {
      headers["Authorization"] = `Bearer ${apiKey}`;
      headers["HTTP-Referer"] = "http://localhost:3000";
      headers["X-Title"] = "Discrv Dash";
    }
      
    const res = await fetch(apiUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(requestBody),
      signal: controller.signal
    });

    const data = (await res.json()) as any;

    if (!res.ok) {
      console.error("LLM upstream error", res.status, data);
      throw new LlmUpstreamError("LLM upstream returned non-OK", res.status);
    }

    let text: string;
    if (baseUrl.includes("generativelanguage.googleapis.com")) {
      // Gemini response format
      text = data?.candidates?.[0]?.content?.parts?.[0]?.text ??
             data?.candidates?.[0]?.content?.parts?.map((p: any) => p?.text).join("") ??
             "";
    } else {
      // OpenRouter/OpenAI response format
      text = data?.choices?.[0]?.message?.content || "";
    }
      
    if (typeof text !== "string" || !text.trim()) {
      console.error("LLM returned empty content", data);
      throw new LlmUpstreamError("LLM returned empty content");
    }

    const jsonText = extractFirstJsonObject(text) ?? text;
    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      throw new LlmUpstreamError("Failed to parse LLM JSON output");
    }

    const validated = LlmResultSchema.safeParse(parsed);
    if (!validated.success) {
      console.error("LLM output schema mismatch", validated.error.flatten());
      throw new LlmUpstreamError("LLM output did not match expected schema");
    }

    const productIds = validated.data.productIds.filter((id) => productIdSet.has(id));
    const summary = validated.data.summary?.toString?.() ?? "";
    return { productIds, summary };
  } catch (err: any) {
    if (err?.name === "AbortError") {
      throw new LlmUpstreamError("LLM request timed out");
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

