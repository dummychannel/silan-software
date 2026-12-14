import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, Store } from "lucide-react";
import { ACADEMIC_PARTNERS } from "@/data/silan-data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "Clients & Partners",
  description:
    "Organizations, retail networks, and academic institutions partnering with Silan Software Pvt. Ltd.",
};

const INDUSTRY_CLIENTS = [
  {
    icon: Store,
    sector: "Retail & Healthcare ERP",
    name: "Vedic Care",
    summary:
      "Multi-branch pharmacy & retail chain running high-speed GST billing, batch expiry tracking, vendor procurement, and centralized analytics.",
  },
  {
    icon: Building2,
    sector: "Fintech & Merchant Infrastructure",
    name: "Payment & POS Networks",
    summary:
      "Custom pay-in, payout, and POS settlement integrations engineered with double-entry ledger reconciliation and high-availability APIs.",
  },
  {
    icon: Building2,
    sector: "Enterprise AI & Operations",
    name: "B2B SaaS & Operations Teams",
    summary:
      "Private LangGraph RAG assistants, document extraction workflows, and Spring Boot / Next.js platform modernizations.",
  },
];

export default function ClientsPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            Clients &amp; Ecosystem
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Trusted by businesses and academic institutions.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            From retail ERP and fintech infrastructure to university engineering
            partnerships across Odisha and India.
          </p>
        </div>

        {/* Industry Engagements */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {INDUSTRY_CLIENTS.map((client) => {
            const Icon = client.icon;
            return (
              <SpotlightCard key={client.name} className="p-6">
                <Icon className="h-6 w-6 text-blue-400" />
                <div className="mt-4 font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  {client.sector}
                </div>
                <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                  {client.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {client.summary}
                </p>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Institutional Partners */}
        <div className="mt-16 rounded-2xl border border-white/[0.08] bg-[#111216] p-8">
          <h2 className="font-display text-2xl font-bold text-white">
            Academic &amp; Institutional Collaborations
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Universities and engineering colleges collaborating with Silan
            Academy for technical workshops, curriculum support, and applied
            internships.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMIC_PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0B0C10] px-4 py-3 text-sm font-medium text-slate-200"
              >
                <GraduationCap className="h-4 w-4 shrink-0 text-indigo-400" />
                <span>{partner}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#090A0C] hover:bg-slate-200"
          >
            Partner with Silan Software
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
