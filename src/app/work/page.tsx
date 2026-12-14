"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

export default function WorkPage() {
  const [filter, setFilter] = useState<"All" | CaseStudy["category"]>("All");

  const filtered =
    filter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === filter);

  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            Selected Engineering Work
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Systems built for reliability, speed, and measurable ROI.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Representative architectures and domain implementations delivered by
            Silan Software across financial infrastructure, AI automation, and
            enterprise platforms.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={cn(
                "rounded-xl border px-4 py-2 text-xs font-semibold transition-all",
                filter === category
                  ? "border-blue-400/40 bg-blue-500/20 text-white"
                  : "border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((study) => (
            <SpotlightCard key={study.slug} className="p-7">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-blue-400/25 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] text-blue-300">
                      {study.category}
                    </span>
                    <span className="text-xs text-slate-400">
                      {study.clientType}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold text-white">
                    {study.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {study.summary}
                  </p>

                  <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#0B0C10] p-4 text-xs leading-relaxed text-slate-300">
                    <span className="font-mono text-cyan-300">
                      ARCHITECTURE:{" "}
                    </span>
                    {study.architectureNote}
                  </div>
                </div>

                <div className="mt-6 space-y-5 border-t border-white/[0.08] pt-5">
                  <div className="grid grid-cols-3 gap-3">
                    {study.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-display text-xl font-bold text-white">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#111216] p-8 sm:flex-row">
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              Have a similar architecture challenge?
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Let our engineers review your requirements and propose a concrete
              delivery plan.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Discuss Your System
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
