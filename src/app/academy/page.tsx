import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, GraduationCap, PlayCircle } from "lucide-react";
import { ACADEMY_COURSES, ACADEMIC_PARTNERS } from "@/data/silan-data";
import { VisualAcademyPlayer } from "@/components/academy/VisualAcademyPlayer";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "Silan Academy — Visual Coding & Agentic AI Learning",
  description:
    "Learn Core Java with DSA, Spring Boot Microservices, Next.js, Python Data Analytics, and Agentic AI through step-by-step visual execution.",
};

export default function AcademyPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] text-indigo-300">
            <PlayCircle className="h-3.5 w-3.5" />
            SILAN ACADEMY · VISUAL LEARNING PLATFORM
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Master DSA, Full-Stack &amp; Agentic AI through visual execution.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            See every stack frame, pointer, algorithm transition, and AI agent
            step animated clearly across Java, Python, and TypeScript—built to
            turn foundational logic into production confidence.
          </p>
        </div>

        {/* Log2Base2-Inspired Interactive Visual Stepper */}
        <div className="mt-12">
          <VisualAcademyPlayer />
        </div>

        {/* Structured Course Packages */}
        <div id="tracks" className="scroll-mt-28 mt-16">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                Visual Course Originals
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Structured Tracks from Fundamentals to Agentic AI
              </h2>
            </div>
            <Link
              href="/internship"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              Looking for Internships?
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {ACADEMY_COURSES.map((course) => (
              <SpotlightCard key={course.id} className="p-6 sm:p-7">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                        {course.level}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {course.chapters}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white">
                      {course.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {course.focus}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {course.langs.map((l) => (
                        <span
                          key={l}
                          className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#0B0C10] px-2.5 py-1 font-mono text-[11px] text-cyan-300"
                        >
                          <Code2 className="h-3 w-3" />
                          {l}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/contact?scope=${encodeURIComponent(`Academy: ${course.title}`)}`}
                      className="text-xs font-semibold text-white hover:text-amber-300"
                    >
                      Enroll / Request Syllabus →
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Academic Collaborations */}
        <div className="mt-14 rounded-2xl border border-white/[0.08] bg-[#111216] p-8">
          <h2 className="font-display text-2xl font-bold text-white">
            University &amp; Campus Collaborations
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Visual coding bootcamps, faculty workshops, and placement readiness
            across India.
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
