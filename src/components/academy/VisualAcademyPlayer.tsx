"use client";

import { useEffect, useMemo, useState } from "react";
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

  const visibleLessons = useMemo(() => {
    if (categoryFilter === "All") return DSA_LESSONS;
    return DSA_LESSONS.filter((l) => l.category === categoryFilter);
  }, [categoryFilter]);

  const lesson =
    DSA_LESSONS.find((l) => l.slug === selectedSlug) ?? DSA_LESSONS[0];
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
    <div className="lightsaber-frame keep-dark rounded-[26px] border border-white/10 bg-[#0B0C10] p-5 sm:p-8 text-white shadow-2xl">
      {/* Header & Category Filter */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-cyan-300">
              <Terminal className="h-3.5 w-3.5" />
              Interactive 2D Execution Engine
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isPlaying ? "animate-pulse bg-emerald-400" : "bg-slate-400"
                }`}
              />
              {isPlaying ? "Autoplay Live" : "Paused"}
            </span>
            <span className="rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold text-amber-200">
              Pattern: {lesson.pattern}
            </span>
          </div>
          <h2 className="mt-2.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
            {lesson.topic} — {lesson.famousQuestion}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["All", "Data Structure", "Algorithm"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                categoryFilter === cat
                  ? "bg-white text-black shadow-sm"
                  : "border border-white/15 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat === "All" ? `All Topics (${DSA_LESSONS.length})` : `${cat}s`}
            </button>
          ))}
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

      {/* Topic Selector Grid Below Animation */}
      <div className="mt-6 border-t border-white/10 pt-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-white/55">
          <span>Switch Data Structure or Algorithm ({visibleLessons.length})</span>
          <span className="hidden sm:inline text-cyan-300/80">
            Click any topic to update the 2D visualizer above
          </span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {visibleLessons.map((item) => {
            const active = item.slug === lesson.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => selectLesson(item.slug)}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                  active
                    ? "border-amber-400/60 bg-amber-500/15 text-amber-200"
                    : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25 hover:text-white"
                }`}
              >
                <span className="block">{item.topic}</span>
                <span className="mt-0.5 block truncate text-[10px] font-normal text-white/55">
                  {item.famousQuestion}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
