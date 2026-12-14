import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, Database, FlaskConical, ShieldCheck } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "Research & AI Lab",
  description:
    "Applied research at Silan Software across Agentic AI orchestration, RAG groundedness evaluation, and high-concurrency fintech architectures.",
};

const RESEARCH_TRACKS = [
  {
    icon: Cpu,
    tag: "AGENTIC AI",
    title: "Multi-Agent Verification & Tool Guardrails",
    summary:
      "Designing deterministic state-machine boundaries in LangGraph so autonomous enterprise agents validate permissions, schema invariants, and rollback paths before mutating production records.",
    metrics: ["98.6% Policy Adherence", "Sub-450ms Routing"],
  },
  {
    icon: Database,
    tag: "RETRIEVAL SYSTEMS",
    title: "Hybrid Vector + Lexical RAG for Domain Corpora",
    summary:
      "Combining dense embeddings in pgvector with BM25 lexical scoring and cross-encoder reranking to eliminate hallucinations on dense financial, legal, and retail SOPs.",
    metrics: ["0.94 Top-K Recall", "Zero Cross-Tenant Leakage"],
  },
  {
    icon: ShieldCheck,
    tag: "FINTECH CONCURRENCY",
    title: "High-Throughput Idempotent Settlement Rails",
    summary:
      "Benchmarking Java 21 virtual threads, PostgreSQL serializable isolation, and Redis distributed locks under high-concurrency pay-in, payout, and POS settlement bursts.",
    metrics: ["18ms P99 Commit", "0.00% Drift Guarantee"],
  },
];

export default function ResearchPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-300">
            <FlaskConical className="h-3.5 w-3.5" />
            SILAN APPLIED RESEARCH
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Engineering research built for real production constraints.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Our R&amp;D group investigates reliability patterns in Agentic AI,
            enterprise RAG retrieval, and concurrent financial systems—feeding
            proven patterns directly into client deployments.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {RESEARCH_TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <SpotlightCard key={track.title} className="p-6">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                      <Icon className="h-3.5 w-3.5" />
                      {track.tag}
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold text-white">
                      {track.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {track.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                    {track.metrics.map((m) => (
                      <span
                        key={m}
                        className="rounded-md border border-white/[0.08] bg-[#0B0C10] px-2.5 py-1 font-mono text-[11px] text-emerald-300"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        <div className="mt-14">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#090A0C] hover:bg-slate-200"
          >
            Collaborate on an R&amp;D Prototype
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
