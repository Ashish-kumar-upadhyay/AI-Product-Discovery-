import { Header } from "@/components/Header";
import { HeroShowcase } from "@/components/HeroShowcase";

export default function Home() {
  return (
    <div className="bg-hero min-h-dvh">
      <div className="pointer-events-none absolute inset-0 grid-overlay" />
      <Header />
      <HeroShowcase />

      <section id="how" className="mx-auto mt-16 w-full max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur">
            <div className="text-sm font-semibold text-zinc-100">1) Browse</div>
            <div className="mt-1 text-sm leading-6 text-zinc-300/90">
              The UI loads products from <span className="text-zinc-100">GET /api/products</span> and shows them as cards.
            </div>
          </div>
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur">
            <div className="text-sm font-semibold text-zinc-100">2) Ask</div>
            <div className="mt-1 text-sm leading-6 text-zinc-300/90">
              Your query is sent to <span className="text-zinc-100">POST /api/ask</span> as{" "}
              <span className="text-zinc-100">{`{ query }`}</span>.
            </div>
          </div>
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur">
            <div className="text-sm font-semibold text-zinc-100">3) Results</div>
            <div className="mt-1 text-sm leading-6 text-zinc-300/90">
              Backend calls an LLM, parses strict JSON, and returns matched products + a short AI summary.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
