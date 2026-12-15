"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Cpu, Layers, Lock, Server } from "lucide-react";
import { cn } from "@/lib/utils";

interface StackLayer {
  id: "interface" | "ai" | "backend";
  pill: string;
  title: string;
  subtitle: string;
  stack: string[];
}

const STACK_LAYERS: StackLayer[] = [
  {
    id: "interface",
    pill: "Interface",
    title: "01 / High-Craft Interface Layer",
    subtitle:
      "Next.js App Router, strict TypeScript design systems, and sub-50ms edge-cached dashboards built for enterprise workflows.",
    stack: ["Next.js 15", "TypeScript", "Tailwind", "Real-Time Telemetry"],
  },
  {
    id: "ai",
    pill: "AI engine",
    title: "02 / Agentic AI & RAG Engine",
    subtitle:
      "Stateful LangGraph agent orchestration, hybrid pgvector retrieval, and deterministic policy guardrails connected to your tools.",
    stack: ["LangGraph", "LangChain", "pgvector", "FastAPI"],
  },
  {
    id: "backend",
    pill: "Backend & data",
    title: "03 / Resilient Backend & Product Core",
    subtitle:
      "Java 21 Spring Boot microservices, hospital EMR workflows, asset custody pipelines, and zero-downtime Kubernetes infrastructure.",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Kafka & Redis"],
  },
];

