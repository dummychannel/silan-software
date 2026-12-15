import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Building2,
  Cpu,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/silan-data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "About Silan — Agentic AI & Intelligent Software Company",
  description:
    "Silan Software Pvt. Ltd. is an Agentic AI and enterprise software engineering company building autonomous LangGraph agents, private RAG systems, and intelligent automation platforms.",
};

const AGENTIC_PILLARS = [
  {
    icon: Bot,
    badge: "AUTONOMOUS AGENTS",
    title: "Multi-Agent Orchestration",
    desc: "We architect stateful LangGraph agent graphs that reason across enterprise tools, trigger ERP updates, and verify outputs with deterministic guardrails.",
  },
  {
    icon: Network,
    badge: "PRIVATE RAG SYSTEMS",
    title: "Grounded Enterprise Memory",
    desc: "Hybrid semantic + BM25 vector pipelines (pgvector) with tenant-level ACL metadata filtering so every AI response stays private, cited, and auditable.",
  },
  {
    icon: ShieldCheck,
    badge: "VERTICAL AI PRODUCTS",
    title: "Built-In Domain Automation",
    desc: "We embed Agentic AI directly into real operational software—powering Hospital Automation, Asset Lifecycle intelligence, and Workforce Attendance.",
  },
];

const AGENT_ARCHITECTURE = [
  { step: "01", title: "Perception & Retrieval", detail: "Ingest clinical, ERP, and SOP knowledge into ACL-filtered pgvector stores." },
  { step: "02", title: "Reasoning & Planning", detail: "LangGraph orchestrators break complex operational goals into verifiable sub-tasks." },
  { step: "03", title: "Guarded Tool Execution", detail: "Agents invoke Java Spring Boot & Next.js APIs with schema validation and human checkpoints." },
  { step: "04", title: "Continuous Evaluation", detail: "Automated faithfulness, latency, and policy audits ensure zero-hallucination reliability." },
];

export default function AboutPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Agentic AI Company Hero */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            AGENTIC AI &amp; AUTONOMOUS SOFTWARE COMPANY
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Engineering autonomous AI systems that act, verify, and scale.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Incorporated on {COMPANY_INFO.founded} in Bhubaneswar,{" "}
            {COMPANY_INFO.legalName} is an{" "}
            <span className="font-semibold text-white">
              Agentic AI &amp; enterprise software company
            </span>{" "}
            transforming complex organizational workflows—from Hospital
            Automation and Asset Intelligence to custom full-stack platforms—into
            autonomous, reliable digital operations.
          </p>
        </div>

        {/* 3 Agentic AI Identity Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {AGENTIC_PILLARS.map((val) => {
            const Icon = val.icon;
            return (
              <SpotlightCard key={val.title} className="p-6">
                <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-cyan-300">
                  <Icon className="h-3.5 w-3.5" />
                  {val.badge}
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-white">
                  {val.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {val.desc}
                </p>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Agentic Loop Showcase */}
        <div className="lightsaber-frame mt-16 p-[1.5px]">
          <div
            aria-hidden="true"
            className="lightsaber-border-mask pointer-events-none absolute inset-0 rounded-[20px] opacity-80"
          />
          <div className="relative z-10 rounded-[19px] bg-[#0B0C10] p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
                  <Cpu className="h-4 w-4" />
                  How Silan Builds Agentic Systems
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  From static software to goal-driven AI agents.
                </h2>
              </div>
              <Link
                href="/services/agentic-ai-automation"
                className="btn-contrast inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#090A0C]"
              >
                Explore Agentic AI
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {AGENT_ARCHITECTURE.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-white/[0.08] bg-[#11131B] p-5"
                >
                  <span className="font-mono text-xs text-cyan-300">
                    STAGE {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership & Corporate Registry */}
        <div id="leadership" className="scroll-mt-28 mt-16 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-white">
              Leadership
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {COMPANY_INFO.leadership.map((leader) => (
                <div key={leader.name} className="glass-card rounded-2xl p-6">
                  <div className="font-display text-lg font-bold text-white">
                    {leader.name}
                  </div>
                  <div className="mt-1 font-mono text-xs text-blue-400">
                    {leader.role}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {leader.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            id="profile"
            className="scroll-mt-28 glass-panel rounded-2xl p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
              <Building2 className="h-4 w-4" />
              Corporate Profile
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-2.5">
                <dt className="text-slate-400">Legal Entity</dt>
                <dd className="text-right font-medium text-white">
                  {COMPANY_INFO.legalName}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-2.5">
                <dt className="text-slate-400">Primary Focus</dt>
                <dd className="text-right font-medium text-cyan-300">
                  Agentic AI &amp; Enterprise Software
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-2.5">
                <dt className="text-slate-400">Incorporated</dt>
                <dd className="text-right font-mono text-slate-200">
                  {COMPANY_INFO.founded}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-2.5">
                <dt className="text-slate-400">CIN</dt>
                <dd className="text-right font-mono text-xs text-slate-200">
                  {COMPANY_INFO.cin}
                </dd>
              </div>
              <div className="flex flex-col gap-1 pt-1">
                <dt className="text-slate-400">Headquarters</dt>
                <dd className="text-xs leading-relaxed text-slate-300">
                  {COMPANY_INFO.address}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0C]"
          >
            Partner with Our AI Team
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-blue-400/50"
          >
            View Open Roles
          </Link>
        </div>
      </div>
    </div>
  );
}
