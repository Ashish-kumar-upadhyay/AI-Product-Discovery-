"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { BarChart3, Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

function MiniCard(props: {
  icon: ReactNode;
  title: string;
  body: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: props.delay ?? 0 }}
      className={cn(
        "rounded-2xl bg-white/6 p-4 ring-1 ring-white/10 backdrop-blur",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_24px_80px_rgba(0,0,0,0.35)]",
        props.className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="grid size-9 place-items-center rounded-xl bg-white/7 ring-1 ring-white/10 text-emerald-200">
          {props.icon}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-zinc-100">{props.title}</div>
          <div className="mt-1 text-sm leading-5 text-zinc-300/90">{props.body}</div>
        </div>
      </div>
    </motion.div>
  );
}

export function HeroShowcase() {
  return (
    <div className="relative mx-auto mt-12 w-full max-w-6xl px-6">
      <div className="relative grid gap-4 md:grid-cols-12">
        <motion.div
          className="md:col-span-7"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/6 px-4 py-2 text-xs font-medium text-zinc-200 ring-1 ring-white/10 backdrop-blur">
            <Sparkles className="size-4 text-emerald-300" />
            AI‑augmented product discovery
          </div>

          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-zinc-50 md:text-5xl">
            Ask in natural language. Get products you can act on.
          </h1>

          <p className="mt-4 max-w-xl text-pretty text-base leading-7 text-zinc-300/90">
            Browse a catalog, then use the “Ask” box to translate intent like “budget laptops” or “good for travel” into
            a structured result: product IDs + a concise AI summary.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full bg-emerald-400/90 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-[0_20px_60px_rgba(16,185,129,0.18)] ring-1 ring-emerald-300/40 transition hover:bg-emerald-300"
            >
              Open Dashboard
            </a>
            <a
              href="#how"
              className="inline-flex items-center justify-center rounded-full bg-white/6 px-5 py-3 text-sm font-semibold text-zinc-100 ring-1 ring-white/12 backdrop-blur transition hover:bg-white/10"
            >
              How it works
            </a>
          </div>
        </motion.div>

        <div className="md:col-span-5">
          <div className="relative">
            <motion.div
              className="pointer-events-none absolute -top-10 left-10 size-44 rounded-full bg-emerald-400/20 blur-3xl"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="pointer-events-none absolute -bottom-16 right-0 size-52 rounded-full bg-indigo-400/18 blur-3xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            />

            <div className="grid gap-4">
              <div className="animate-[floaty_6s_ease-in-out_infinite]">
                <MiniCard
                  icon={<Search className="size-4" />}
                  title="Natural language “Ask”"
                  body="Interpret intent and return matching product IDs."
                  delay={0.05}
                />
              </div>
              <div className="animate-[floaty_6.8s_ease-in-out_infinite] [animation-delay:0.4s]">
                <MiniCard
                  icon={<BarChart3 className="size-4" />}
                  title="Structured output"
                  body="Consistent JSON: { productIds, summary }."
                  className="md:translate-x-8"
                  delay={0.12}
                />
              </div>
              <div className="animate-[floaty_7.3s_ease-in-out_infinite] [animation-delay:0.8s]">
                <MiniCard
                  icon={<Sparkles className="size-4" />}
                  title="Extensible pattern"
                  body="Same flow can power recs, support, and commerce assist."
                  className="md:translate-x-4"
                  delay={0.18}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

