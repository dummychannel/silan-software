"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cloud,
  Cpu,
  CreditCard,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

interface PracticeArea {
  id: string;
  step: string;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  contactScope: string;
  topBar: string;
  spotlight: string;
  metrics: { label: string; value: string }[];
  topology: { name: string; tech: string }[];
  highlights: string[];
  stack: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "fintech",
    step: "01",
    tabLabel: "Fintech Rails",
    badge: "FINTECH & PAYMENT SYSTEMS",
    title: "Payment Orchestration, Pay-In / Payout & POS Rails",
    description:
      "Deterministic, ACID-compliant financial software engineered to handle high transaction concurrency, automated settlement, and multi-gateway failover.",
    contactScope: "Fintech / Payment Rails",
    topBar: "from-amber-400/90 via-orange-500/75 to-transparent",
    spotlight: "rgba(245, 158, 11, 0.14)",
    icon: CreditCard,
    metrics: [
      { label: "P99 Commit", value: "18ms" },
      { label: "Reconciliation Drift", value: "0.00%" },
      { label: "Auth Uptime", value: "99.98%" },
    ],
    topology: [
      { name: "Gateway Ingress", tech: "HMAC + Idempotency" },
      { name: "Rail Router", tech: "Java 21 + Kafka" },
      { name: "Settlement Core", tech: "ACID PostgreSQL" },
    ],
    highlights: [
      "Pay-In & Payout API orchestration with idempotency guards",
      "POS terminal integrations & real-time retail checkout bridges",
      "Double-entry ledger architecture & automated T+0 reconciliation",
      "Webhook replay queues, anomaly detection & immutable audit logs",
    ],
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Kafka", "Redis"],
  },
  {
    id: "agentic-ai",
    step: "02",
    tabLabel: "Agentic AI & RAG",
    badge: "AGENTIC AI & RAG SYSTEMS",
    title: "Private RAG Copilots & Multi-Agent Automation",
    description:
      "Production AI architectures grounded in your enterprise data—combining hybrid vector retrieval with stateful LangGraph agents that execute real business workflows.",
    contactScope: "Agentic AI & RAG",
    topBar: "from-cyan-400/90 via-blue-500/75 to-transparent",
    spotlight: "rgba(34, 211, 238, 0.15)",
    icon: Bot,
    metrics: [
      { label: "Grounded Accuracy", value: "98.6%" },
      { label: "First Token", value: "420ms" },
      { label: "Ops Saved", value: "62%" },
    ],
    topology: [
      { name: "Hybrid Retrieval", tech: "pgvector + BM25" },
      { name: "LangGraph State", tech: "Tool Guardrails" },
      { name: "Citation Eval", tech: "FastAPI + ACL" },
    ],
    highlights: [
      "Hybrid semantic + keyword RAG over internal SOPs & databases",
      "LangGraph multi-agent orchestration with human-in-the-loop gates",
      "Automated document, invoice & KYC extraction pipelines",
      "Evaluation harnesses for groundedness, latency & cost control",
    ],
    stack: ["Python", "LangGraph", "LangChain", "pgvector", "FastAPI"],
  },
  {
    id: "enterprise",
    step: "03",
    tabLabel: "Enterprise Core",
    badge: "CUSTOM ENTERPRISE PLATFORMS",
    title: "Full-Stack SaaS, ERP & Microservices Architecture",
    description:
      "End-to-end product engineering pairing resilient Java Spring Boot or Node backends with crisp Next.js TypeScript applications tailored to your domain.",
    contactScope: "Custom Software / SaaS",
    topBar: "from-indigo-400/90 via-blue-500/75 to-transparent",
    spotlight: "rgba(59, 130, 246, 0.16)",
    icon: Layers,
    metrics: [
      { label: "Edge UI SSR", value: "34ms" },
      { label: "APIs Shipped", value: "120+" },
      { label: "Branch Sync", value: "99.9%" },
    ],
    topology: [
      { name: "Next.js Edge UI", tech: "TypeScript + RBAC" },
      { name: "Spring Mesh", tech: "Microservices" },
      { name: "Domain Ledger", tech: "Redis + MySQL" },
    ],
    highlights: [
      "Greenfield SaaS & B2B portal design and engineering",
      "Multi-branch retail, pharmacy & GST billing ERP suites (Vedic Care)",
      "Legacy monolith modernization into modular microservices",
      "Multi-tenant RBAC, SSO & partner API ecosystems",
    ],
    stack: ["Next.js", "TypeScript", "Spring Boot", "MERN", "MySQL"],
  },
  {
    id: "cloud",
    step: "04",
    tabLabel: "Cloud & DevSecOps",
    badge: "CLOUD, DEVSECOPS & QA",
    title: "Cloud Infrastructure, Security Testing & SLA Ops",
    description:
      "Hardened infrastructure pipelines and ongoing reliability engineering so your software ships rapidly without compromising uptime or security.",
    contactScope: "Cloud & DevSecOps",
    topBar: "from-emerald-400/90 via-cyan-500/75 to-transparent",
    spotlight: "rgba(16, 185, 129, 0.15)",
    icon: Cloud,
    metrics: [
      { label: "Deploy Speed", value: "< 45s" },
      { label: "Critical CVEs", value: "0" },
      { label: "SLA Coverage", value: "24/7" },
    ],
    topology: [
      { name: "SAST / OWASP Gate", tech: "GitHub Actions" },
      { name: "Canary Rollout", tech: "AWS + K8s" },
      { name: "Live Telemetry", tech: "Grafana + OTel" },
    ],
    highlights: [
      "Docker & Kubernetes orchestration across AWS / hybrid cloud",
      "Zero-downtime blue-green CI/CD release pipelines",
      "SAST/DAST & OWASP security testing before production",
      "24/7 observability, alerting & long-term SLA maintenance",
    ],
    stack: ["AWS", "Docker", "Kubernetes", "GitHub Actions", "Grafana"],
  },
];

