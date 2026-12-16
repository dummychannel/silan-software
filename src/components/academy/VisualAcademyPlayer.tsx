"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  Lightbulb,
  ArrowRight,
  Clock,
  Cpu,
  Terminal,
  ShieldAlert,
  HelpCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Check,
} from "lucide-react";
import { DSA_LESSONS, type LangKey } from "@/data/dsa-lessons";
import { Dsa2DStage } from "@/components/academy/Dsa2DStage";

interface VisualAcademyPlayerProps {
  initialSlug?: string;
  showDetailLink?: boolean;
}

const LANGUAGES: LangKey[] = ["Java", "Python", "C++", "TypeScript"];

export function VisualAcademyPlayer({
  initialSlug,
  showDetailLink = true,
}: VisualAcademyPlayerProps) {
  const defaultLesson =
    DSA_LESSONS.find((l) => l.slug === initialSlug) ?? DSA_LESSONS[0];

  const [categoryFilter, setCategoryFilter] = useState<
    "All" | "Data Structure" | "Algorithm"
  >("All");
  const [selectedSlug, setSelectedSlug] = useState<string>(defaultLesson.slug);
  const [lang, setLang] = useState<LangKey>("Java");
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showInterviewPrep, setShowInterviewPrep] = useState<boolean>(false);
  const [revealFollowUp, setRevealFollowUp] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");

  const pickerRef = useRef<HTMLDivElement>(null);

  // Sync ?topic=<slug> query param when mounted on /academy
  useEffect(() => {
    if (initialSlug) return;
    const params = new URLSearchParams(window.location.search);
    const topicSlug = params.get("topic");
    if (topicSlug && DSA_LESSONS.some((l) => l.slug === topicSlug)) {
      setSelectedSlug(topicSlug);
    }
  }, [initialSlug]);

  // Close topic picker on click outside or Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DSA_LESSONS.filter((l) => {
      const catMatch =
        categoryFilter === "All" || l.category === categoryFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        l.topic.toLowerCase().includes(q) ||
        l.famousQuestion.toLowerCase().includes(q) ||
        l.pattern.toLowerCase().includes(q) ||
        l.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, query]);

  const lessonIndex = Math.max(
    0,
    DSA_LESSONS.findIndex((l) => l.slug === selectedSlug)
  );
  const lesson = DSA_LESSONS[lessonIndex] ?? DSA_LESSONS[0];
  const nextLesson =
    DSA_LESSONS[(lessonIndex + 1) % DSA_LESSONS.length] ?? DSA_LESSONS[0];
  const currentStep = lesson.steps[stepIndex] ?? lesson.steps[0];
  const codeLines = lesson.code[lang];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % lesson.steps.length);
    }, 1900);
    return () => window.clearInterval(timer);
  }, [isPlaying, lesson.steps.length]);

  const selectLesson = (slug: string) => {
    setSelectedSlug(slug);
    setStepIndex(0);
    setIsPlaying(true);
    setShowHint(false);
    setRevealFollowUp(false);
    setMenuOpen(false);
    setQuery("");
  };

  const cycleLesson = (delta: -1 | 1) => {
    const nextIdx =
      (lessonIndex + delta + DSA_LESSONS.length) % DSA_LESSONS.length;
    selectLesson(DSA_LESSONS[nextIdx].slug);
  };

  const handlePlayToggle = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleStep = () => {
    setIsPlaying(false);
    setStepIndex((prev) => (prev + 1) % lesson.steps.length);
  };

  const handleReset = () => {
    setStepIndex(0);
    setIsPlaying(true);
  };

  return (
    <div className="lightsaber-frame keep-dark rounded-[26px] border border-white/10 bg-[#0B0C10] p-4 sm:p-7 text-white shadow-2xl">
      {/* Compact Header with Embedded Searchable Topic Picker */}
      <div className="flex flex-col gap-3.5 border-b border-white/10 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-cyan-300">
              <Terminal className="h-3 w-3" />
              2D Execution Engine
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isPlaying ? "animate-pulse bg-emerald-400" : "bg-slate-400"
                }`}
              />
              {isPlaying ? "Autoplay" : "Paused"}
            </span>
            <span className="rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200">
              {lesson.pattern}
            </span>
          </div>

          <h2 className="mt-2 text-lg font-bold tracking-tight text-white sm:text-2xl">
            {lesson.topic} — {lesson.famousQuestion}
          </h2>
        </div>

        {/* Sleek Header Topic Selector + Prev/Next */}
        <div
          ref={pickerRef}
          className="relative flex flex-wrap items-center gap-2 lg:shrink-0"
        >
          <button
            type="button"
            onClick={() => cycleLesson(-1)}
            aria-label="Previous DSA Topic"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            className="inline-flex h-9 items-center justify-between gap-2.5 rounded-xl border border-amber-400/40 bg-amber-500/10 px-3.5 text-xs font-semibold text-amber-100 transition hover:border-amber-400/70 hover:bg-amber-500/15"
          >
            <span className="flex items-center gap-2 truncate max-w-[200px] sm:max-w-[240px]">
              <Search className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span className="truncate">
                Topics ({lessonIndex + 1}/{DSA_LESSONS.length}): {lesson.topic}
              </span>
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 text-amber-300 transition-transform ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => cycleLesson(1)}
            aria-label="Next DSA Problem"
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-blue-400/35 bg-blue-500/15 px-3 text-xs font-semibold text-blue-100 transition hover:border-blue-400/60 hover:bg-blue-500/25 hover:text-white"
          >
            <span>Next Problem</span>
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Floating Searchable Topic Dropdown */}
          {menuOpen && (
            <div className="absolute left-0 right-0 top-11 z-40 w-full min-w-[280px] rounded-2xl border border-white/15 bg-[#0D1017] p-3.5 shadow-2xl sm:left-auto sm:right-0 sm:w-[420px]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search topic, pattern, or problem..."
                  className="w-full rounded-xl border border-white/10 bg-[#07090E] py-2 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
                  autoFocus
                />
              </div>

              <div className="mt-2.5 flex gap-1.5">
                {(["All", "Data Structure", "Algorithm"] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                        categoryFilter === cat
                          ? "bg-white text-black"
                          : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {cat === "All"
                        ? `All (${DSA_LESSONS.length})`
                        : `${cat}s`}
                    </button>
                  )
                )}
              </div>

              <div
                data-lenis-prevent
                className="mt-2.5 max-h-[380px] sm:max-h-[450px] space-y-1.5 overflow-y-auto overscroll-contain pr-1"
              >
                {filteredLessons.length === 0 ? (
                  <p className="py-4 text-center text-xs text-slate-400">
                    No matching topic found.
                  </p>
                ) : (
                  filteredLessons.map((item) => {
                    const active = item.slug === lesson.slug;
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => selectLesson(item.slug)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition ${
                          active
                            ? "bg-amber-500/15 text-amber-200 ring-1 ring-amber-400/40"
                            : "text-white/80 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold">{item.topic}</div>
                          <div className="truncate text-[10px] text-white/55">
                            {item.famousQuestion}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                            {item.timeComplexity}
                          </span>
                          {active && (
                            <Check className="h-3.5 w-3.5 text-amber-300" />
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Split Workspace: 2D Visual Canvas (Left) + Multi-Language Code (Right) */}
      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        {/* 2D Canvas Side */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs">
            <span className="font-semibold text-amber-300">
              {currentStep.label}
            </span>
            <div className="flex items-center gap-3 text-white/70">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-cyan-400" />
                {lesson.timeComplexity}
              </span>
              <span className="inline-flex items-center gap-1">
                <Cpu className="h-3.5 w-3.5 text-blue-400" />
                {lesson.spaceComplexity}
              </span>
            </div>
          </div>

          <Dsa2DStage scene={lesson.scene} stepIndex={stepIndex} />

          {/* Trace Narration Box */}
          <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-sm text-white/90">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-400">
              Runtime Trace ({stepIndex + 1}/{lesson.steps.length}):
            </span>{" "}
            {currentStep.traceNote}
          </div>

          {/* Playback & Interview Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePlayToggle}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-black transition hover:bg-amber-200"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Autoplay 2D
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleStep}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                <StepForward className="h-3.5 w-3.5" /> Step
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Restart Loop
              </button>

              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20"
              >
                <Lightbulb className="h-3.5 w-3.5" /> Visual Hint
              </button>

              <button
                type="button"
                onClick={() => setShowInterviewPrep((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
              >
                <ShieldAlert className="h-3.5 w-3.5" /> Edge Cases &amp; Follow-Up
              </button>

              <button
                type="button"
                onClick={() => cycleLesson(1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-3.5 py-2 text-xs font-semibold text-blue-100 transition hover:bg-blue-500/25 hover:text-white"
              >
                Next: {nextLesson.topic}
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {showDetailLink && (
              <Link
                href={`/academy/${lesson.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
              >
                Full 2D Guide &amp; Problem Notes
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {showHint && (
            <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-100">
              <strong className="font-semibold text-amber-300">
                Interview Intuition:
              </strong>{" "}
              {lesson.hint}
            </div>
          )}

          {showInterviewPrep && (
            <div className="space-y-3 rounded-xl border border-cyan-400/25 bg-cyan-500/[0.07] p-4 text-xs">
              <div>
                <div className="font-bold uppercase tracking-wider text-cyan-300">
                  Edge Cases Interviewers Test
                </div>
                <ul className="mt-2 space-y-1.5 text-slate-200">
                  {lesson.edgeCases.map((edge) => (
                    <li key={edge} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{edge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                    <HelpCircle className="h-3.5 w-3.5" />
                    Follow-Up: {lesson.followUp.question}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRevealFollowUp((prev) => !prev)}
                    className="rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200 hover:bg-amber-500/25"
                  >
                    {revealFollowUp ? "Hide Answer" : "Reveal Optimal Answer"}
                  </button>
                </div>
                {revealFollowUp && (
                  <p className="mt-2 leading-relaxed text-slate-200">
                    {lesson.followUp.answer}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Code & Line-by-Line Execution Side */}
        <div className="flex flex-col rounded-2xl border border-white/10 bg-[#07080C] p-4 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Implementation
            </span>
            <div className="flex flex-wrap gap-1.5">
              {LANGUAGES.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLang(key)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                    lang === key
                      ? "bg-blue-500 text-white"
                      : "bg-white/5 text-white/65 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 flex-1 space-y-1 font-mono text-xs leading-6">
            {codeLines.map((line, index) => {
              const lineNum = index + 1;
              const isActive = index === currentStep.activeLine;
              return (
                <div
                  key={`${lang}-${lineNum}`}
                  className={`flex items-start gap-3 rounded-md px-2.5 py-0.5 transition ${
                    isActive
                      ? "bg-amber-500/15 text-amber-200 ring-1 ring-amber-400/35"
                      : "text-slate-300"
                  }`}
                >
                  <span className="w-4 shrink-0 select-none text-right text-[11px] text-slate-500">
                    {lineNum}
                  </span>
                  <span className="whitespace-pre-wrap break-words">{line}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-white/75">
            <span className="font-semibold text-white">Classic Problem:</span>{" "}
            {lesson.problemStatement}
          </div>
        </div>
      </div>
    </div>
  );
}
