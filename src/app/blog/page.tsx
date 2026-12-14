"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

interface BlogPost {
  slug: string;
  category: "Fintech" | "Agentic AI" | "Architecture";
  title: string;
  readTime: string;
  date: string;
  excerpt: string;
  takeaways: string[];
}

const POSTS: BlogPost[] = [
  {
    slug: "idempotent-fintech-ledgers",
    category: "Fintech",
    title: "Designing Zero-Drift Pay-In & Payout Ledgers in Spring Boot",
    readTime: "6 min read",
    date: "Engineering Notes",
    excerpt:
      "How distributed locking, serializable ledger commits, and dead-letter webhook replay prevent duplicate settlements under burst traffic.",
    takeaways: [
      "Deterministic idempotency keys scoped per merchant + rail transaction.",
      "Double-entry PostgreSQL ledger rows separating pending holds from settled balances.",
      "Automated T+0 reconciliation workers with anomaly alerting.",
    ],
  },
  {
    slug: "langgraph-enterprise-rag",
    category: "Agentic AI",
    title: "From Fragile Chatbots to Stateful LangGraph Enterprise Agents",
    readTime: "7 min read",
    date: "AI Engineering",
    excerpt:
      "Why production enterprise AI requires hybrid pgvector + BM25 retrieval, strict RBAC metadata filtering, and human-in-the-loop approval edges.",
    takeaways: [
      "Pre-retrieval tenant ACL enforcement so models never see unauthorized chunks.",
      "Deterministic schema validation before executing ERP or billing tool calls.",
      "Continuous groundedness evaluation against golden policy test sets.",
    ],
  },
  {
    slug: "modular-monolith-to-microservices",
    category: "Architecture",
    title: "Modernizing Legacy Enterprise Portals with Next.js & Java 21",
    readTime: "5 min read",
    date: "Systems Craft",
    excerpt:
      "A pragmatic strangler-fig roadmap for breaking monolithic bottlenecks without stalling weekly product releases.",
    takeaways: [
      "Incremental API gateway routing between legacy endpoints and new Spring Boot services.",
      "Strict TypeScript contracts shared across Next.js App Router interfaces.",
      "Blue-green container rollouts with zero-downtime health probes.",
    ],
  },
];

const CATEGORIES: Array<"All" | BlogPost["category"]> = [
  "All",
  "Fintech",
  "Agentic AI",
  "Architecture",
];

export default function BlogPage() {
  const [filter, setFilter] = useState<"All" | BlogPost["category"]>("All");
  const filtered =
    filter === "All" ? POSTS : POSTS.filter((p) => p.category === filter);

  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
            Silan Engineering Blog
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Architecture notes from our engineering teams.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Deep dives into fintech ledger integrity, Agentic AI orchestration,
            Java Spring Boot performance, and Next.js system design.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap gap-2">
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

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {filtered.map((post) => (
            <SpotlightCard key={post.slug} className="p-6">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-white">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {post.excerpt}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4 text-xs text-slate-300">
                    {post.takeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Discuss this architecture
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </div>
  );
}