const ENGAGEMENT_MODELS = [
  {
    name: "Dedicated Engineering Squad",
    cadence: "Ongoing Sprint Retainer",
    idealFor: "Scaling product roadmaps, multi-quarter AI/fintech initiatives",
    includes: [
      "Senior Java/AI Architect + Full-Stack Engineers",
      "Weekly production increments & code reviews",
      "Shared Slack/Linear cadence & SLA ownership",
    ],
  },
  {
    name: "Fixed-Scope Product Build",
    cadence: "4 – 12 Week Milestone Delivery",
    idealFor: "Greenfield MVPs, payment gateway bridges, enterprise portals",
    includes: [
      "48h discovery blueprint & fixed milestone schedule",
      "End-to-end UI, API, QA & cloud deployment",
      "Full source handover, docs & team onboarding",
    ],
  },
  {
    name: "Architecture & AI Readiness Audit",
    cadence: "2-Week Deep Diagnostic",
    idealFor: "Legacy monolith bottlenecks, RAG accuracy & security hardening",
    includes: [
      "Load, latency & OWASP vulnerability profiling",
      "Strangler-fig modernization or RAG eval roadmap",
      "Actionable cost, schema & infra recommendations",
    ],
  },
];

export function SolutionsExplorer() {
  const [activeId, setActiveId] = useState(PRACTICE_AREAS[0].id);
  const current =
    PRACTICE_AREAS.find((p) => p.id === activeId) ?? PRACTICE_AREAS[0];
  const CurrentIcon = current.icon;

  return (
    <div className="space-y-20">
      {/* Interactive Huly Lightsaber Practice Explorer */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="lightsaber-frame p-[1.5px]"
      >
        <div
          aria-hidden="true"
          className="lightsaber-border-mask pointer-events-none absolute inset-0 rounded-[20px] opacity-85"
        />
        <div className="relative z-10 overflow-hidden rounded-[19px] bg-[#0B0C10]">
          {/* Interactive Tab Strip */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] bg-[#0E1016]/90 px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>INTERACTIVE PRACTICE BLUEPRINT</span>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.07] bg-black/45 p-1">
              {PRACTICE_AREAS.map((area) => {
                const Icon = area.icon;
                const active = area.id === activeId;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setActiveId(area.id)}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-200"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="solutions-active-tab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg border border-blue-400/35 bg-gradient-to-r from-amber-500/20 via-blue-500/25 to-cyan-500/20"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5 text-cyan-300" />
                    <span className="relative z-10">{area.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Practice Body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid gap-8 p-6 lg:grid-cols-12 lg:p-8"
            >
              <div className="space-y-6 lg:col-span-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-md border border-amber-400/25 bg-amber-500/10 px-2.5 py-1 font-mono text-[10px] tracking-widest text-amber-300">
                    <CurrentIcon className="h-3.5 w-3.5" />
                    {current.badge}
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    {current.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {current.description}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {current.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {m.label}
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-cyan-300">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/contact?scope=${encodeURIComponent(current.contactScope)}`}
                  className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0C] shadow-[0_0_24px_rgba(245,158,11,0.45)] transition-all hover:bg-amber-50"
                >
                  Scope {current.tabLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="flex flex-col justify-between gap-5 lg:col-span-6">
                {/* Topology Strip */}
                <div className="keep-dark rounded-xl border border-white/[0.08] bg-[#07080B] p-4">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Cpu className="h-3.5 w-3.5 text-blue-400" />
                      Reference Execution Pipeline
                    </span>
                    <span className="text-emerald-400">● Production Pattern</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {current.topology.map((node, idx) => (
                      <div
                        key={node.name}
                        className="rounded-lg border border-white/[0.08] bg-[#10131C] p-3"
                      >
                        <div className="font-mono text-[10px] text-amber-300">
                          0{idx + 1}
                        </div>
                        <div className="mt-1 text-xs font-semibold text-white">
                          {node.name}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] text-cyan-300">
                          {node.tech}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Deliverables */}
                <ul className="space-y-2.5">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-[#131620] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Deep-Dive 2x2 Cards with Top Hairlines & Topology */}
      <div>
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              Practice Deep-Dive
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Every capability engineered end-to-end.
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-400">
            4 Specialized Domains
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PRACTICE_AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <SpotlightCard
                key={area.id}
                spotlightColor={area.spotlight}
                className="p-0"
              >
                <div
                  aria-hidden="true"
                  className={cn("h-[2px] w-full bg-gradient-to-r", area.topBar)}
                />
                <div
                  id={area.id}
                  className="scroll-mt-28 flex h-full flex-col justify-between p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-cyan-300">
                        <Icon className="h-3.5 w-3.5" />
                        {area.badge}
                      </div>
                      <span className="font-mono text-xs text-slate-500">
                        {area.step}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {area.description}
                    </p>

                    {/* Mini Pipeline Bar */}
                    <div className="mt-5 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.07] bg-black/35 p-3 font-mono text-[11px]">
                      {area.topology.map((node, i) => (
                        <div key={node.name} className="flex items-center gap-1.5">
                          <span className="rounded bg-white/[0.06] px-2 py-0.5 text-slate-200">
                            {node.name}
                          </span>
                          {i < area.topology.length - 1 && (
                            <ArrowRight className="h-3 w-3 text-slate-500" />
                          )}
                        </div>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-2">
                      {area.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {area.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-[#0B0C10] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/contact?scope=${encodeURIComponent(area.contactScope)}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200"
                    >
                      Start build
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Engagement Models Matrix */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0D0F15]/85 p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-amber-300">
              <ShieldCheck className="h-4 w-4" />
              Engagement Models
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Flexible collaboration tailored to your roadmap.
            </h2>
          </div>
          <Link
            href="/contact"
            className="btn-contrast inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0C] shadow-[0_0_24px_rgba(245,158,11,0.45)] hover:bg-amber-50"
          >
            Request Technical Proposal
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model) => (
            <div
              key={model.name}
              className="rounded-xl border border-white/[0.08] bg-[#090A0E]/90 p-5"
            >
              <span className="font-mono text-[11px] text-cyan-300">
                {model.cadence}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-white">
                {model.name}
              </h3>
              <p className="mt-1.5 text-xs text-slate-400">{model.idealFor}</p>
              <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-slate-300">
                {model.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