export function IsometricStackSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeLayer, setActiveLayer] = useState<StackLayer["id"]>("ai");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Scroll-linked vertical separation of the 3 isometric layers (buttery smooth via Lenis)
  const topLayerY = useTransform(scrollYProgress, [0.15, 0.6], [34, -34]);
  const bottomLayerY = useTransform(scrollYProgress, [0.15, 0.6], [-34, 34]);
  const stackRotate = useTransform(scrollYProgress, [0.1, 0.85], [-4, 4]);
  const stackScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.94, 1, 0.97]);

  return (
    <section
      id="architecture-stack"
      ref={containerRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-transparent py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* LEFT: Interactive Exploded 3-Layer Isometric Figure */}
          <div className="order-2 relative flex min-h-[420px] items-center justify-center lg:order-1 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.28)_0%,rgba(245,158,11,0.12)_48%,transparent_72%)] blur-2xl"
            />

            {/* Floating Interactive Callout Pills */}
            <button
              type="button"
              onClick={() => setActiveLayer("interface")}
              className={cn(
                "absolute left-2 top-8 z-30 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-xl transition-all sm:left-6",
                activeLayer === "interface"
                  ? "border-cyan-400/60 bg-blue-500/25 text-white shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                  : "border-white/10 bg-[#12141E]/90 text-slate-300 hover:border-white/25"
              )}
            >
              <Layers className="h-3.5 w-3.5 text-cyan-300" />
              Interface
            </button>

            <button
              type="button"
              onClick={() => setActiveLayer("ai")}
              className={cn(
                "absolute right-2 top-1/2 z-30 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-xl transition-all sm:right-4",
                activeLayer === "ai"
                  ? "border-cyan-400/60 bg-indigo-500/25 text-white shadow-[0_0_20px_rgba(99,102,241,0.5)]"
                  : "border-white/10 bg-[#12141E]/90 text-slate-300 hover:border-white/25"
              )}
            >
              <Cpu className="h-3.5 w-3.5 text-indigo-300" />
              AI engine
            </button>

            <button
              type="button"
              onClick={() => setActiveLayer("backend")}
              className={cn(
                "absolute bottom-8 left-2 z-30 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-xl transition-all sm:left-6",
                activeLayer === "backend"
                  ? "border-amber-400/60 bg-amber-500/20 text-white shadow-[0_0_20px_rgba(245,158,11,0.45)]"
                  : "border-white/10 bg-[#12141E]/90 text-slate-300 hover:border-white/25"
              )}
            >
              <Server className="h-3.5 w-3.5 text-amber-300" />
              Backend &amp; data
            </button>

            <div className="keep-dark absolute bottom-14 right-4 z-30 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-[#11151D]/90 px-3.5 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-xl sm:right-8">
              <Lock className="h-3.5 w-3.5" />
              Secure
            </div>

            {/* Isometric 3-Plane Stack */}
            <motion.div
              style={{ rotateZ: stackRotate, scale: stackScale }}
              className="relative flex h-[340px] w-[300px] items-center justify-center sm:w-[360px]"
            >
              {/* Layer 1 (Top): Interface Plane */}
              <motion.div
                style={{ y: topLayerY }}
                onClick={() => setActiveLayer("interface")}
                className={cn(
                  "keep-dark absolute z-30 h-44 w-44 cursor-pointer rounded-2xl border p-4 backdrop-blur-md transition-all duration-300 sm:h-48 sm:w-48",
                  activeLayer === "interface"
                    ? "border-cyan-300/60 bg-gradient-to-br from-blue-500/35 via-indigo-500/25 to-slate-900/85 shadow-[0_0_40px_-8px_rgba(34,211,238,0.6)]"
                    : "border-white/15 bg-gradient-to-br from-blue-500/18 to-slate-900/75 opacity-85 hover:opacity-100"
                )}
                initial={false}
                animate={{
                  transform:
                    "translateY(-64px) rotateX(56deg) rotateZ(-45deg)",
                }}
              >
                <div className="h-2.5 w-16 rounded-full bg-indigo-400/60" />
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="h-12 rounded-lg bg-white/10" />
                  <div className="h-12 rounded-lg bg-blue-400/25" />
                </div>
                <div className="mt-3 h-3 w-24 rounded-full bg-cyan-400/45" />
              </motion.div>

              {/* Layer 2 (Middle): AI Engine Plane */}
              <div
                onClick={() => setActiveLayer("ai")}
                style={{
                  transform: "rotateX(56deg) rotateZ(-45deg)",
                }}
                className={cn(
                  "keep-dark absolute z-20 flex h-44 w-44 cursor-pointer items-center justify-center rounded-2xl border backdrop-blur-md transition-all duration-300 sm:h-48 sm:w-48",
                  activeLayer === "ai"
                    ? "border-indigo-300/70 bg-gradient-to-br from-indigo-500/35 via-blue-600/25 to-slate-900/85 shadow-[0_0_50px_-6px_rgba(99,102,241,0.7)]"
                    : "border-white/15 bg-gradient-to-br from-indigo-500/15 to-slate-900/75 opacity-85 hover:opacity-100"
                )}
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-cyan-300/50 bg-blue-500/10">
                  <div className="h-11 w-11 rounded-full bg-gradient-to-tr from-amber-300 via-cyan-300 to-indigo-400 shadow-[0_0_28px_rgba(96,165,250,0.95)]" />
                </div>
              </div>

              {/* Layer 3 (Bottom): Backend & Data Plane */}
              <motion.div
                style={{ y: bottomLayerY }}
                onClick={() => setActiveLayer("backend")}
                className={cn(
                  "keep-dark absolute z-10 h-44 w-44 cursor-pointer rounded-2xl border p-4 backdrop-blur-md transition-all duration-300 sm:h-48 sm:w-48",
                  activeLayer === "backend"
                    ? "border-amber-400/65 bg-gradient-to-br from-amber-500/25 via-slate-800/80 to-slate-950/90 shadow-[0_0_40px_-8px_rgba(245,158,11,0.55)]"
                    : "border-white/15 bg-gradient-to-br from-slate-700/25 to-slate-950/80 opacity-80 hover:opacity-100"
                )}
                initial={false}
                animate={{
                  transform:
                    "translateY(64px) rotateX(56deg) rotateZ(-45deg)",
                }}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <div className="h-2 w-20 rounded-full bg-white/15" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <div className="h-2 w-24 rounded-full bg-blue-400/25" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    <div className="h-2 w-16 rounded-full bg-white/15" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT: Interactive Layer Selector Cards (Ergonomic for right-side cursors) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 space-y-6 lg:order-2 lg:col-span-5"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-500 dark:text-blue-400">
                Full-Stack Architecture
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Three tightly coupled layers. Zero architectural drift.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Every Silan system unifies crisp TypeScript interfaces,
                grounded AI intelligence, and scalable Java &amp; cloud
                backends—hardened end-to-end.
              </p>
            </div>

            <div className="space-y-3">
              {STACK_LAYERS.map((layer) => {
                const active = activeLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onMouseEnter={() => setActiveLayer(layer.id)}
                    onClick={() => setActiveLayer(layer.id)}
                    className={cn(
                      "w-full rounded-2xl border p-4 text-left transition-all duration-200",
                      active
                        ? "border-blue-400/45 bg-[#131724] shadow-[0_12px_32px_-12px_rgba(59,130,246,0.35)]"
                        : "border-white/[0.07] bg-[#0E1015] hover:border-white/[0.15]"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-white">
                        {layer.title}
                      </span>
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full transition-colors",
                          active
                            ? "bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
                            : "bg-white/15"
                        )}
                      />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {layer.subtitle}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {layer.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.07] bg-black/40 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
