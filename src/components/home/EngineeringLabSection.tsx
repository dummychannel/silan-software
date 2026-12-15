"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, PlayCircle } from "lucide-react";
import { ACADEMIC_PARTNERS } from "@/data/silan-data";
import { cn } from "@/lib/utils";

const MINI_DEMO_STEPS = [
  {
    line: 0,
    label: "Push Stack Frame(n=3)",
    cells: [
      { name: "0x100", val: "4", active: false },
      { name: "0x104", val: "16", active: true },
      { name: "0x108", val: "23", active: false },
    ],
  },
  {
    line: 1,
    label: "Pointer Shift -> mid = 2",
    cells: [
      { name: "0x100", val: "4", active: false },
      { name: "0x104", val: "16", active: false },
      { name: "0x108", val: "23 ✓", active: true },
    ],
  },
  {
    line: 2,
    label: "Agentic Eval Verified",
    cells: [
      { name: "pgvector", val: "0.94", active: false },
      { name: "LangGraph", val: "Plan", active: true },
      { name: "Guard", val: "Pass", active: true },
    ],
  },
];

const DEMO_CODE = [
  "int mid = low + (high - low) / 2;",
  "if (arr[mid] == target) return mid;",
  "return agentGuard.verify(plan);",
];

export function EngineeringLabSection() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % MINI_DEMO_STEPS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const current = MINI_DEMO_STEPS[step];

  return (
    <section className="relative border-t border-white/[0.06] bg-[#0B0C10]/45 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 lg:grid-cols-12 lg:items-center"
        >
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-300">
              <PlayCircle className="h-3.5 w-3.5" />
              SILAN ACADEMY · VISUAL LEARNING
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
              Visualize Code &amp; AI. Don&apos;t Just Memorize.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Inspired by visual-first computer science education,{" "}
              <span className="text-slate-200">Silan Academy</span> teaches
              Core Java, DSA, Spring Boot, Python, and Agentic AI through
              animated memory blocks, multi-language syntax, and hint-by-hint
              interview prep.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {ACADEMIC_PARTNERS.slice(0, 4).map((partner) => (
                <span
                  key={partner}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                >
                  <GraduationCap className="h-3 w-3 text-indigo-400" />
                  {partner}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/academy"
                className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#090A0C]"
              >
                Open Visual Academy
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/internship"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
              >
                Project Internships
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right: Live Log2Base2-Inspired Animated Visualizer Card */}
          <div className="lg:col-span-7">
            <div className="lightsaber-frame p-[1.5px]">
              <div
                aria-hidden="true"
                className="lightsaber-border-mask pointer-events-none absolute inset-0 rounded-[20px] opacity-80"
              />
              <div className="relative z-10 rounded-[19px] bg-[#0B0C10] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
                  <span className="font-mono text-[11px] text-amber-300">
                    LIVE VISUAL STEPPER · JAVA / PYTHON / AGENTIC AI
                  </span>
                  <div className="flex gap-1">
                    {MINI_DEMO_STEPS.map((s, idx) => (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setStep(idx)}
                        className={cn(
                          "rounded px-2 py-0.5 font-mono text-[10px] transition-colors",
                          idx === step
                            ? "bg-blue-500/30 text-white"
                            : "text-slate-500 hover:text-slate-300"
                        )}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-12">
                  <div className="keep-dark rounded-xl border border-white/[0.08] bg-[#07080B] p-3.5 font-mono text-[11px] sm:col-span-6">
                    {DEMO_CODE.map((line, i) => (
                      <div
                        key={line}
                        className={cn(
                          "rounded px-2 py-1.5 transition-colors",
                          current.line === i
                            ? "border-l-2 border-cyan-400 bg-blue-500/20 text-white"
                            : "text-slate-400"
                        )}
                      >
                        {line}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#08090D] p-3.5 sm:col-span-6">
                    <div className="font-mono text-[10px] text-cyan-300">
                      {current.label}
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {current.cells.map((cell) => (
                        <div
                          key={cell.name}
                          className={cn(
                            "rounded-lg border p-2.5 text-center font-mono transition-all",
                            cell.active
                              ? "border-cyan-400/60 bg-blue-500/20 text-white shadow-[0_0_16px_-4px_rgba(34,211,238,0.5)]"
                              : "border-white/[0.07] bg-[#11131B] text-slate-400"
                          )}
                        >
                          <div className="text-[9px] text-slate-500">
                            {cell.name}
                          </div>
                          <div className="mt-1 text-xs font-bold">
                            {cell.val}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
