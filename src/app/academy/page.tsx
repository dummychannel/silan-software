"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Lightbulb,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { ACADEMIC_PARTNERS } from "@/data/silan-data";
import { VisualAcademyPlayer } from "@/components/academy/VisualAcademyPlayer";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

interface CourseModule {
  id: string;
  category: "Programming" | "Data Structures" | "Algorithms" | "Agentic AI";
  title: string;
  subtitle: string;
  chapters: string;
  langs: string[];
  topics: string[];
}

const LOG2_STYLE_COURSES: CourseModule[] = [
  {
    id: "core-java-pointers",
    category: "Programming",
    title: "Core Java & Memory Foundations",
    subtitle: "Visualize stack frames, heap objects, references, and OOP under the hood.",
    chapters: "22 Visual Chapters · Live Memory Diagrams",
    langs: ["Java", "Python", "C++"],
    topics: ["Stack vs Heap", "Object References", "Collections Internals", "Concurrency"],
  },
  {
    id: "dsa-visual",
    category: "Data Structures",
    title: "Data Structures Visualized",
    subtitle: "Watch pointers shift across Arrays, Linked Lists, Stacks, Queues, Trees & Graphs.",
    chapters: "28 Visual Modules · 120+ Animations",
    langs: ["Java", "Python", "C++", "TypeScript"],
    topics: ["Arrays & Matrices", "Linked Lists", "BST & AVL Trees", "Graphs & Tries"],
  },
  {
    id: "algos-interview",
    category: "Algorithms",
    title: "Algorithms, Complexity & Interview Patterns",
    subtitle: "Hint-by-hint walkthroughs for Binary Search, Recursion, DP, and Sorting.",
    chapters: "24 Pattern Tracks · Big-O Breakdown",
    langs: ["Java", "Python", "TypeScript"],
    topics: ["Sliding Window", "Recursion Trees", "Dynamic Programming", "Time & Space O(n)"],
  },
  {
    id: "agentic-ai-lab",
    category: "Agentic AI",
    title: "Agentic AI, RAG & Spring Boot Systems",
    subtitle: "Step-by-step architecture animations for LangGraph agents, pgvector & microservices.",
    chapters: "18 System Labs · Production Repos",
    langs: ["Python", "Java", "TypeScript"],
    topics: ["Hybrid RAG", "LangGraph Nodes", "Spring Boot APIs", "Tool Guardrails"],
  },
];

const CATEGORIES: Array<"All" | CourseModule["category"]> = [
  "All",
  "Programming",
  "Data Structures",
  "Algorithms",
  "Agentic AI",
];

const INTERVIEW_HINTS = [
  "Hint 1: Naive two-pointer nested loops take O(n²) — think about how sorted order lets you discard half the range.",
  "Hint 2: Track low and high boundaries; compute mid = low + (high - low) / 2 to avoid integer overflow.",
  "Optimal Solution: Compare arr[mid] with target and cut search space in half each step -> O(log n) time, O(1) space.",
];

