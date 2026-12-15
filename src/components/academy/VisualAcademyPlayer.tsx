"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

type LangKey = "Java" | "Python" | "C++" | "TypeScript";

interface VisualNode {
  label: string;
  value: string;
  address?: string;
  state?: "idle" | "active" | "found" | "dim";
}

interface VisualStep {
  label: string;
  activeLine: number;
  nodes: VisualNode[];
  pointerTag?: string;
  traceNote: string;
}

interface VisualLesson {
  id: string;
  title: string;
  badge: string;
  complexity: string;
  hint: string;
  code: Record<LangKey, string[]>;
  steps: VisualStep[];
}

const VISUAL_LESSONS: VisualLesson[] = [
  {
    id: "binary-search",
    title: "Binary Search Visualizer",
    badge: "ALGORITHMS · O(log n)",
    complexity: "Time: O(log n) · Space: O(1)",
    hint: "Compare the middle element mid = (low + high) / 2 with target 23 to discard half the array every step.",
    code: {
      Java: [
        "int mid = low + (high - low) / 2;",
        "if (arr[mid] == target) return mid;",
        "if (arr[mid] < target) low = mid + 1;",
        "else high = mid - 1;",
      ],
      Python: [
        "mid = low + (high - low) // 2",
        "if arr[mid] == target: return mid",
        "if arr[mid] < target: low = mid + 1",
        "else: high = mid - 1",
      ],
      "C++": [
        "int mid = low + (high - low) / 2;",
        "if (arr[mid] == target) return mid;",
        "if (arr[mid] < target) low = mid + 1;",
        "else high = mid - 1;",
      ],
      TypeScript: [
        "const mid = Math.floor((low + high) / 2);",
        "if (arr[mid] === target) return mid;",
        "if (arr[mid] < target) low = mid + 1;",
        "else high = mid - 1;",
      ],
    },
    steps: [
      {
        label: "Step 1: Check mid index [2] = 16",
        activeLine: 0,
        pointerTag: "low=0 · mid=2 · high=4 · target=23",
        nodes: [
          { label: "idx 0", value: "4", address: "0x100", state: "idle" },
          { label: "idx 1", value: "11", address: "0x104", state: "idle" },
          { label: "idx 2 (mid)", value: "16", address: "0x108", state: "active" },
          { label: "idx 3", value: "23", address: "0x10C", state: "idle" },
          { label: "idx 4", value: "42", address: "0x110", state: "idle" },
        ],
        traceNote: "arr[2] is 16 < 23, so indices 0..2 cannot hold target 23.",
      },
      {
        label: "Step 2: Shift low = mid + 1 (discard left half)",
        activeLine: 2,
        pointerTag: "low=3 · mid=3 · high=4 · target=23",
        nodes: [
          { label: "idx 0", value: "4", address: "0x100", state: "dim" },
          { label: "idx 1", value: "11", address: "0x104", state: "dim" },
          { label: "idx 2", value: "16", address: "0x108", state: "dim" },
          { label: "idx 3 (mid)", value: "23", address: "0x10C", state: "active" },
          { label: "idx 4", value: "42", address: "0x110", state: "idle" },
        ],
        traceNote: "Search space shrinks by half; new mid = 3.",
      },
      {
        label: "Step 3: Target 23 matched at index 3!",
        activeLine: 1,
        pointerTag: "return 3 · 2 comparisons total",
        nodes: [
          { label: "idx 0", value: "4", address: "0x100", state: "dim" },
          { label: "idx 1", value: "11", address: "0x104", state: "dim" },
          { label: "idx 2", value: "16", address: "0x108", state: "dim" },
          { label: "idx 3 (FOUND)", value: "23", address: "0x10C", state: "found" },
          { label: "idx 4", value: "42", address: "0x110", state: "dim" },
        ],
        traceNote: "arr[3] == 23 matched! Found in O(log n) without scanning left half.",
      },
    ],
  },
  {
    id: "stack-pointers",
    title: "Stack & Memory Visualizer",
    badge: "CORE DSA · MEMORY FRAMES",
    complexity: "Time: O(n) · Stack Space: O(n)",
    hint: "Each recursive call pushes a fresh stack frame with its own local variable n until n <= 1.",
    code: {
      Java: [
        "int factorial(int n) {",
        "  if (n <= 1) return 1;",
        "  return n * factorial(n - 1);",
        "}",
      ],
      Python: [
        "def factorial(n: int) -> int:",
        "  if n <= 1: return 1",
        "  return n * factorial(n - 1)",
        "# unwinds to 6",
      ],
      "C++": [
        "int factorial(int n) {",
        "  if (n <= 1) return 1;",
        "  return n * factorial(n - 1);",
        "}",
      ],
      TypeScript: [
        "function factorial(n: number): number {",
        "  if (n <= 1) return 1;",
        "  return n * factorial(n - 1);",
        "}",
      ],
    },
    steps: [
      {
        label: "Push Stack Frame factorial(3)",
        activeLine: 0,
        pointerTag: "SP -> 0x7FF0",
        nodes: [
          { label: "Frame 1", value: "n = 3", address: "0x7FF0", state: "active" },
        ],
        traceNote: "Allocates Frame 1 on the call stack and pauses waiting for factorial(2).",
      },
      {
        label: "Push Frame factorial(2) -> factorial(1)",
        activeLine: 2,
        pointerTag: "SP -> 0x7FD0 (Base Case)",
        nodes: [
          { label: "Frame 1", value: "n = 3", address: "0x7FF0", state: "idle" },
          { label: "Frame 2", value: "n = 2", address: "0x7FE0", state: "idle" },
          { label: "Frame 3", value: "n = 1 -> 1", address: "0x7FD0", state: "active" },
        ],
        traceNote: "Base case n <= 1 hits in Frame 3 and returns 1 back up the stack.",
      },
      {
        label: "Unwind Frames -> 3 × 2 × 1 = 6",
        activeLine: 3,
        pointerTag: "SP Popped · Result = 6",
        nodes: [
          { label: "Caller", value: "return 6", address: "0x7FF8", state: "found" },
        ],
        traceNote: "All child stack frames freed cleanly; final result 6 returned.",
      },
    ],
  },
  {
    id: "agentic-graph",
    title: "Agentic AI Pipeline Stepper",
    badge: "AGENTIC AI · LANGGRAPH",
    complexity: "Hybrid RAG · Deterministic Guards",
    hint: "Enforce tenant ACL metadata filtering before generation, then verify tool schemas via policy guard.",
    code: {
      Python: [
        "ctx = pgvector.hybrid_search(query, acl)",
        "plan = agent.plan_tools(ctx)",
        "verified = guardrail.verify(plan)",
        "return executor.run(verified)",
      ],
      Java: [
        "var ctx = vectorStore.hybridSearch(query);",
        "var plan = agentOrchestrator.plan(ctx);",
        "var ok = policyGuard.verify(plan);",
        "return executor.dispatch(plan, ok);",
      ],
      "C++": [
        "auto ctx = vector_search(query, acl);",
        "auto plan = agent_plan(ctx);",
        "bool ok = guard_verify(plan);",
        "return dispatch(plan, ok);",
      ],
      TypeScript: [
        "const ctx = await pgvector.search(query);",
        "const plan = await agent.plan(ctx);",
        "const verified = guard.verify(plan);",
        "return await dispatch(verified);",
      ],
    },
    steps: [
      {
        label: "01. Hybrid Vector Retrieval",
        activeLine: 0,
        pointerTag: "pgvector + BM25 · Top-5",
        nodes: [
          { label: "pgvector", value: "ACL Filtered", address: "0.94 sim", state: "active" },
          { label: "Planner", value: "Waiting", state: "idle" },
          { label: "Guardrail", value: "Waiting", state: "idle" },
        ],
        traceNote: "Retrieves authorized knowledge chunks without leaking restricted records.",
      },
      {
        label: "02. Stateful LangGraph Planning",
        activeLine: 1,
        pointerTag: "2 Verified Tool Calls",
        nodes: [
          { label: "pgvector", value: "Grounded", state: "idle" },
          { label: "Planner", value: "JSON Plan", address: "LangGraph", state: "active" },
          { label: "Guardrail", value: "Pending", state: "idle" },
        ],
        traceNote: "Planner outputs deterministic typed actions for ERP / Hospital APIs.",
      },
      {
        label: "03. Guarded Execution & Citations",
        activeLine: 3,
        pointerTag: "0 Violations · Cited",
        nodes: [
          { label: "pgvector", value: "Grounded", state: "idle" },
          { label: "Planner", value: "Validated", state: "idle" },
          { label: "Guardrail", value: "Executed", address: "98.6% acc", state: "found" },
        ],
        traceNote: "Policy evaluator passes schema & RBAC checks before mutating records.",
      },
    ],
  },
];

