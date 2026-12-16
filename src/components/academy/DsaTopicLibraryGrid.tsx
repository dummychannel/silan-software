"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Cpu, Search, Sparkles } from "lucide-react";
import { DSA_LESSONS } from "@/data/dsa-lessons";

export function DsaTopicLibraryGrid() {
  const [filter, setFilter] = useState<"All" | "Data Structure" | "Algorithm">(
    "All"
  );
  const [query, setQuery] = useState<string>("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DSA_LESSONS.filter((lesson) => {
      const catOk = filter === "All" || lesson.category === filter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        lesson.topic.toLowerCase().includes(q) ||
        lesson.famousQuestion.toLowerCase().includes(q) ||
        lesson.pattern.toLowerCase().includes(q) ||
        lesson.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  return (
    <section
      id="dsa-library"
      className="mt-16 scroll-mt-28 rounded-[26px] border border-white/10 glass-panel p-6 sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-400">
            <Sparkles className="h-3.5 w-3.5" />
            {DSA_LESSONS.length} Core Data Structures &amp; Algorithms
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Every DSA Pattern with 2D Visuals &amp; Classic Interview Problems
          </h2>
          <p className="mt-2 max-w-2xl text-sm opacity-75">
            Explore dedicated 2D execution walkthroughs, multi-language solutions,
            and Big-O breakdowns for every foundational topic.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:items-end">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topic or problem..."
              className="w-full rounded-full border border-white/15 bg-white/5 py-1.5 pl-9 pr-3 text-xs placeholder:opacity-55 focus:border-blue-400/60 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", "Data Structure", "Algorithm"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === tab
                    ? "bg-blue-500 text-white shadow-sm"
                    : "border border-white/15 bg-white/5 opacity-75 hover:opacity-100"
                }`}
              >
                {tab === "All" ? `All (${DSA_LESSONS.length})` : `${tab}s`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((lesson) => (
          <Link
            key={lesson.slug}
            href={`/academy/${lesson.slug}`}
            className="glass-card group flex flex-col justify-between rounded-2xl border border-white/10 p-5 transition hover:border-blue-400/45"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider">
                <span className="text-blue-400">{lesson.category}</span>
                <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-amber-300">
                  {lesson.difficulty}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-bold tracking-tight transition group-hover:text-blue-400">
                {lesson.topic}
              </h3>
              <p className="mt-1 text-xs font-semibold text-amber-400">
                Classic Question: {lesson.famousQuestion}
              </p>
              <p className="mt-1 text-[11px] font-medium text-cyan-300/90">
                Pattern: {lesson.pattern}
              </p>
              <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed opacity-75">
                {lesson.problemStatement}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] font-mono opacity-80">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3 text-cyan-400" />
                  {lesson.timeComplexity}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Cpu className="h-3 w-3 text-blue-400" />
                  {lesson.spaceComplexity}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-sans font-semibold text-cyan-400 transition group-hover:translate-x-0.5">
                2D Guide <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
