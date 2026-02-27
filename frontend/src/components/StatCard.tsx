"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export function StatCard(props: {
  label: string;
  value: string;
  delta?: string;
  icon: ReactNode;
  tone?: "emerald" | "indigo" | "pink";
  className?: string;
  delay?: number;
}) {
  const tone =
    props.tone === "indigo"
      ? "from-indigo-500/25 via-white/6 to-white/4 text-indigo-100"
      : props.tone === "pink"
        ? "from-pink-500/22 via-white/6 to-white/4 text-pink-100"
        : "from-emerald-500/22 via-white/6 to-white/4 text-emerald-100";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: props.delay ?? 0 }}
      className={cn(
        "relative overflow-hidden rounded-2xl p-4 ring-1 ring-white/10 backdrop-blur",
        "bg-gradient-to-br",
        tone,
        "shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_24px_80px_rgba(0,0,0,0.28)]",
        props.className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-medium text-zinc-300/90">{props.label}</div>
          <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">{props.value}</div>
          {props.delta ? (
            <div className="mt-1 text-xs font-medium text-zinc-200/90">{props.delta}</div>
          ) : null}
        </div>
        <div className="grid size-10 place-items-center rounded-xl bg-white/7 ring-1 ring-white/10">{props.icon}</div>
      </div>
      <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-white/8 blur-3xl" />
    </motion.div>
  );
}