export default function AcademyPage() {
  const [filter, setFilter] = useState<"All" | CourseModule["category"]>("All");
  const [hintLevel, setHintLevel] = useState(0);

  const visibleCourses =
    filter === "All"
      ? LOG2_STYLE_COURSES
      : LOG2_STYLE_COURSES.filter((c) => c.category === filter);

  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Log2Base2-Inspired Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] text-cyan-300">
            <PlayCircle className="h-3.5 w-3.5" />
            SILAN ACADEMY · VISUAL LEARNING PLATFORM
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Visualize Code &amp; AI.{" "}
            <span className="bg-gradient-to-r from-amber-300 via-white to-cyan-300 bg-clip-text text-transparent">
              Don&apos;t Just Memorize.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Inspired by visual-first computer science education—watch every
            memory address, pointer move, algorithm swap, and Agentic AI state
            transition animate line by line across Java, Python, C++, and
            TypeScript.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#visualizer"
              className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0C] shadow-[0_0_24px_rgba(245,158,11,0.45)]"
            >
              Try Visual Stepper
              <PlayCircle className="h-4 w-4" />
            </a>
            <Link
              href="/internship"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-blue-400/50"
            >
              Explore Internships
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Interactive Visual Execution Player */}
        <div id="visualizer" className="scroll-mt-28 mt-14">
          <VisualAcademyPlayer />
        </div>

        {/* Why Visual Learning Strip */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Cpu,
              title: "See Under the Hood",
              desc: "Track memory blocks, recursion stack frames, and vector retrieval flows visually.",
            },
            {
              icon: Code2,
              title: "Multi-Language Syntax",
              desc: "Compare identical logic across Java, Python, C++, and TypeScript with one click.",
            },
            {
              icon: Lightbulb,
              title: "Hint-by-Hint Mastery",
              desc: "Progressive visual hints train intuition before revealing optimal O(log n) / O(n) code.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-card rounded-2xl p-6">
                <Icon className="h-5 w-5 text-amber-300" />
                <h2 className="mt-3 font-display text-lg font-bold text-white">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-slate-400">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Filterable Visual Course Tracks */}
        <div id="tracks" className="scroll-mt-28 mt-20">
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                Structured Visual Curriculum
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Curated Tracks from Fundamentals to Agentic AI
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-all",
                    filter === cat
                      ? "border-cyan-400/50 bg-blue-500/20 text-white"
                      : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:text-white"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {visibleCourses.map((course) => (
              <SpotlightCard key={course.id} className="p-0">
                <div
                  aria-hidden="true"
                  className="h-[2px] w-full bg-gradient-to-r from-amber-400/80 via-blue-500/80 to-cyan-400/80"
                />
                <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-indigo-300">
                        {course.category}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {course.chapters}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {course.subtitle}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {course.topics.map((topic) => (
                        <div
                          key={topic}
                          className="flex items-center gap-1.5 text-xs text-slate-300"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {course.langs.map((l) => (
                        <span
                          key={l}
                          className="rounded-md border border-white/[0.08] bg-[#0B0C10] px-2.5 py-1 font-mono text-[11px] text-cyan-300"
                        >
                          {l}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/contact?scope=${encodeURIComponent(`Academy: ${course.title}`)}`}
                      className="text-xs font-semibold text-amber-300 hover:text-amber-200"
                    >
                      Request Access / Syllabus →
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Log2Base2-Style Interactive Hint-by-Hint Problem Practice */}
        <div className="mt-16 rounded-2xl border border-white/[0.08] bg-[#0D1017]/90 p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-300">
                <Sparkles className="h-4 w-4" />
                INTERACTIVE HINT-BY-HINT PRACTICE
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                Build problem-solving intuition step by step.
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Stuck on a problem like{" "}
                <strong className="text-white">Search in Rotated Sorted Array</strong>?
                Reveal progressive visual hints instead of spoiling the full solution immediately.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setHintLevel((prev) =>
                    prev < INTERVIEW_HINTS.length ? prev + 1 : 1
                  )
                }
                className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#090A0C]"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {hintLevel === 0
                  ? "Reveal Hint 1"
                  : hintLevel < INTERVIEW_HINTS.length
                    ? `Reveal Hint ${hintLevel + 1}`
                    : "Cycle Hints"}
              </button>
            </div>
          </div>

          {hintLevel > 0 && (
            <div className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
              {INTERVIEW_HINTS.slice(0, hintLevel).map((h, i) => (
                <div
                  key={h}
                  className="rounded-xl border border-cyan-400/20 bg-[#080A0F] px-4 py-3 text-xs leading-relaxed text-slate-200"
                >
                  <span className="mr-2 font-mono font-bold text-amber-300">
                    0{i + 1}.
                  </span>
                  {h}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Access Tiers & University Collaborations */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl p-7 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
              <Layers className="h-4 w-4" />
              LEARNING MODES
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-white">
              Individual Tracks · Prime Cohorts · Campus
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>Single-track visual access (DSA, Java, Python, or Agentic AI)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>All-access Academy Prime + Live Project Internship track</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>Institutional workshops &amp; university lab licensing</span>
              </li>
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-7 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-white">
              University &amp; Campus Collaborations
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Visual coding bootcamps, faculty workshops, and placement readiness
              across India.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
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
    </div>
  );
}
