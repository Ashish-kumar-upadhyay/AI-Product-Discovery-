"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, BadgeIndianRupee, Layers, Sparkles } from "lucide-react";
import { AskBar } from "@/components/AskBar";
import { ProductCard } from "@/components/ProductCard";
import { StatCard } from "@/components/StatCard";
import { askProducts, getProducts, type Product } from "@/lib/api";

function avgPrice(products: Product[]) {
  if (!products.length) return 0;
  return Math.round(products.reduce((a, b) => a + b.price, 0) / products.length);
}

function formatINR(price: number) {
  try {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
      price
    );
  } catch {
    return `₹${price}`;
  }
}

export function DashboardClient() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [visibleProducts, setVisibleProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);

  const [category, setCategory] = useState<string>("All");
  const [askQuery, setAskQuery] = useState("");
  const [askLoading, setAskLoading] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);
  const [askSummary, setAskSummary] = useState<string>("");

  useEffect(() => {
    let alive = true;
    setLoadingProducts(true);
    setProductsError(null);
    getProducts()
      .then((r) => {
        if (!alive) return;
        setAllProducts(r.products);
        setVisibleProducts(r.products);
      })
      .catch((e: unknown) => {
        if (!alive) return;
        setProductsError(e instanceof Error ? e.message : "Failed to load products");
      })
      .finally(() => {
        if (!alive) return;
        setLoadingProducts(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set(allProducts.map((p) => p.category));
    return ["All", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    if (category === "All") return visibleProducts;
    return visibleProducts.filter((p) => p.category === category);
  }, [visibleProducts, category]);

  const topPerformers = useMemo(() => {
    return [...allProducts].sort((a, b) => b.rating - a.rating).slice(0, 3);
  }, [allProducts]);

  async function runAsk(overrideQuery?: string) {
    const q = (overrideQuery ?? askQuery).trim();
    if (!q) return;
    if (overrideQuery) setAskQuery(overrideQuery);
    setAskLoading(true);
    setAskError(null);
    try {
      const r = await askProducts(q);
      setAskSummary(r.summary || "");
      setVisibleProducts(r.products?.length ? r.products : []);
      setCategory("All");
    } catch (e: unknown) {
      setAskError(e instanceof Error ? e.message : "Ask failed");
    } finally {
      setAskLoading(false);
    }
  }

  function resetToAll() {
    setVisibleProducts(allProducts);
    setAskSummary("");
    setAskError(null);
    setCategory("All");
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-6 pb-20">
      <div className="mt-2 grid gap-4 md:grid-cols-12">
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-zinc-100">Hi, welcome back</div>
                <div className="mt-1 text-xs text-zinc-300/90">
                  Browse products or ask in natural language to discover the best matches.
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-10 rounded-xl bg-black/30 px-3 text-xs font-medium text-zinc-100 ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-emerald-300/35"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <button
                  onClick={resetToAll}
                  className="h-10 rounded-xl bg-white/6 px-3 text-xs font-semibold text-zinc-100 ring-1 ring-white/10 transition hover:bg-white/10"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <StatCard
                label="Catalog size"
                value={loadingProducts ? "…" : `${allProducts.length}`}
                delta="Products in memory"
                icon={<Layers className="size-5 text-emerald-200" />}
                tone="emerald"
                delay={0.05}
              />
              <StatCard
                label="Avg price"
                value={loadingProducts ? "…" : formatINR(avgPrice(allProducts))}
                delta="Across all products"
                icon={<BadgeIndianRupee className="size-5 text-indigo-200" />}
                tone="indigo"
                delay={0.1}
              />
              <StatCard
                label="Ask status"
                value={askLoading ? "Thinking…" : "Ready"}
                delta="LLM-backed endpoint"
                icon={<Activity className="size-5 text-pink-200" />}
                tone="pink"
                delay={0.15}
              />
            </div>
          </motion.div>

          <AskBar
            className="mt-4"
            value={askQuery}
            onChange={setAskQuery}
            onSubmit={runAsk}
            loading={askLoading}
            error={askError}
          />

          {askSummary ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mt-4 rounded-2xl bg-emerald-400/8 p-4 ring-1 ring-emerald-300/20 backdrop-blur"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-9 place-items-center rounded-xl bg-emerald-400/12 ring-1 ring-emerald-300/20">
                  <Sparkles className="size-4 text-emerald-200" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-zinc-100">AI summary</div>
                  <div className="mt-1 text-sm leading-6 text-zinc-200/90">{askSummary}</div>
                </div>
              </div>
            </motion.div>
          ) : null}

          {productsError ? (
            <div className="mt-4 rounded-2xl bg-pink-500/10 p-4 text-sm font-medium text-pink-100 ring-1 ring-pink-300/20">
              {productsError}
            </div>
          ) : null}
        </div>

        <div className="md:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
            className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-zinc-100">Today’s top performers</div>
                <div className="mt-1 text-xs text-zinc-300/90">Highest rated picks from the catalog.</div>
              </div>
              <div className="text-xs font-semibold text-zinc-200/90">{topPerformers.length} items</div>
            </div>

            <div className="mt-4 grid gap-3">
              {topPerformers.map((p, idx) => (
                <div key={p.id} className="rounded-2xl bg-black/25 p-4 ring-1 ring-white/10">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-zinc-50">{p.name}</div>
                      <div className="mt-1 text-xs font-medium text-zinc-300/90">{p.category}</div>
                    </div>
                    <div className="shrink-0 rounded-full bg-white/6 px-3 py-1 text-xs font-semibold text-zinc-100 ring-1 ring-white/10">
                      #{idx + 1}
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
                      <div className="text-zinc-300/90">Price</div>
                      <div className="mt-0.5 font-semibold text-zinc-100">{formatINR(p.price)}</div>
                    </div>
                    <div className="rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
                      <div className="text-zinc-300/90">Rating</div>
                      <div className="mt-0.5 font-semibold text-zinc-100">{p.rating.toFixed(1)}</div>
                    </div>
                    <div className="rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
                      <div className="text-zinc-300/90">Tags</div>
                      <div className="mt-0.5 font-semibold text-zinc-100">{p.tags.slice(0, 1).join(", ")}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-zinc-100">Latest product updates</div>
          <div className="mt-1 text-xs text-zinc-300/90">
            Showing <span className="text-zinc-100">{filteredProducts.length}</span>{" "}
            {filteredProducts.length === 1 ? "product" : "products"}.
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loadingProducts
          ? Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-[190px] rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur"
              >
                <div className="h-4 w-2/3 rounded shimmer" />
                <div className="mt-3 h-3 w-1/3 rounded shimmer opacity-80" />
                <div className="mt-6 space-y-2">
                  <div className="h-3 w-full rounded shimmer opacity-70" />
                  <div className="h-3 w-11/12 rounded shimmer opacity-70" />
                  <div className="h-3 w-9/12 rounded shimmer opacity-70" />
                </div>
              </div>
            ))
          : filteredProducts.map((p, idx) => <ProductCard key={p.id} product={p} index={idx} />)}
      </div>
    </main>
  );
}

