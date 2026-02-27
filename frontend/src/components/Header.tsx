import Link from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

export function Header(props: { className?: string }) {
  return (
    <header className={cn("mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6", props.className)}>
      <Link href="/" className="group inline-flex items-center gap-2">
        <span className="grid size-9 place-items-center rounded-xl bg-white/8 ring-1 ring-white/10 backdrop-blur">
          <Sparkles className="size-4 text-emerald-300" />
        </span>
        <span className="text-sm font-semibold tracking-wide text-zinc-100">
          Discrv <span className="text-emerald-300">Dash</span>
        </span>
      </Link>

      <nav className="hidden items-center gap-2 sm:flex">
        <Link
          href="/dashboard"
          className="rounded-full bg-white/8 px-4 py-2 text-sm font-medium text-zinc-100 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/12"
        >
          Open Dashboard
        </Link>
      </nav>
    </header>
  );
}

