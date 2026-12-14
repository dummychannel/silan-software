import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Code2, Compass, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/silan-data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "Company & Leadership",
  description:
    "About Silan Software Pvt. Ltd.—founded in August 2020 in Bhubaneswar, Odisha to engineer scalable custom software, Agentic AI, and fintech systems.",
};

const VALUES = [
  {
    icon: Code2,
    title: "Engineering Depth First",
    desc: "We prioritize clean domain boundaries, strong typing, automated tests, and maintainable architectures over quick-fix templates.",
  },
  {
    icon: ShieldCheck,
    title: "Production Accountability",
    desc: "From financial ledgers to AI guardrails, we design systems with observability, security audits, and explicit failure recovery.",
  },
  {
    icon: Compass,
    title: "Pragmatic Modernization",
    desc: "Whether launching a new AI product or migrating legacy Java systems, we deliver incremental production value every sprint.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
            About Silan Software
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Software craftsmanship rooted in Odisha, engineered for global scale.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Incorporated on {COMPANY_INFO.founded} in Bhubaneswar,{" "}
            {COMPANY_INFO.legalName} builds resilient custom software, fintech
            payment infrastructure, and Agentic AI platforms—while nurturing
            applied engineering talent through our dedicated R&D Lab.
          </p>
        </div>

        {/* Corporate Identity Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <SpotlightCard key={val.title}>
                <Icon className="h-6 w-6 text-cyan-300" />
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

        {/* Leadership & Corporate Registry */}
        <div id="leadership" className="scroll-mt-28 mt-16 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-white">
              Leadership
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {COMPANY_INFO.leadership.map((leader) => (
                <div
                  key={leader.name}
                  className="glass-card rounded-2xl p-6"
                >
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

          <div id="profile" className="scroll-mt-28 glass-panel rounded-2xl p-6 lg:col-span-5">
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

        <div className="mt-14">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Connect with our team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
