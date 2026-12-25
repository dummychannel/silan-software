"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, PlayCircle } from "lucide-react";
import { ACADEMIC_PARTNERS } from "@/data/silan-data";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    line: 0,
    label: "Step 01 · Allocate Node(15) at 0x4B8",
    pointerX: 112,
    nodeY: 42,
    linked: false,
  },
  {
    line: 1,
    label: "Step 02 · Wire newNode.next -> 30 (0x4D0)",
    pointerX: 192,
    nodeY: 42,
    linked: true,
  },
  {
    line: 2,
    label: "Step 03 · Rewire curr.next -> 15 (0x4B8)",
    pointerX: 192,
    nodeY: 0,
    linked: true,
  },
];

const DEMO_CODE = [
  "Node n = new Node(15);",
  "n.next = curr.next;",
  "curr.next = n;",
];

export function EngineeringLabSection() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % STEPS.length);
    }, 2300);
    return () => clearInterval(timer);
  }, []);

  const current = STEPS[step];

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
              SILAN ACADEMY · 2D VISUAL LEARNING
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
              Visualize Code &amp; AI in 2D. Don&apos;t Just Memorize.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Inspired by visual-first computer science platforms,{" "}
              <span className="text-slate-200">Silan Academy</span> teaches
              Core Java, Pointers, DSA, Python, and Agentic AI using 2D
              animated memory blocks, sliding pointer arrows, and hint-by-hint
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
              <a
                href="https://silansoftware.tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#090A0C]"
              >
                Open 2D Visual Academy
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/internship"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
              >
                Project Internships
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right: 2D Animated Linked-List & Pointer Preview */}
          <div className="lg:col-span-7">
            <div className="lightsaber-frame p-[1.5px]">
              <div
                aria-hidden="true"
                className="lightsaber-border-mask pointer-events-none absolute inset-0 rounded-[20px] opacity-80"
              />
              <div className="relative z-10 rounded-[19px] bg-[#0B0C10] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
                  <span className="font-mono text-[11px] text-amber-300">
                    2D POINTER &amp; MEMORY ANIMATION · JAVA / PYTHON / C++
                  </span>
                  <div className="flex gap-1">
                    {STEPS.map((s, idx) => (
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
                  <div className="keep-dark rounded-xl border border-white/[0.08] bg-[#07080B] p-3.5 font-mono text-[11px] sm:col-span-5">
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
                    <div className="mt-3 border-t border-white/[0.06] pt-2.5 text-[10px] text-cyan-300">
                      {current.label}
                    </div>
                  </div>

                  {/* Mini 2D SVG Canvas */}
                  <div className="keep-dark rounded-xl border border-white/[0.08] bg-[#06070A] p-2.5 sm:col-span-7">
                    <svg viewBox="0 0 340 135" className="h-[135px] w-full" aria-hidden="true">
                      <defs>
                        <marker id="mini-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                          <path d="M 0 1 L 10 5 L 0 9 z" fill="#22D3EE" />
                        </marker>
                        <marker id="mini-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                          <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
                        </marker>
                      </defs>

                      {/* Node 10 */}
                      <rect x="14" y="22" width="70" height="36" rx="8" fill="#11131B" stroke="#3B82F6" strokeWidth="1.5" />
                      <text x="49" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="monospace">10</text>
                      <text x="49" y="71" textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="monospace">0x4A0</text>

                      {/* Node 30 */}
                      <rect x="252" y="22" width="72" height="36" rx="8" fill="#11131B" stroke="rgba(255,255,255,0.22)" strokeWidth="1.3" />
                      <text x="288" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="monospace">30</text>
                      <text x="288" y="71" textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="monospace">0x4D0</text>

                      {/* Animated Node 15 rising into chain */}
                      <motion.g
                        initial={false}
                        animate={{ y: current.nodeY }}
                        transition={{ type: "spring", stiffness: 180, damping: 20 }}
                      >
                        <rect x="132" y="22" width="72" height="36" rx="8" fill="rgba(245,158,11,0.16)" stroke="#F59E0B" strokeWidth="1.6" />
                        <text x="168" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="monospace">15</text>
                        <text x="168" y="71" textAnchor="middle" fill="#FCD34D" fontSize="9" fontFamily="monospace">0x4B8</text>
                      </motion.g>

                      {/* Link 10 -> 30 fading on step 2 */}
                      <motion.path
                        d="M 84 40 L 248 40"
                        stroke="#22D3EE"
                        strokeWidth="1.8"
                        markerEnd="url(#mini-cyan)"
                        animate={{ opacity: step === 2 ? 0.12 : 0.85 }}
                      />

                      {/* Link 15 -> 30 */}
                      <motion.path
                        d={step === 2 ? "M 204 40 L 248 40" : "M 204 82 Q 230 82 266 58"}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="1.8"
                        markerEnd="url(#mini-amber)"
                        animate={{ opacity: current.linked ? 1 : 0 }}
                      />

                      {/* Link 10 -> 15 */}
                      <motion.path
                        d="M 84 40 L 128 40"
                        fill="none"
                        stroke="#22D3EE"
                        strokeWidth="1.8"
                        markerEnd="url(#mini-cyan)"
                        animate={{ opacity: step === 2 ? 1 : 0 }}
                      />
                    </svg>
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
