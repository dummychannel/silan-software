"use client";

import { motion } from "framer-motion";

const TECH_CAPABILITIES = [
  "Agentic AI & LangGraph",
  "Hospital Management & Automation",
  "Enterprise Asset Management",
  "Biometric & Geo Attendance",
  "Java 21 & Spring Boot",
  "Next.js & TypeScript",
  "Retrieval-Augmented Generation",
  "Kubernetes & AWS Cloud",
  "PostgreSQL & pgvector",
];

const METRICS = [
  { value: "2020", label: "Incorporated in India" },
  { value: "99.98%", label: "Production SLA Target" },
  { value: "3 Suites", label: "Flagship Software Products" },
  { value: "End-to-End", label: "Agentic AI to Cloud Ops" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-white/[0.06] bg-[#0B0C10]/45 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl px-6 py-10"
      >
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {item.value}
              </div>
              <div className="font-mono text-xs text-slate-400">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="relative overflow-hidden border-t border-white/[0.05] bg-[#08090C]/55 py-3.5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#08090C] to-transparent dark:opacity-100 opacity-0" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#08090C] to-transparent dark:opacity-100 opacity-0" />
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {[...TECH_CAPABILITIES, ...TECH_CAPABILITIES].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
                {item}
              </span>
              <span className="h-1 w-1 rounded-full bg-blue-500/70" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
