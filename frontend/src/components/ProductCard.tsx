"use client";

import { motion } from "framer-motion";
import { Star, Tag } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/api";

function formatINR(price: number) {
  try {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
      price
    );
  } catch {
    return `₹${price}`;
  }
}

export function ProductCard(props: { product: Product; index?: number; className?: string }) {
  const p = props.product;
  const firstTags = p.tags.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: (props.index ?? 0) * 0.03 }}
      whileHover={{ y: -3 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_30px_90px_rgba(0,0,0,0.35)]",
        "transition hover:bg-white/7",
        props.className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-zinc-50">{p.name}</div>
          <div className="mt-1 text-xs font-medium text-zinc-300/90">{p.category}</div>
        </div>
        <div className="shrink-0 rounded-full bg-emerald-400/12 px-3 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-300/20">
          {formatINR(p.price)}
        </div>
      </div>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-300/90">{p.description}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-full bg-white/6 px-2.5 py-1 text-xs font-medium text-zinc-200 ring-1 ring-white/10">
          <Star className="size-3.5 text-amber-200" />
          {p.rating.toFixed(1)}
        </div>
        {firstTags.map((t) => (
          <div
            key={t}
            className="inline-flex items-center gap-1 rounded-full bg-white/6 px-2.5 py-1 text-xs font-medium text-zinc-200 ring-1 ring-white/10"
          >
            <Tag className="size-3.5 text-emerald-200/90" />
            {t}
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-emerald-400/14 blur-3xl opacity-0 transition group-hover:opacity-100" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 size-44 rounded-full bg-indigo-400/14 blur-3xl opacity-0 transition group-hover:opacity-100" />
    </motion.div>
  );
}

