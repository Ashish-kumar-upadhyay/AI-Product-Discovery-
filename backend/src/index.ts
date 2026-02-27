import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { z } from "zod";
import { askProductsWithLLM, LlmNotConfiguredError, LlmUpstreamError } from "./llm";
import { PRODUCTS, type Product } from "./products";

dotenv.config();

const app = express();

app.use(express.json({ limit: "1mb" }));
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      const allowed = (process.env.CORS_ORIGIN?.split(",") ?? [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001"
      ]).map((s) => s.trim());
      if (allowed.includes(origin)) return cb(null, true);
      return cb(new Error("CORS not allowed"), false);
    }
  })
);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

function includesQuery(p: Product, q: string): boolean {
  const hay = `${p.name} ${p.category} ${p.description} ${p.tags.join(" ")}`.toLowerCase();
  return hay.includes(q.toLowerCase());
}

const ProductsQuerySchema = z.object({
  category: z.string().trim().min(1).optional(),
  q: z.string().trim().min(1).optional(),
  minPrice: z.coerce.number().finite().nonnegative().optional(),
  maxPrice: z.coerce.number().finite().nonnegative().optional()
});

app.get("/api/products", (req, res) => {
  const parsed = ProductsQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid query parameters" });
  }

  const { category, q, minPrice, maxPrice } = parsed.data;
  let list = [...PRODUCTS];

  if (category) list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  if (q) list = list.filter((p) => includesQuery(p, q));
  if (minPrice != null) list = list.filter((p) => p.price >= minPrice);
  if (maxPrice != null) list = list.filter((p) => p.price <= maxPrice);

  res.json({ products: list, count: list.length });
});

const AskBodySchema = z.object({
  query: z.string().trim().min(1).max(400)
});

app.post("/api/ask", async (req, res) => {
  const parsed = AskBodySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Body must be { query: string }" });
  }

  try {
    const result = await askProductsWithLLM({ query: parsed.data.query, products: PRODUCTS });
    const products = result.productIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean) as Product[];

    return res.json({
      query: parsed.data.query,
      productIds: result.productIds,
      summary: result.summary,
      products
    });
  } catch (err: any) {
    if (err instanceof LlmNotConfiguredError) {
      return res.status(503).json({
        error: "LLM not configured. Set GEMINI_API_KEY in your backend environment."
      });
    }
    if (err instanceof LlmUpstreamError) {
      return res.status(502).json({
        error: "LLM request failed. Please try again in a moment."
      });
    }
    return res.status(500).json({ error: "Unexpected server error" });
  }
});

const port = Number(process.env.PORT || 8787);
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});

