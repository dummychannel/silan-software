import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  GitBranch,
  GraduationCap,
} from "lucide-react";
import { ACADEMIC_PARTNERS, INTERNSHIP_TRACKS } from "@/data/silan-data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "Internship Programs",
  description:
    "Project-driven software engineering and Agentic AI internships at Silan Software Pvt. Ltd. in Bhubaneswar.",
};

const INTERNSHIP_BENEFITS = [
  "Work on real Git repositories with PR code reviews",
  "Hands-on mentorship from practicing Spring Boot & AI engineers",
  "Production deployment walkthroughs & system architecture sessions",
  "Project completion certificate & technical interview prep",
];

export default function InternshipPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-300">
            <Briefcase className="h-3.5 w-3.5" />
            SILAN APPLIED INTERNSHIPS
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Bridge classroom theory and production engineering.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Short-term, project-driven internships (6 weeks to 3 months) where
            students and graduates ship real Agentic AI, Spring Boot, Next.js,
            and Data Science codebases.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {INTERNSHIP_TRACKS.map((track) => (
            <SpotlightCard key={track.title} className="p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="font-mono text-[11px] text-amber-300">
                    {track.duration}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-bold text-white">
                    {track.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {track.focus}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono text-cyan-300">
                    <GitBranch className="h-3.5 w-3.5" />
                    Mentored Project Delivery
                  </span>
                  <Link
                    href={`/contact?scope=${encodeURIComponent(`Internship: ${track.title}`)}`}
                    className="font-semibold text-white hover:text-amber-300"
                  >
                    Apply →
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl p-7 lg:col-span-6">
            <h2 className="font-display text-xl font-bold text-white">
              What Every Intern Ships
            </h2>
            <ul className="mt-5 space-y-3">
              {INTERNSHIP_BENEFITS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-7 lg:col-span-6">
            <h2 className="font-display text-xl font-bold text-white">
              Campus &amp; University Collaborations
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Partnering with engineering colleges across Odisha and India.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {ACADEMIC_PARTNERS.map((partner) => (
                <span
                  key={partner}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0B0C10] px-3 py-1.5 text-xs text-slate-200"
                >
                  <GraduationCap className="h-3.5 w-3.5 text-indigo-400" />
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/contact?scope=Internship"
            className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#090A0C]"
          >
            Apply for Upcoming Cohort
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://silansoftware.tech/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:border-blue-400/50"
          >
            Visit Visual Academy
          </a>
        </div>
      </div>
    </div>
  );
}
