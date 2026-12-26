"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/silan-data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "agentic-ai-automation": Bot,
  "web-application-development": Globe,
  "mobile-application-development": Smartphone,
  "enterprise-application-development": Layers,
};

const ENGAGEMENT_MODELS = [
  {
    name: "Dedicated Engineering Squad",
    cadence: "Ongoing Sprint Retainer",
    idealFor: "Scaling product roadmaps and multi-quarter AI initiatives",
    includes: [
      "Senior AI/Java Architect + Full-Stack Engineers",
      "Weekly production increments & code reviews",
      "Shared sprint cadence & SLA ownership",
    ],
  },
  {
    name: "Fixed-Scope Product Build",
    cadence: "4 – 12 Week Milestone Delivery",
    idealFor: "Greenfield SaaS, hospital automation & enterprise portals",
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
  const [activeSlug, setActiveSlug] = useState(SERVICES_DATA[0].slug);
  const current =
    SERVICES_DATA.find((s) => s.slug === activeSlug) ?? SERVICES_DATA[0];
  const CurrentIcon = SERVICE_ICONS[current.slug] ?? Cpu;

  return (
    <div className="space-y-20">
      {/* Interactive Huly Lightsaber Service Explorer */}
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
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] bg-[#0E1016]/90 px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>INTERACTIVE SERVICE BLUEPRINT</span>
            </div>

            <div
              data-lenis-prevent
              className="flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto overscroll-x-contain rounded-xl border border-white/[0.07] bg-black/45 p-1"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {SERVICES_DATA.map((service) => {
                const Icon = SERVICE_ICONS[service.slug] ?? Cpu;
                const active = service.slug === activeSlug;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => setActiveSlug(service.slug)}
                    className={cn(
                      "relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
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
                    <span className="relative z-10">
                      {service.title.replace(" Application Development", "").replace(" & Enterprise Automation", "")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid gap-8 p-6 lg:grid-cols-12 lg:p-8"
            >
              <div className="min-w-0 space-y-6 lg:col-span-6">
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

                <div className="flex flex-wrap gap-3">
                  <Link
                    href={current.href}
                    className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0C] shadow-[0_0_24px_rgba(245,158,11,0.45)] transition-all hover:bg-amber-50"
                  >
                    Open Service Page
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/contact?scope=${encodeURIComponent(current.title)}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-blue-400/50"
                  >
                    Scope Build
                  </Link>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-5 lg:col-span-6">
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

                <ul className="space-y-2.5">
                  {current.deliverables.map((item) => (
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

      {/* Deep-Dive Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {SERVICES_DATA.map((service, idx) => {
          const Icon = SERVICE_ICONS[service.slug] ?? Cpu;
          return (
            <SpotlightCard key={service.slug} className="p-0">
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-amber-400/80 via-blue-500/80 to-cyan-400/80"
              />
              <div className="flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-cyan-300">
                      <Icon className="h-3.5 w-3.5" />
                      {service.badge}
                    </div>
                    <span className="font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.deliverables.map((item) => (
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
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-[#0B0C10] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200"
                  >
                    Service details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Engagement Models */}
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
