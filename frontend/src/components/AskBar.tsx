"use client";

import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

const EXAMPLES = [
  "budget laptops",
  "good for gaming",
  "something for travel with ANC",
  "best value smartphone",
  "desk setup productivity"
];

export function AskBar(props: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (overrideQuery?: string) => void;
  loading?: boolean;
  error?: string | null;
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur", props.className)}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
          <span className="grid size-8 place-items-center rounded-xl bg-emerald-400/12 ring-1 ring-emerald-300/20">
            <Sparkles className="size-4 text-emerald-200" />
          </span>
          Ask the catalog
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={props.value}
            onChange={(e) => props.onChange(e.target.value)}
            placeholder='Try: "budget laptop" or "good for travel"'
            className="h-12 w-full rounded-xl bg-black/30 px-4 text-sm text-zinc-100 ring-1 ring-white/10 outline-none placeholder:text-zinc-400/80 focus:ring-2 focus:ring-emerald-300/35"
            onKeyDown={(e) => {
              if (e.key === "Enter") props.onSubmit();
            }}
          />
          <button
            onClick={() => props.onSubmit()}
            disabled={props.loading || !props.value.trim()}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400/90 px-5 text-sm font-semibold text-emerald-950 ring-1 ring-emerald-300/30 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {props.loading ? <Loader2 className="size-4 animate-spin" /> : null}
            Ask
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((e) => (
            <motion.button
              key={e}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                props.onChange(e);
                props.onSubmit(e);
              }}
              className="rounded-full bg-white/6 px-3 py-1.5 text-xs font-medium text-zinc-200 ring-1 ring-white/10 transition hover:bg-white/10"
              type="button"
            >
              {e}
            </motion.button>
          ))}
        </div>

        {props.error ? (
          <div className="rounded-xl bg-pink-500/10 px-3 py-2 text-xs font-medium text-pink-100 ring-1 ring-pink-300/20">
            {props.error}
          </div>
        ) : null}
      </div>
    </div>
  );
}

