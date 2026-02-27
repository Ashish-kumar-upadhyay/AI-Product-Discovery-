export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  tags: string[];
  rating: number;
};

export type ProductsResponse = {
  products: Product[];
  count: number;
};

export type AskResponse = {
  query: string;
  productIds: string[];
  summary: string;
  products: Product[];
};

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8787").replace(/\/+$/, "");

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    }
  });
  if (!res.ok) {
    let msg = "Request failed";
    try {
      const data: unknown = await res.json();
      if (isRecord(data) && typeof data.error === "string") msg = data.error;
    } catch {
      // ignore
    }
    throw new Error(msg);
  }
  return (await res.json()) as T;
}

export function getProducts(params?: {
  category?: string;
  q?: string;
  minPrice?: number;
  maxPrice?: number;
}) {
  const sp = new URLSearchParams();
  if (params?.category) sp.set("category", params.category);
  if (params?.q) sp.set("q", params.q);
  if (params?.minPrice != null) sp.set("minPrice", String(params.minPrice));
  if (params?.maxPrice != null) sp.set("maxPrice", String(params.maxPrice));
  const suffix = sp.toString() ? `?${sp.toString()}` : "";
  return fetchJson<ProductsResponse>(`/api/products${suffix}`, { cache: "no-store" });
}

export function askProducts(query: string) {
  return fetchJson<AskResponse>(`/api/ask`, {
    method: "POST",
    body: JSON.stringify({ query })
  });
}

