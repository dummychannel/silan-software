"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

type LangKey = "Java" | "Python" | "C++" | "TypeScript";
type SceneId = "binary-search" | "linked-list" | "agentic-graph";

interface LessonMeta {
  id: SceneId;
  title: string;
  badge: string;
  complexity: string;
  hint: string;
  stepCount: number;
  code: Record<LangKey, string[]>;
  steps: {
    label: string;
    activeLine: number;
    traceNote: string;
  }[];
}

const LESSONS: LessonMeta[] = [
  {
    id: "binary-search",
    title: "2D Array & Binary Search",
    badge: "ALGORITHMS · O(log n)",
    complexity: "Time: O(log n) · Space: O(1)",
    hint: "Watch the 2D low, mid, and high pointer arrows slide across memory addresses as the left half is discarded.",
    stepCount: 3,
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
        label: "Compare arr[mid=2] (16) < target (23)",
        activeLine: 0,
        traceNote: "low=0, mid=2, high=4. Since 16 < 23, indices 0..2 cannot contain 23.",
      },
      {
        label: "Slide low pointer to mid + 1 (index 3)",
        activeLine: 2,
        traceNote: "Left subarray [4, 11, 16] eliminated in O(1); mid recalculates to index 3.",
      },
      {
        label: "Match! arr[3] == 23 found",
        activeLine: 1,
        traceNote: "Target 23 matched at memory address 0x10C in just 2 comparisons.",
      },
    ],
  },
  {
    id: "linked-list",
    title: "2D Linked List & Pointers",
    badge: "POINTERS · HEAP MEMORY",
    complexity: "Insert Middle: O(1) after locate",
    hint: "First point newNode.next to curr.next so the tail isn't lost, then rewire curr.next to newNode.",
    stepCount: 3,
    code: {
      Java: [
        "Node newNode = new Node(15);",
        "newNode.next = curr.next;",
        "curr.next = newNode;",
        "// Chain: 10 -> 15 -> 30",
      ],
      Python: [
        "new_node = Node(15)",
        "new_node.next = curr.next",
        "curr.next = new_node",
        "# Chain: 10 -> 15 -> 30",
      ],
      "C++": [
        "Node* newNode = new Node(15);",
        "newNode->next = curr->next;",
        "curr->next = newNode;",
        "// Chain: 10 -> 15 -> 30",
      ],
      TypeScript: [
        "const newNode = new ListNode(15);",
        "newNode.next = curr.next;",
        "curr.next = newNode;",
        "// Chain: 10 -> 15 -> 30",
      ],
    },
    steps: [
      {
        label: "Allocate newNode(15) at Heap 0x4B8",
        activeLine: 0,
        traceNote: "Heap allocates [15 | null] at 0x4B8 while curr points to [10 | 0x4D0].",
      },
      {
        label: "Wire newNode.next -> [30] (0x4D0)",
        activeLine: 1,
        traceNote: "newNode.next copies curr.next (0x4D0) so node [30] remains reachable.",
      },
      {
        label: "Rewire curr.next -> newNode (0x4B8)",
        activeLine: 2,
        traceNote: "Pointer swap complete: 10 (0x4A0) -> 15 (0x4B8) -> 30 (0x4D0).",
      },
    ],
  },
  {
    id: "agentic-graph",
    title: "2D Agentic AI State Graph",
    badge: "AGENTIC AI · LANGGRAPH",
    complexity: "Hybrid RAG · Deterministic Guards",
    hint: "Follow the animated 2D data packet flowing from Query through Hybrid Retrieval, Planner, and Policy Guard.",
    stepCount: 3,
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
        label: "01. Hybrid Retrieval Packet -> pgvector",
        activeLine: 0,
        traceNote: "Dense + BM25 search fetches top-5 tenant-ACL verified records (0.94 sim).",
      },
      {
        label: "02. Planner Synthesizes Tool Graph",
        activeLine: 1,
        traceNote: "LangGraph node structures typed parameters from retrieved facts.",
      },
      {
        label: "03. Guardrail Approves & Dispatches",
        activeLine: 3,
        traceNote: "Policy Guard verifies schema & permissions -> safe execution with citations.",
      },
    ],
  },
];

