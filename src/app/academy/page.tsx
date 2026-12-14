import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap, Terminal } from "lucide-react";
import { ACADEMIC_PARTNERS, TALENT_TRACKS } from "@/data/silan-data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "Academy, Courses & Internships",
  description:
    "Silan Academy partners with universities and aspiring engineers on applied Java Full Stack, Agentic AI, Python, Data Science, and project-based internships.",
};

export default function AcademyPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] text-indigo-300">
            <GraduationCap className="h-3.5 w-3.5" />
            SILAN ACADEMY &amp; COURSES
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Bridging academic foundations and real production engineering.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Alongside building software for enterprise clients, Silan Software
            runs applied engineering courses, project-based internships, and
            institutional workshops across India.
          </p>
        </div>

        {/* Courses & Tracks */}
        <div id="tracks" className="scroll-mt-28 mt-14 grid gap-6 md:grid-cols-2">
          {TALENT_TRACKS.map((track) => (
            <SpotlightCard
              key={track.title}
              spotlightColor="rgba(99, 102, 241, 0.16)"
              className="p-7"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                {track.level}
              </span>
              <h2 className="mt-3 font-display text-xl font-bold text-white">
                {track.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {track.focus}
              </p>
              <div className="mt-5 flex items-center gap-2 font-mono text-xs text-slate-300">
                <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                Project-Based Lab + Code Reviews
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Dedicated Internship Section */}
        <div
          id="internships"
          className="scroll-mt-28 mt-16 rounded-2xl border border-blue-400/20 bg-[#10131C] p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
                <Briefcase className="h-4 w-4" />
                Applied Software &amp; AI Internships
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                Ship real repositories alongside Silan mentors.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Structured 6-week to 6-month project internships covering Spring
                Boot APIs, Next.js TypeScript interfaces, and Agentic AI
                pipelines—with Git code reviews, architecture walkthroughs, and
                placement readiness.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#090A0C] hover:bg-slate-200"
            >
              Apply for Internship
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Academic Partners */}
        <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#111216] p-8">
          <h2 className="font-display text-2xl font-bold text-white">
            Institutional &amp; University Collaborations
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            We collaborate with engineering institutions on curriculum support,
            technical bootcamps, and applied industry readiness.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {ACADEMIC_PARTNERS.map((partner) => (
              <span
                key={partner}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0B0C10] px-3.5 py-2 text-xs font-medium text-slate-200"
              >
                <GraduationCap className="h-3.5 w-3.5 text-indigo-400" />
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
