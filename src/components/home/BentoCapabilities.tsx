"use client";

import { motion } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  Command,
  CreditCard,
  ShieldCheck,
  Store,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ScrollDrivenGears } from "@/components/ui/ScrollDrivenGears";

export function BentoCapabilities() {
  return (
    <section className="relative bg-transparent py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              Engineering Capabilities
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built for high-stakes software, AI, and finance.
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <p className="max-w-xs text-sm text-slate-400">
              Every system we ship combines clean domain modeling, automated
              verification, and production security out of the box.
            </p>
            <ScrollDrivenGears />
          </div>
        </motion.div>

        {/* Huly Bento Grid + Silan Quality & Fintech Micro-UIs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid gap-5 lg:grid-cols-12"
        >
          {/* Card 1: Fintech & Payment Rails (7 cols) */}
          <SpotlightCard
            className="lg:col-span-7"
            spotlightColor="rgba(249, 115, 22, 0.16)"
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-orange-400/25 bg-orange-400/10 px-2.5 py-1 font-mono text-[11px] text-orange-300">
                  <CreditCard className="h-3.5 w-3.5" />
                  FINTECH INFRASTRUCTURE
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  Pay-In, Payout &amp; POS Transaction Engines
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
                  Idempotent payment orchestration, multi-gateway routing, POS
                  terminal integration, and automated T+0/T+1 double-entry
                  settlement ledgers.
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-[#090A0E] p-4">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 font-mono text-[11px] text-slate-400">
                  <span>SETTLEMENT_RAIL_STATUS</span>
                  <span className="text-emerald-400">● 0.00% DRIFT</span>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {[
                    { rail: "UPI / IMPS Payout", ms: "14ms", rate: "99.7%" },
                    { rail: "POS Terminal Bridge", ms: "22ms", rate: "99.9%" },
                    { rail: "Webhook Reconciler", ms: "4ms", rate: "Locked" },
                  ].map((item) => (
                    <div
                      key={item.rail}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5"
                    >
                      <div className="text-xs font-medium text-slate-200">
                        {item.rail}
                      </div>
                      <div className="mt-1.5 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-orange-300">{item.ms}</span>
                        <span className="text-slate-400">{item.rate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Agentic AI & RAG (5 cols) */}
          <SpotlightCard
            className="lg:col-span-5"
            spotlightColor="rgba(34, 211, 238, 0.16)"
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                  <Bot className="h-3.5 w-3.5" />
                  AGENTIC AI &amp; RAG
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  Stateful LangGraph Agents
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Private enterprise RAG assistants and multi-step tool-calling
                  agents with deterministic guardrails and source citations.
                </p>
              </div>

              <div className="space-y-2 rounded-xl border border-white/[0.07] bg-[#090A0E] p-4 font-mono text-xs">
                <div className="flex items-center justify-between rounded-lg border border-cyan-400/20 bg-cyan-500/[0.06] px-3 py-2 text-cyan-200">
                  <span>01. Hybrid Vector Retrieval</span>
                  <span className="text-[11px] text-cyan-400">pgvector</span>
                </div>
                <div className="mx-auto h-3 w-[1px] bg-white/15" />
                <div className="flex items-center justify-between rounded-lg border border-blue-400/20 bg-blue-500/[0.06] px-3 py-2 text-blue-200">
                  <span>02. Policy &amp; Tool Execution</span>
                  <span className="text-[11px] text-blue-400">LangGraph</span>
                </div>
                <div className="mx-auto h-3 w-[1px] bg-white/15" />
                <div className="flex items-center justify-between rounded-lg border border-emerald-400/20 bg-emerald-500/[0.06] px-3 py-2 text-emerald-200">
                  <span>03. Citation &amp; Audit Guard</span>
                  <span className="text-[11px] text-emerald-400">98.6%</span>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: Screenshot 4 Inspired Quality & Well-Tested Code Card (5 cols) */}
          <SpotlightCard
            className="lg:col-span-5"
            spotlightColor="rgba(16, 185, 129, 0.16)"
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  RELIABLE, TESTED CODE
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Automated QA, Security &amp; 24/7 SLA
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Every release passes strict unit/integration gates, OWASP
                  scans, and blue-green canary checks before hitting users.
                </p>
              </div>

              {/* Screenshot 4 Inspired Floating Code + Passed Pill */}
              <div className="rounded-xl border border-white/[0.07] bg-[#090A0E] p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">
                    ci-pipeline.yml
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-2 w-3/4 rounded-full bg-indigo-500/45" />
                  <div className="h-2 w-11/12 rounded-full bg-blue-500/45" />
                  <div className="h-2 w-2/3 rounded-full bg-slate-700/60" />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    All tests passed
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    0 critical CVEs
                  </span>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4: Huly Command-Palette Developer Craft (4 cols) */}
          <SpotlightCard
            className="lg:col-span-4"
            spotlightColor="rgba(59, 130, 246, 0.16)"
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-blue-400/25 bg-blue-400/10 px-2.5 py-1 font-mono text-[11px] text-blue-300">
                  <Command className="h-3.5 w-3.5" />
                  ENTERPRISE UX
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Keyboard-First SaaS Interfaces
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Sub-50ms Next.js TypeScript portals designed for operator
                  velocity, multi-tenant RBAC, and clarity at scale.
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#090A0E] p-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2 text-slate-400">
                  <span>⌘ Run architecture action...</span>
                  <span className="rounded border border-white/10 px-1.5 py-0.5 text-[10px]">
                    ⌘K
                  </span>
                </div>
                <div className="mt-2 space-y-1 text-[11px]">
                  <div className="rounded bg-blue-500/15 px-2.5 py-1.5 text-blue-200">
                    → Deploy Spring Microservice
                  </div>
                  <div className="px-2.5 py-1 text-slate-400">
                    → Inspect Ledger Telemetry
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 5: Domain ERP & Retail Systems (3 cols) */}
          <SpotlightCard
            className="lg:col-span-3"
            spotlightColor="rgba(99, 102, 241, 0.18)"
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-400/25 bg-indigo-400/10 px-2.5 py-1 font-mono text-[11px] text-indigo-300">
                  <Store className="h-3.5 w-3.5" />
                  RETAIL ERP
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Multi-Store POS &amp; Billing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Proven across retail &amp; pharmacy chains like Vedic Care—GST
                  billing, expiry alerts, and cloud sync.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#090A0E] px-3.5 py-2.5 font-mono text-[11px] text-indigo-300">
                99.9% Offline-Resilient Sync
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
