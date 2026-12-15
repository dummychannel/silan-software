"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

type LangKey = "Java" | "Python" | "TypeScript";

interface VisualLesson {
  id: string;
  title: string;
  badge: string;
  steps: {
    label: string;
    activeLine: number;
    nodes: { label: string; value: string; active?: boolean }[];
    memoryNote: string;
  }[];
  code: Record<LangKey, string[]>;
}

const VISUAL_LESSONS: VisualLesson[] = [
  {
    id: "stack-dsa",
    title: "Call Stack & Recursion Visualizer",
    badge: "CORE DSA · MEMORY",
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
        "# returns 6",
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
        label: "Push frame factorial(3)",
        activeLine: 0,
        nodes: [{ label: "Frame 1", value: "n = 3 (waiting)", active: true }],
        memoryNote: "Stack pointer allocates frame for n = 3 on the call stack.",
      },
      {
        label: "Recurse -> factorial(2)",
        activeLine: 2,
        nodes: [
          { label: "Frame 1", value: "n = 3 (waiting)" },
          { label: "Frame 2", value: "n = 2 (waiting)", active: true },
        ],
        memoryNote: "Pushes Frame 2 while Frame 1 preserves its local n = 3 register.",
      },
      {
        label: "Base case factorial(1) -> 1",
        activeLine: 1,
        nodes: [
          { label: "Frame 1", value: "n = 3" },
          { label: "Frame 2", value: "n = 2" },
          { label: "Frame 3", value: "n = 1 -> 1", active: true },
        ],
        memoryNote: "Base case reached; returns 1 and begins unwinding stack frames.",
      },
      {
        label: "Unwind -> 3 * 2 * 1 = 6",
        activeLine: 3,
        nodes: [{ label: "Result", value: "return 6", active: true }],
        memoryNote: "All child frames popped cleanly; final value 6 returned to caller.",
      },
    ],
  },
  {
    id: "agentic-graph",
    title: "Agentic AI Graph Stepper",
    badge: "AGENTIC AI · LANGGRAPH",
    code: {
      Python: [
        "graph.add_node('retrieve', pgvector_search)",
        "graph.add_node('reason', agent_planner)",
        "graph.add_node('guard', policy_validator)",
        "graph.add_edge('reason', 'guard')",
      ],
      Java: [
        "var ctx = vectorStore.hybridSearch(query);",
        "var plan = agentOrchestrator.plan(ctx);",
        "var ok = policyGuard.verify(plan);",
        "return executor.dispatch(plan, ok);",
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
        nodes: [
          { label: "pgvector", value: "Top-5 ACL chunks", active: true },
          { label: "Planner", value: "Idle" },
          { label: "Guardrail", value: "Idle" },
        ],
        memoryNote: "Retrieves tenant-authorized context snippets using dense + BM25 scoring.",
      },
      {
        label: "02. Multi-Step Agent Plan",
        activeLine: 1,
        nodes: [
          { label: "pgvector", value: "Grounded" },
          { label: "Planner", value: "2 Tool Calls", active: true },
          { label: "Guardrail", value: "Pending" },
        ],
        memoryNote: "LangGraph node synthesizes structured tool parameters from verified context.",
      },
      {
        label: "03. Deterministic Policy Check",
        activeLine: 2,
        nodes: [
          { label: "pgvector", value: "Grounded" },
          { label: "Planner", value: "Validated" },
          { label: "Guardrail", value: "0 Violations", active: true },
        ],
        memoryNote: "Schema and permission validator approves safe execution with citations.",
      },
    ],
  },
];

export function VisualAcademyPlayer() {
  const [lessonIdx, setLessonIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [lang, setLang] = useState<LangKey>("Java");
  const [playing, setPlaying] = useState(false);

  const lesson = VISUAL_LESSONS[lessonIdx];
  const currentStep = lesson.steps[stepIdx] ?? lesson.steps[0];
  const codeLines = lesson.code[lang];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % lesson.steps.length);
    }, 1700);
    return () => clearInterval(timer);
  }, [playing, lesson.steps.length]);

  const handleSelectLesson = (idx: number) => {
    setLessonIdx(idx);
    setStepIdx(0);
    setPlaying(false);
  };

  return (
    <div className="lightsaber-frame p-[1.5px]">
      <div
        aria-hidden="true"
        className="lightsaber-border-mask pointer-events-none absolute inset-0 rounded-[20px] opacity-85"
      />
      <div className="relative z-10 overflow-hidden rounded-[19px] bg-[#0B0C10]">
        {/* Top Controls matching Log2Base2 Visual Player */}
        <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] bg-[#0E1016] px-5 py-3.5 sm:flex-row sm:items-center">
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

          <div className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-black/50 p-1">
            {(["Java", "Python", "TypeScript"] as LangKey[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={cn(
                  "rounded px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                  lang === l
                    ? "bg-white text-[#090A0C]"
                    : "text-slate-400 hover:text-white"
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-12 lg:p-8">
          {/* Left: Highlighted Code Walkthrough */}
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
                    Auto-Animate
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  setStepIdx((prev) => (prev + 1) % lesson.steps.length)
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/5"
              >
                <SkipForward className="h-3.5 w-3.5 text-cyan-300" />
                Next Step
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
          </div>

          {/* Right: Visual Memory / Execution Canvas */}
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#08090D] p-5 lg:col-span-7">
            <div>
              <div className="font-mono text-xs text-cyan-300">
                VISUAL EXECUTION CANVAS · {currentStep.label}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {currentStep.nodes.map((node) => (
                  <motion.div
                    key={node.label}
                    layout
                    initial={{ opacity: 0.7, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.22 }}
                    className={cn(
                      "rounded-xl border p-4 transition-all",
                      node.active
                        ? "border-cyan-400/60 bg-blue-500/15 shadow-[0_0_24px_-6px_rgba(34,211,238,0.55)]"
                        : "border-white/[0.08] bg-[#11131B]"
                    )}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {node.label}
                    </div>
                    <div className="mt-1.5 font-mono text-sm font-bold text-white">
                      {node.value}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 text-xs leading-relaxed text-slate-300">
              <strong className="font-mono text-amber-300">TRACE: </strong>
              {currentStep.memoryNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
