"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Layers,
} from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/data/silan-data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | CaseStudy["category"]> = [
  "All",
  "Fintech",
  "Agentic AI",
  "Enterprise",
  "Cloud",
];

const CATEGORY_ACCENT: Record<
  CaseStudy["category"],
  {
    topBar: string;
    badge: string;
    spotlight: string;
    nodes: string[];
  }
> = {
  Fintech: {
    topBar: "from-orange-500/80 via-amber-400/70 to-transparent",
    badge: "border-orange-400/30 bg-orange-500/10 text-orange-300",
    spotlight: "rgba(249, 115, 22, 0.14)",
    nodes: ["POS / Pay-In", "Idempotency Lock", "T+0 ACID Ledger"],
  },
  "Agentic AI": {
    topBar: "from-cyan-400/85 via-blue-500/70 to-transparent",
    badge: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
    spotlight: "rgba(34, 211, 238, 0.14)",
    nodes: ["Enterprise Docs", "Hybrid pgvector", "LangGraph Agent"],
  },
  Enterprise: {
    topBar: "from-indigo-400/85 via-blue-500/70 to-transparent",
    badge: "border-indigo-400/30 bg-indigo-500/10 text-indigo-300",
    spotlight: "rgba(99, 102, 241, 0.15)",
    nodes: ["Store Edge POS", "GST Billing Engine", "Cloud Analytics"],
  },
  Cloud: {
    topBar: "from-emerald-400/85 via-cyan-500/70 to-transparent",
    badge: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
    spotlight: "rgba(16, 185, 129, 0.14)",
    nodes: ["Strangler Proxy", "Spring Containers", "Blue-Green K8s"],
  },
};

export function EditorialDeliveryBand() {
  const [filter, setFilter] = useState<"All" | CaseStudy["category"]>("All");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    CASE_STUDIES[0].slug
  );

  const visibleStudies =
    filter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === filter);

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0D12]/55 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="halftone-dots pointer-events-none absolute inset-0 opacity-[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(59,130,246,0.12)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Interactive Filter */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
              Production Case Studies
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Software engineered for real operational leverage.
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Inspect how Silan delivers sub-20ms financial rails, grounded
              Agentic AI systems, and multi-branch enterprise platforms.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  "rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-all",
                  filter === cat
                    ? "border-blue-400/50 bg-blue-500/20 text-white"
                    : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Rich Dark Architectural Case Study Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {visibleStudies.map((study) => {
            const theme = CATEGORY_ACCENT[study.category];
            const isExpanded = expandedSlug === study.slug;

            return (
              <SpotlightCard
                key={study.slug}
                spotlightColor={theme.spotlight}
                className="relative p-0"
              >
                {/* Colored top hairline accent */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "h-[2px] w-full bg-gradient-to-r",
                    theme.topBar
                  )}
                />

                <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider",
                          theme.badge
                        )}
                      >
                        {study.category}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        {study.clientType}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {study.summary}
                    </p>

                    {/* Live Visual System Pipeline Strip */}
                    <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#08090C] p-3.5">
                      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Cpu className="h-3 w-3 text-blue-400" />
                          Execution Topology
                        </span>
                        <span className="text-emerald-400">● Live Pattern</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                        {theme.nodes.map((node, idx) => (
                          <div key={node} className="flex items-center gap-1.5">
                            <span className="rounded-md border border-white/[0.08] bg-[#12151E] px-2.5 py-1 text-slate-200">
                              {node}
                            </span>
                            {idx < theme.nodes.length - 1 && (
                              <ArrowRight className="h-3 w-3 text-slate-500" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Expandable Architecture Blueprint */}
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSlug(isExpanded ? null : study.slug)
                        }
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 transition-colors hover:text-cyan-200"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>
                          {isExpanded
                            ? "Hide architecture notes"
                            : "Inspect architecture notes"}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5 text-xs leading-relaxed text-slate-300">
                              {study.architectureNote}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Metrics & Tech Stack Footer */}
                  <div className="mt-6 space-y-4 border-t border-white/[0.07] pt-5">
                    <div className="grid grid-cols-3 gap-3">
                      {study.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-lg border border-white/[0.05] bg-[#090A0E] p-2.5"
                        >
                          <div className="font-display text-lg font-bold text-white">
                            {metric.value}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {study.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <Link
                        href="/work"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
                      >
                        Full archive
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
