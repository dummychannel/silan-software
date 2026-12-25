"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Code2,
  GraduationCap,
  Layers,
  Lightbulb,
  PlayCircle,
  Sparkles,
  XCircle,
} from "lucide-react";
import { ACADEMIC_PARTNERS } from "@/data/silan-data";
import { VisualAcademyPlayer } from "@/components/academy/VisualAcademyPlayer";
import { DsaTopicLibraryGrid } from "@/components/academy/DsaTopicLibraryGrid";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

interface ChapterItem {
  title: string;
  details: string;
}

interface CourseModule {
  id: string;
  category: "Programming" | "Data Structures" | "Algorithms" | "Agentic AI";
  title: string;
  subtitle: string;
  chaptersLabel: string;
  duration: string;
  problemsCount: string;
  langs: string[];
  topics: string[];
  syllabus: ChapterItem[];
}

const LOG2_STYLE_COURSES: CourseModule[] = [
  {
    id: "core-java-pointers",
    category: "Programming",
    title: "Core Java & Memory Foundations",
    subtitle:
      "Visualize stack frames, heap objects, pointer references, and OOP under the hood.",
    chaptersLabel: "22 Visual Chapters",
    duration: "38 hrs Animated",
    problemsCount: "90+ Exercises",
    langs: ["Java", "Python", "C++"],
    topics: ["Stack vs Heap", "Object References", "Collections Internals", "Concurrency"],
    syllabus: [
      { title: "Ch 01 · RAM, Stack Frames & Primitive Memory", details: "8 2D Animations · 15 Checks" },
      { title: "Ch 02 · Pointers, Heap Objects & Garbage Collection", details: "10 2D Animations · 22 Checks" },
      { title: "Ch 03 · OOP Polymorphism & Virtual Method Dispatch", details: "7 2D Animations · 25 Checks" },
      { title: "Ch 04 · ArrayList, HashMap Buckets & Threading", details: "12 2D Animations · 28 Checks" },
    ],
  },
  {
    id: "dsa-visual",
    category: "Data Structures",
    title: "Data Structures Visualized",
    subtitle:
      "Watch pointers shift across Arrays, Linked Lists, Stacks, Queues, Trees & Graphs.",
    chaptersLabel: "28 Visual Modules",
    duration: "52 hrs Animated",
    problemsCount: "140+ Visual Labs",
    langs: ["Java", "Python", "C++", "TypeScript"],
    topics: ["Arrays & Matrices", "Linked Lists", "BST & AVL Trees", "Graphs & Tries"],
    syllabus: [
      { title: "Ch 01 · Contiguous Arrays & Two-Pointer Shifting", details: "9 2D Animations · 30 Problems" },
      { title: "Ch 02 · Singly, Doubly & Circular Linked List Rewiring", details: "14 2D Animations · 35 Problems" },
      { title: "Ch 03 · Stacks, Queues, Deques & Priority Heaps", details: "11 2D Animations · 30 Problems" },
      { title: "Ch 04 · Binary Trees, AVL Rotations, Graphs & Tries", details: "16 2D Animations · 45 Problems" },
    ],
  },
  {
    id: "algos-interview",
    category: "Algorithms",
    title: "Algorithms, Complexity & Interview Patterns",
    subtitle:
      "Hint-by-hint walkthroughs for Binary Search, Recursion, Dynamic Programming & Sorting.",
    chaptersLabel: "24 Pattern Tracks",
    duration: "46 hrs Animated",
    problemsCount: "150+ Interview Qs",
    langs: ["Java", "Python", "TypeScript"],
    topics: ["Sliding Window", "Recursion Trees", "Dynamic Programming", "Time & Space O(n)"],
    syllabus: [
      { title: "Ch 01 · Asymptotic Big-O, Recursion Call Trees & Backtracking", details: "12 2D Animations · 32 Problems" },
      { title: "Ch 02 · Binary Search Variants, Merge & Quick Sort", details: "10 2D Animations · 35 Problems" },
      { title: "Ch 03 · Greedy, Sliding Window & Monotonic Stack", details: "11 2D Animations · 40 Problems" },
      { title: "Ch 04 · 1D/2D Dynamic Programming Tabulation Grids", details: "15 2D Animations · 43 Problems" },
    ],
  },
  {
    id: "agentic-ai-lab",
    category: "Agentic AI",
    title: "Agentic AI, RAG & Spring Boot Systems",
    subtitle:
      "Step-by-step 2D architecture animations for LangGraph agents, pgvector & microservices.",
    chaptersLabel: "18 System Labs",
    duration: "40 hrs Applied",
    problemsCount: "6 Production Builds",
    langs: ["Python", "Java", "TypeScript"],
    topics: ["Hybrid RAG", "LangGraph Nodes", "Spring Boot APIs", "Tool Guardrails"],
    syllabus: [
      { title: "Ch 01 · Embeddings, Chunking & pgvector Hybrid Retrieval", details: "8 2D Flows · Lab 1" },
      { title: "Ch 02 · LangGraph State Machines, Cycles & Memory", details: "10 2D Flows · Lab 2" },
      { title: "Ch 03 · Spring Boot 3 Microservices & Next.js AI Consoles", details: "9 2D Flows · Lab 3" },
      { title: "Ch 04 · Deterministic Guardrails, Evals & Production Deploy", details: "7 2D Flows · Capstone" },
    ],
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
  "Hint 1: Naive nested loops take O(n²) — observe that rotated sorted arrays still keep at least one half cleanly sorted.",
  "Hint 2: Check whether arr[low] <= arr[mid] to identify the sorted half, then see if target lies inside that range.",
  "Optimal Solution: Discard the unselected half every step -> O(log n) time and O(1) space.",
];

export default function AcademyPage() {
  const [filter, setFilter] = useState<"All" | CourseModule["category"]>("All");
  const [expandedCourse, setExpandedCourse] = useState<string | null>(
    LOG2_STYLE_COURSES[1].id
  );
  const [hintLevel, setHintLevel] = useState(0);
  const [nSize, setNSize] = useState(100);

  const visibleCourses =
    filter === "All"
      ? LOG2_STYLE_COURSES
      : LOG2_STYLE_COURSES.filter((c) => c.category === filter);

  const logOps = Math.max(1, Math.round(Math.log2(nSize)));
  const linearOps = nSize;
  const quadOps = nSize * nSize;

  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] text-cyan-300">
            <PlayCircle className="h-3.5 w-3.5" />
            SILAN ACADEMY · 2D VISUAL LEARNING PLATFORM
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Visualize Code &amp; AI in 2D.{" "}
            <span className="bg-gradient-to-r from-amber-300 via-white to-cyan-300 bg-clip-text text-transparent">
              Don&apos;t Just Memorize.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Watch memory addresses, linked-list pointer rewiring, binary search
            cursors, and Agentic AI state graphs animate in 2D line by line
            across Java, Python, C++, and TypeScript.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="https://silansoftware.tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0C] shadow-[0_0_24px_rgba(245,158,11,0.45)]"
            >
              Launch Full Academy (silansoftware.tech)
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#visualizer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-cyan-400/50"
            >
              Try 2D Preview Below
              <PlayCircle className="h-4 w-4" />
            </a>
            <Link
              href="/internship"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-blue-400/50"
            >
              Explore Internships
            </Link>
          </div>
        </div>

        {/* Interactive 2D Visual Execution Stage */}
        <div id="visualizer" className="scroll-mt-28 mt-14">
          <VisualAcademyPlayer />
        </div>

        {/* 10-Topic 2D DSA & Algorithms SEO Library Grid */}
        <DsaTopicLibraryGrid />

        {/* Traditional vs 2D Visual Comparison */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0D0F14]/80 p-6 sm:p-7">
            <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Traditional Static Tutorials
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              {[
                "Long black-box slides without showing RAM or pointer changes",
                "Rote memorization of sorting & linked-list code patterns",
                "Jump straight to final solution without guided intuition",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-cyan-400/30 bg-[#0F1420]/90 p-6 sm:p-7">
            <div className="font-mono text-xs uppercase tracking-wider text-cyan-300">
              Silan 2D Visual Learning
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              {[
                "2D animated pointer arrows, heap blocks & stack frames per line",
                "Side-by-side Java, Python, C++ & TypeScript syntax mapping",
                "Hint-by-hint interview training + live Agentic AI system labs",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive 2D Big-O Complexity Visualizer */}
        <div className="mt-16 rounded-2xl border border-white/[0.08] bg-[#0B0D13]/90 p-6 sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-wider text-amber-300">
                2D Complexity Intuition
              </span>
              <h2 className="font-display text-2xl font-bold text-white">
                Time Complexity at N = {nSize} items
              </h2>
              <p className="text-sm text-slate-400">
                Drag the input size slider to compare how{" "}
                <strong className="text-cyan-300">O(log n)</strong> scales
                against <strong className="text-blue-300">O(n)</strong> and{" "}
                <strong className="text-amber-300">O(n²)</strong>.
              </p>

              <div>
                <input
                  type="range"
                  min={10}
                  max={1000}
                  step={10}
                  value={nSize}
                  onChange={(e) => setNSize(Number(e.target.value))}
                  aria-label="Input size N"
                  className="w-full accent-cyan-400"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                  <span>N = 10</span>
                  <span>N = 500</span>
                  <span>N = 1000</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-2 font-mono text-xs">
                <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-3">
                  <div className="text-[10px] text-cyan-300">O(log n)</div>
                  <div className="mt-1 text-base font-bold text-white">{logOps} ops</div>
                </div>
                <div className="rounded-xl border border-blue-400/25 bg-blue-500/10 p-3">
                  <div className="text-[10px] text-blue-300">O(n)</div>
                  <div className="mt-1 text-base font-bold text-white">{linearOps} ops</div>
                </div>
                <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-3">
                  <div className="text-[10px] text-amber-300">O(n²)</div>
                  <div className="mt-1 text-base font-bold text-white">
                    {quadOps >= 1000 ? `${(quadOps / 1000).toFixed(0)}k` : quadOps}
                  </div>
                </div>
              </div>
            </div>

            {/* 2D SVG Complexity Graph */}
            <div className="keep-dark rounded-xl border border-white/[0.08] bg-[#06070A] p-4 lg:col-span-7">
              <svg viewBox="0 0 480 200" className="h-[200px] w-full" aria-hidden="true">
                {/* Axes */}
                <line x1="40" y1="175" x2="455" y2="175" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                <line x1="40" y1="20" x2="40" y2="175" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                {/* O(n^2) curve (Amber) */}
                <path
                  d="M 40 175 Q 150 170 230 22"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
                <text x="236" y="30" fill="#FCD34D" fontSize="11" fontFamily="monospace">O(n²)</text>
                {/* O(n) line (Blue) */}
                <line x1="40" y1="175" x2="440" y2="55" stroke="#3B82F6" strokeWidth="2.5" />
                <text x="415" y="47" fill="#93C5FD" fontSize="11" fontFamily="monospace">O(n)</text>
                {/* O(log n) curve (Cyan) */}
                <path
                  d="M 40 175 Q 110 154 440 148"
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth="2.5"
                />
                <text x="385" y="140" fill="#67E8F9" fontSize="11" fontFamily="monospace">O(log n)</text>
                {/* Dynamic vertical marker for N */}
                <motion.line
                  x1={40 + (nSize / 1000) * 400}
                  x2={40 + (nSize / 1000) * 400}
                  y1="20"
                  y2="175"
                  stroke="rgba(255,255,255,0.3)"
                  strokeDasharray="4 4"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Filterable Visual Course Tracks with Expandable Chapter Syllabus */}
        <div id="tracks" className="scroll-mt-28 mt-20">
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                Detailed Visual Curriculum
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
            {visibleCourses.map((course) => {
              const isOpen = expandedCourse === course.id;
              return (
                <SpotlightCard key={course.id} className="p-0">
                  <div
                    aria-hidden="true"
                    className="h-[2px] w-full bg-gradient-to-r from-amber-400/80 via-blue-500/80 to-cyan-400/80"
                  />
                  <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-indigo-300">
                          {course.category}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {course.chaptersLabel} · {course.duration} · {course.problemsCount}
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

                      {/* Expandable Chapter-by-Chapter Syllabus */}
                      <div className="mt-5">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedCourse(isOpen ? null : course.id)
                          }
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:text-cyan-200"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>
                            {isOpen ? "Hide chapter syllabus" : "Inspect chapter syllabus"}
                          </span>
                          <ChevronDown
                            className={cn(
                              "h-3.5 w-3.5 transition-transform",
                              isOpen && "rotate-180"
                            )}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 space-y-2 rounded-xl border border-white/[0.07] bg-[#080A0F] p-3.5">
                                {course.syllabus.map((ch) => (
                                  <div
                                    key={ch.title}
                                    className="flex flex-col justify-between gap-1 border-b border-white/[0.05] pb-2 last:border-0 last:pb-0 sm:flex-row sm:items-center"
                                  >
                                    <span className="text-xs font-medium text-slate-200">
                                      {ch.title}
                                    </span>
                                    <span className="font-mono text-[10px] text-amber-300">
                                      {ch.details}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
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
                        className="text-xs font-semibold text-amber-300 hover:text-amber-200"
                      >
                        Request Access / Syllabus →
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>

        {/* Interactive Hint-by-Hint Problem Practice */}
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
                Try{" "}
                <strong className="text-white">
                  Search in Rotated Sorted Array
                </strong>
                : reveal progressive visual hints instead of jumping straight to
                memorized code.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setHintLevel((prev) =>
                  prev < INTERVIEW_HINTS.length ? prev + 1 : 1
                )
              }
              className="btn-contrast inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#090A0C]"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {hintLevel === 0
                ? "Reveal Hint 1"
                : hintLevel < INTERVIEW_HINTS.length
                  ? `Reveal Hint ${hintLevel + 1}`
                  : "Cycle Hints"}
            </button>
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
                <span>Single-track 2D visual access (DSA, Java, Python, or Agentic AI)</span>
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
