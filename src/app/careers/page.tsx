import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Cpu, Mail, MapPin } from "lucide-react";
import { COMPANY_INFO } from "@/data/silan-data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Silan Software Pvt. Ltd. in Bhubaneswar or hybrid—building Agentic AI workflows, Java Spring Boot platforms, and Next.js enterprise products.",
};

const OPEN_ROLES = [
  {
    team: "AGENTIC AI LAB",
    title: "Agentic AI & RAG Engineer",
    location: "Bhubaneswar / Hybrid",
    stack: ["Python", "LangGraph", "LangChain", "pgvector", "FastAPI"],
    summary:
      "Design stateful multi-agent graphs, hybrid retrieval pipelines, and groundedness evaluation harnesses for healthcare and enterprise automation.",
  },
  {
    team: "BACKEND ARCHITECTURE",
    title: "Senior Java & Spring Boot Engineer",
    location: "Bhubaneswar / Hybrid",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Kafka", "Docker"],
    summary:
      "Architect distributed backend services powering Hospital Management, Asset Tracking, and Attendance platforms at high availability.",
  },
  {
    team: "PRODUCT ENGINEERING",
    title: "Next.js & TypeScript Frontend Engineer",
    location: "Bhubaneswar / Hybrid",
    stack: ["Next.js 15", "React", "TypeScript", "Tailwind CSS"],
    summary:
      "Craft high-density, accessible operational consoles and data-rich workflows for clinical teams and enterprise administrators.",
  },
  {
    team: "CLOUD & RELIABILITY",
    title: "DevSecOps & Cloud Engineer",
    location: "Bhubaneswar / Hybrid",
    stack: ["AWS", "Kubernetes", "GitHub Actions", "OWASP", "Grafana"],
    summary:
      "Maintain blue-green CI/CD deployment pipelines, automated vulnerability scanning, and 24/7 observability telemetry.",
  },
];

export default function CareersPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 font-mono text-[11px] text-blue-300">
            <Briefcase className="h-3.5 w-3.5" />
            CAREERS AT SILAN SOFTWARE
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Build autonomous AI &amp; enterprise software with us.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Join an engineering-first team in Bhubaneswar crafting Agentic AI
            systems, hospital automation suites, and scalable cloud products.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {OPEN_ROLES.map((role) => (
            <SpotlightCard key={role.title} className="p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-cyan-300">
                      {role.team}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-amber-300" />
                      {role.location}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-bold text-white">
                    {role.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {role.summary}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-white/[0.08] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {role.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-[#0B0C10] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`mailto:${COMPANY_INFO.emails.careers}?subject=${encodeURIComponent(
                      `Application: ${role.title}`
                    )}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Apply via {COMPANY_INFO.emails.careers}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#10131C]/85 p-8 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
              <Cpu className="h-4 w-4" />
              STUDENTS &amp; GRADUATES
            </div>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Looking for structured project internships?
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Explore our 2–3 month applied internships in Agentic AI, Spring
              Boot, and Java DSA.
            </p>
          </div>
          <Link
            href="/internship"
            className="btn-contrast inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0C]"
          >
            View Internships
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
