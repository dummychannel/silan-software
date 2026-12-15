"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  Box,
  CheckCircle2,
  Clock,
  Command,
  ShieldCheck,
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
              Products &amp; Engineering Matrix
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built for Agentic AI, Healthcare &amp; Enterprise Ops.
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <p className="max-w-xs text-sm text-slate-400">
              Every product and system we ship combines clean domain modeling,
              automated verification, and production security.
            </p>
            <ScrollDrivenGears />
          </div>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid gap-5 lg:grid-cols-12"
        >
          {/* Card 1: Hospital Management & Automation (7 cols) */}
          <SpotlightCard
            className="lg:col-span-7"
            spotlightColor="rgba(245, 158, 11, 0.15)"
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 font-mono text-[11px] text-amber-300">
                  <Activity className="h-3.5 w-3.5" />
                  HOSPITAL MANAGEMENT &amp; AUTOMATION
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  Intelligent Clinical, OPD/IPD &amp; Pharmacy Operations
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
                  Unified patient admissions, EMR, lab result sync, pharmacy
                  expiry alerts, and Agentic AI discharge summarization built for
                  modern hospitals.
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-[#090A0E] p-4">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 font-mono text-[11px] text-slate-400">
                  <span>HOSPITAL_AUTOMATION_SUITE</span>
                  <Link
                    href="/products/hospital-management"
                    className="text-emerald-400 hover:underline"
                  >
                    ● Explore Product →
                  </Link>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {[
                    { module: "OPD / IPD Intake", metric: "3.2x", state: "Faster" },
                    { module: "AI Discharge Prep", metric: "-74%", state: "Wait Time" },
                    { module: "Pharmacy & Lab", metric: "99.98%", state: "Synced" },
                  ].map((item) => (
                    <div
                      key={item.module}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5"
                    >
                      <div className="text-xs font-medium text-slate-200">
                        {item.module}
                      </div>
                      <div className="mt-1.5 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-amber-300">{item.metric}</span>
                        <span className="text-slate-400">{item.state}</span>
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

          {/* Card 3: Asset Management (4 cols) */}
          <SpotlightCard
            className="lg:col-span-4"
            spotlightColor="rgba(99, 102, 241, 0.16)"
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-400/25 bg-indigo-400/10 px-2.5 py-1 font-mono text-[11px] text-indigo-300">
                  <Box className="h-3.5 w-3.5" />
                  ASSET MANAGEMENT
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  QR Tracking, Custody &amp; Audits
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Track hardware lifecycle, custody handoffs, warranty
                  renewals, and preventative maintenance across multi-site teams.
                </p>
              </div>
              <Link
                href="/products/asset-management"
                className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#090A0E] px-3.5 py-2.5 font-mono text-xs text-indigo-300 hover:border-indigo-400/40"
              >
                <span>68% Faster Audits</span>
                <span>Explore →</span>
              </Link>
            </div>
          </SpotlightCard>

          {/* Card 4: Attendance Management (4 cols) */}
          <SpotlightCard
            className="lg:col-span-4"
            spotlightColor="rgba(59, 130, 246, 0.16)"
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-blue-400/25 bg-blue-400/10 px-2.5 py-1 font-mono text-[11px] text-blue-300">
                  <Clock className="h-3.5 w-3.5" />
                  ATTENDANCE MANAGEMENT
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Biometric, Geo-Fence &amp; Shifts
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Automated shift rosters, biometric hardware sync, mobile
                  geo-fencing, leave approvals, and payroll-ready exports.
                </p>
              </div>
              <Link
                href="/products/attendance-management"
                className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#090A0E] px-3.5 py-2.5 font-mono text-xs text-blue-300 hover:border-blue-400/40"
              >
                <span>99.95% Device Sync</span>
                <span>Explore →</span>
              </Link>
            </div>
          </SpotlightCard>

          {/* Card 5: Quality & Security Engineering (4 cols) */}
          <SpotlightCard
            className="lg:col-span-4"
            spotlightColor="rgba(16, 185, 129, 0.16)"
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  RELIABLE, TESTED CODE
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Automated QA &amp; 24/7 Cloud SLA
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Every release passes strict automated tests, OWASP security
                  scans, and zero-downtime Kubernetes rollouts.
                </p>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#090A0E] px-3.5 py-2.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  All tests passed
                </span>
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <Command className="h-3 w-3" />
                  0 CVEs
                </span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