export function VisualAcademyPlayer() {
  const [lessonIdx, setLessonIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [lang, setLang] = useState<LangKey>("Java");
  const [playing, setPlaying] = useState(true);
  const [showHint, setShowHint] = useState(false);

  const lesson = VISUAL_LESSONS[lessonIdx];
  const currentStep = lesson.steps[stepIdx] ?? lesson.steps[0];
  const codeLines = lesson.code[lang];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % lesson.steps.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [playing, lesson.steps.length]);

  const handleSelectLesson = (idx: number) => {
    setLessonIdx(idx);
    setStepIdx(0);
    setShowHint(false);
    setPlaying(true);
  };

  return (
    <div className="lightsaber-frame p-[1.5px]">
      <div
        aria-hidden="true"
        className="lightsaber-border-mask pointer-events-none absolute inset-0 rounded-[20px] opacity-85"
      />
      <div className="relative z-10 overflow-hidden rounded-[19px] bg-[#0B0C10]">
        {/* Top Controls matching Log2Base2 Visual Player */}
        <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] bg-[#0E1016] px-5 py-3.5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {VISUAL_LESSONS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectLesson(idx)}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-xs font-medium transition-all",
                  idx === lessonIdx
                    ? "border-cyan-400/50 bg-blue-500/20 text-white"
                    : "border-white/10 bg-black/40 text-slate-400 hover:text-white"
                )}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-black/50 p-1 self-start lg:self-auto">
            {(["Java", "Python", "C++", "TypeScript"] as LangKey[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={cn(
                  "rounded px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                  lang === l
                    ? "btn-contrast bg-white text-[#090A0C]"
                    : "text-slate-400 hover:text-white"
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-12 lg:p-8">
          {/* Left: Line-by-Line Code Walkthrough */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-amber-300">
                {lesson.badge}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                Step {stepIdx + 1} / {lesson.steps.length}
              </span>
            </div>

            <div className="keep-dark overflow-hidden rounded-xl border border-white/[0.08] bg-[#07080B] p-4 font-mono text-xs">
              {codeLines.map((line, i) => (
                <div
                  key={`${lang}-${i}`}
                  className={cn(
                    "rounded px-2.5 py-1.5 transition-colors",
                    currentStep.activeLine === i
                      ? "border-l-2 border-cyan-400 bg-blue-500/20 text-white"
                      : "text-slate-400"
                  )}
                >
                  <span className="mr-3 text-slate-600">{i + 1}</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="btn-contrast inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-[#090A0C]"
              >
                {playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Visualize
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((prev) => (prev + 1) % lesson.steps.length);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/5"
              >
                <SkipForward className="h-3.5 w-3.5 text-cyan-300" />
                Step
              </button>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-300 hover:bg-amber-500/20"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {showHint ? "Hide Hint" : "Visual Hint"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(0);
                }}
                aria-label="Reset animation"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-slate-300 hover:bg-white/5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            {showHint && (
              <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200">
                <strong className="font-mono">HINT: </strong>
                {lesson.hint}
              </div>
            )}
          </div>

          {/* Right: Visual Memory Blocks & Execution Canvas */}
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#08090D] p-5 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-cyan-300">
                  {currentStep.label}
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  {lesson.complexity}
                </span>
              </div>

              {currentStep.pointerTag && (
                <div className="mt-2 font-mono text-[11px] text-amber-300">
                  ↳ {currentStep.pointerTag}
                </div>
              )}

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {currentStep.nodes.map((node) => (
                  <motion.div
                    key={node.label}
                    layout
                    initial={{ opacity: 0.75, scale: 0.96 }}
                    animate={{
                      opacity: node.state === "dim" ? 0.35 : 1,
                      scale: node.state === "active" || node.state === "found" ? 1.03 : 1,
                    }}
                    transition={{ duration: 0.22 }}
                    className={cn(
                      "rounded-xl border p-3.5 transition-all",
                      node.state === "found"
                        ? "border-emerald-400/70 bg-emerald-500/15 shadow-[0_0_24px_-6px_rgba(16,185,129,0.6)]"
                        : node.state === "active"
                          ? "border-cyan-400/65 bg-blue-500/18 shadow-[0_0_24px_-6px_rgba(34,211,238,0.55)]"
                          : "border-white/[0.08] bg-[#11131B]"
                    )}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {node.label}
                    </div>
                    <div className="mt-1.5 font-mono text-base font-bold text-white">
                      {node.value}
                    </div>
                    {node.address && (
                      <div className="mt-1 font-mono text-[9.5px] text-slate-500">
                        {node.address}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 text-xs leading-relaxed text-slate-300">
              <strong className="font-mono text-amber-300">MEMORY TRACE: </strong>
              {currentStep.traceNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