const ARRAY_ITEMS = [
  { idx: 0, val: 4, addr: "0x100" },
  { idx: 1, val: 11, addr: "0x104" },
  { idx: 2, val: 16, addr: "0x108" },
  { idx: 3, val: 23, addr: "0x10C" },
  { idx: 4, val: 42, addr: "0x110" },
];

function BinarySearch2D({ step }: { step: number }) {
  // Cell centers at x = 80, 175, 270, 365, 460
  const cellX = [80, 175, 270, 365, 460];
  const lowIdx = step === 0 ? 0 : 3;
  const midIdx = step === 0 ? 2 : 3;
  const highIdx = 4;

  return (
    <svg viewBox="0 0 540 245" className="h-full w-full" aria-hidden="true">
      {/* Memory header */}
      <text x="32" y="28" fill="#94A3B8" fontSize="11" fontFamily="monospace">
        ARRAY IN CONTIGUOUS RAM (TARGET = 23)
      </text>

      {/* Array Cells */}
      {ARRAY_ITEMS.map((item, i) => {
        const x = 35 + i * 95;
        const isDim = step >= 1 && i < 3;
        const isFound = step === 2 && i === 3;
        const isMid = i === midIdx;

        return (
          <motion.g
            key={item.idx}
            animate={{ opacity: isDim ? 0.28 : 1 }}
            transition={{ duration: 0.35 }}
          >
            <rect
              x={x}
              y={58}
              width={82}
              height={66}
              rx={10}
              fill={
                isFound
                  ? "rgba(16, 185, 129, 0.18)"
                  : isMid
                    ? "rgba(59, 130, 246, 0.18)"
                    : "rgba(17, 19, 27, 0.95)"
              }
              stroke={
                isFound
                  ? "#34D399"
                  : isMid
                    ? "#38BDF8"
                    : "rgba(255,255,255,0.12)"
              }
              strokeWidth={isMid || isFound ? 2 : 1.2}
            />
            <text
              x={x + 41}
              y={78}
              textAnchor="middle"
              fill="#64748B"
              fontSize="10"
              fontFamily="monospace"
            >
              [{item.idx}]
            </text>
            <text
              x={x + 41}
              y={104}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="20"
              fontWeight="700"
              fontFamily="monospace"
            >
              {item.val}
            </text>
            <text
              x={x + 41}
              y={140}
              textAnchor="middle"
              fill="#64748B"
              fontSize="10"
              fontFamily="monospace"
            >
              {item.addr}
            </text>
          </motion.g>
        );
      })}

      {/* Animated Sliding LOW Pointer */}
      <motion.g
        animate={{ x: cellX[lowIdx] - 18 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
      >
        <path d="M 10 175 L 10 152 M 4 159 L 10 151 L 16 159" stroke="#F59E0B" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="-12" y="179" width="44" height="22" rx="6" fill="rgba(245,158,11,0.16)" stroke="#F59E0B" strokeWidth="1" />
        <text x="10" y="194" textAnchor="middle" fill="#FCD34D" fontSize="11" fontWeight="700" fontFamily="monospace">
          low
        </text>
      </motion.g>

      {/* Animated Sliding MID Pointer */}
      <motion.g
        animate={{ x: cellX[midIdx] + 10 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
      >
        <path d="M 0 215 L 0 152 M -6 159 L 0 151 L 6 159" stroke="#22D3EE" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="-24" y="216" width="48" height="22" rx="6" fill="rgba(34,211,238,0.18)" stroke="#22D3EE" strokeWidth="1.2" />
        <text x="0" y="231" textAnchor="middle" fill="#67E8F9" fontSize="11" fontWeight="700" fontFamily="monospace">
          {step === 2 ? "FOUND" : "mid"}
        </text>
      </motion.g>

      {/* HIGH Pointer */}
      <g transform={`translate(${cellX[highIdx]}, 0)`}>
        <path d="M 0 175 L 0 152 M -6 159 L 0 151 L 6 159" stroke="#818CF8" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="-22" y="179" width="44" height="22" rx="6" fill="rgba(129,140,248,0.16)" stroke="#818CF8" strokeWidth="1" />
        <text x="0" y="194" textAnchor="middle" fill="#C7D2FE" fontSize="11" fontWeight="700" fontFamily="monospace">
          high
        </text>
      </g>
    </svg>
  );
}

function LinkedList2D({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 540 245" className="h-full w-full" aria-hidden="true">
      <defs>
        <marker id="arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#22D3EE" />
        </marker>
        <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
        </marker>
      </defs>

      <text x="26" y="26" fill="#94A3B8" fontSize="11" fontFamily="monospace">
        HEAP MEMORY · DYNAMIC POINTER REWIRING
      </text>

      {/* Node 1: [10 | next] at 0x4A0 */}
      <g>
        <rect x="30" y="54" width="118" height="58" rx="10" fill="#11131B" stroke="#3B82F6" strokeWidth="1.6" />
        <line x1="90" y1="54" x2="90" y2="112" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <text x="60" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="monospace">10</text>
        <text x="118" y="87" textAnchor="middle" fill="#67E8F9" fontSize="10" fontFamily="monospace">
          {step === 2 ? "0x4B8" : "0x4D0"}
        </text>
        <text x="89" y="128" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="monospace">curr · 0x4A0</text>
      </g>

      {/* Node 3: [30 | NULL] at 0x4D0 */}
      <g>
        <rect x="376" y="54" width="124" height="58" rx="10" fill="#11131B" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
        <line x1="438" y1="54" x2="438" y2="112" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <text x="407" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="monospace">30</text>
        <text x="469" y="87" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">NULL</text>
        <text x="438" y="128" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="monospace">tail · 0x4D0</text>
      </g>

      {/* New Node: [15 | next] at 0x4B8 rising smoothly into position */}
      <motion.g
        initial={false}
        animate={{
          y: step === 2 ? -96 : 0,
        }}
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
      >
        <rect
          x="202"
          y="150"
          width="124"
          height="58"
          rx="10"
          fill="rgba(245, 158, 11, 0.14)"
          stroke="#F59E0B"
          strokeWidth="1.8"
        />
        <line x1="264" y1="150" x2="264" y2="208" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <text x="233" y="184" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="monospace">15</text>
        <text x="295" y="183" textAnchor="middle" fill="#FCD34D" fontSize="10" fontFamily="monospace">
          {step >= 1 ? "0x4D0" : "NULL"}
        </text>
        <text x="264" y="224" textAnchor="middle" fill="#FCD34D" fontSize="10" fontFamily="monospace">newNode · 0x4B8</text>
      </motion.g>

      {/* Old link curr -> 30 (fades out on step 2) */}
      <motion.path
        d="M 148 83 L 372 83"
        stroke="#22D3EE"
        strokeWidth="2"
        strokeDasharray={step === 2 ? "4 4" : "0"}
        markerEnd="url(#arrow-cyan)"
        animate={{ opacity: step === 2 ? 0.12 : 0.9 }}
        transition={{ duration: 0.35 }}
      />

      {/* Step 1+: newNode.next -> [30] */}
      <motion.path
        d={step === 2 ? "M 326 83 L 372 83" : "M 326 179 Q 360 179 406 116"}
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2.2"
        markerEnd="url(#arrow-amber)"
        initial={false}
        animate={{ opacity: step >= 1 ? 1 : 0 }}
        transition={{ duration: 0.35 }}
      />

      {/* Step 2: curr.next -> newNode */}
      <motion.path
        d="M 148 83 L 198 83"
        fill="none"
        stroke="#22D3EE"
        strokeWidth="2.2"
        markerEnd="url(#arrow-cyan)"
        initial={false}
        animate={{ opacity: step === 2 ? 1 : 0 }}
        transition={{ duration: 0.35 }}
      />
    </svg>
  );
}

function AgenticGraph2D({ step }: { step: number }) {
  const nodes = [
    { x: 92, y: 125, title: "Query", sub: "User ACL", active: step === 0 },
    { x: 222, y: 74, title: "pgvector", sub: "Hybrid RAG", active: step === 0 },
    { x: 356, y: 125, title: "LangGraph", sub: "Tool Plan", active: step === 1 },
    { x: 465, y: 125, title: "Guardrail", sub: "Verified", active: step === 2 },
  ];

  // Animated 2D packet coordinates per step
  const packetPos =
    step === 0
      ? { x: 222, y: 74 }
      : step === 1
        ? { x: 356, y: 125 }
        : { x: 465, y: 125 };

  return (
    <svg viewBox="0 0 540 245" className="h-full w-full" aria-hidden="true">
      <text x="26" y="26" fill="#94A3B8" fontSize="11" fontFamily="monospace">
        2D EXECUTION GRAPH · STATEFUL AGENT SIGNAL
      </text>

      {/* Graph Edges */}
      <path d="M 134 114 L 182 86" stroke="rgba(59,130,246,0.5)" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M 264 86 L 314 114" stroke="rgba(34,211,238,0.55)" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M 400 125 L 424 125" stroke="rgba(16,185,129,0.65)" strokeWidth="2" />
      <path d="M 134 134 Q 230 198 318 142" fill="none" stroke="rgba(245,158,11,0.35)" strokeWidth="1.5" strokeDasharray="4 5" />

      {/* Moving Glowing 2D Data Packet */}
      <motion.circle
        r="11"
        fill="rgba(34, 211, 238, 0.25)"
        stroke="#22D3EE"
        strokeWidth="2"
        animate={{ cx: packetPos.x, cy: packetPos.y }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
      />

      {/* Graph Nodes */}
      {nodes.map((node) => (
        <g key={node.title} transform={`translate(${node.x - 46}, ${node.y - 28})`}>
          <rect
            width="92"
            height="56"
            rx="12"
            fill={node.active ? "rgba(59,130,246,0.22)" : "#11131B"}
            stroke={node.active ? "#38BDF8" : "rgba(255,255,255,0.14)"}
            strokeWidth={node.active ? 2 : 1.2}
          />
          <text x="46" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="monospace">
            {node.title}
          </text>
          <text x="46" y="42" textAnchor="middle" fill="#67E8F9" fontSize="10" fontFamily="monospace">
            {node.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function VisualAcademyPlayer() {
  const [lessonIdx, setLessonIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [lang, setLang] = useState<LangKey>("Java");
  const [playing, setPlaying] = useState(true);
  const [showHint, setShowHint] = useState(false);

  const lesson = LESSONS[lessonIdx];
  const currentStep = lesson.steps[stepIdx] ?? lesson.steps[0];
  const codeLines = lesson.code[lang];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % lesson.steps.length);
    }, 2400);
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
        {/* Top Controls */}
        <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] bg-[#0E1016] px-5 py-3.5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {LESSONS.map((item, idx) => (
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

          <div className="flex items-center gap-1 self-start rounded-lg border border-white/[0.08] bg-black/50 p-1 lg:self-auto">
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
          {/* Left: Highlighted Code + Controls */}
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
                    Visualize 2D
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

          {/* Right: 2D Animated SVG Canvas */}
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#08090D] p-5 lg:col-span-7">
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-cyan-300">
                  {currentStep.label}
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  {lesson.complexity}
                </span>
              </div>

              <div className="keep-dark h-[245px] w-full rounded-xl border border-white/[0.05] bg-[#06070A] p-2">
                {lesson.id === "binary-search" && (
                  <BinarySearch2D step={stepIdx} />
                )}
                {lesson.id === "linked-list" && (
                  <LinkedList2D step={stepIdx} />
                )}
                {lesson.id === "agentic-graph" && (
                  <AgenticGraph2D step={stepIdx} />
                )}
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 text-xs leading-relaxed text-slate-300">
              <strong className="font-mono text-amber-300">2D TRACE: </strong>
              {currentStep.traceNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
