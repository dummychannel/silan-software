"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Activity,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { HERO_CONSOLE_MODULES } from "@/data/silan-data";
import { cn } from "@/lib/utils";

const TAB_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "agentic-ai": Cpu,
  hospital: Activity,
  "enterprise-web": Layers,
  "cloud-sec": ShieldCheck,
};

export function LightsaberWorkbench() {
  const [activeId, setActiveId] = useState(HERO_CONSOLE_MODULES[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const frameScale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const frameY = useTransform(scrollYProgress, [0, 1], [32, 0]);

  const activeModule =
    HERO_CONSOLE_MODULES.find((m) => m.id === activeId) ??
    HERO_CONSOLE_MODULES[0];

  return (
    <section
      id="workbench"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-x-clip bg-transparent pt-0 pb-20 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Scroll-animated Huly Star-Wars Dual-Edge Lightsaber Frame */}
        <motion.div
          style={{ scale: frameScale, y: frameY }}
          className="relative mx-auto max-w-5xl"
        >
          {/* Left Amber-Orange Halftone Lightsaber Aura */}
          <div
            aria-hidden="true"
            className="halftone-dots pointer-events-none absolute -left-8 -top-8 h-72 w-72 rounded-full opacity-55 [mask-image:radial-gradient(circle_at_35%_35%,#000_0%,transparent_70%)]"
            style={{
              backgroundColor: "rgba(249, 115, 22, 0.22)",
              filter: "blur(0.5px)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-6 h-80 w-64 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.45)_0%,transparent_70%)] blur-2xl"
          />

          {/* Right Electric-Blue Halftone Lightsaber Aura */}
          <div
            aria-hidden="true"
            className="halftone-dots pointer-events-none absolute -bottom-8 -right-8 h-72 w-72 rounded-full opacity-60 [mask-image:radial-gradient(circle_at_65%_65%,#000_0%,transparent_70%)]"
            style={{
              backgroundColor: "rgba(59, 130, 246, 0.24)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -right-10 h-80 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.52)_0%,rgba(34,211,238,0.2)_45%,transparent_72%)] blur-2xl"
          />

          {/* Dual-Edge Glowing Border Container */}
          <div className="lightsaber-frame p-[1.5px]">
            <div
              aria-hidden="true"
              className="lightsaber-border-mask pointer-events-none absolute inset-0 rounded-[20px] opacity-90"
            />

            <div className="relative z-10 overflow-hidden rounded-[19px] bg-[#0B0C10]">
              {/* Animated Tab Bar */}
              <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] bg-[#0E1016]/95 px-5 py-3.5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-orange-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/70" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-blue-400" />
                    <span>silan-workbench.tsx</span>
                  </div>
                </div>

                <div
                  data-lenis-prevent
                  className="flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto overscroll-x-contain rounded-xl border border-white/[0.07] bg-black/50 p-1"
                  style={{ WebkitOverflowScrolling: "touch" }}
                >
                  {HERO_CONSOLE_MODULES.map((mod) => {
                    const Icon = TAB_ICONS[mod.id] ?? Terminal;
                    const isActive = mod.id === activeId;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setActiveId(mod.id)}
                        className={cn(
                          "relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                          isActive
                            ? "text-white"
                            : "text-slate-400 hover:text-slate-200"
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="lightsaber-active-tab"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 34,
                            }}
                            className="absolute inset-0 rounded-lg border border-blue-400/35 bg-gradient-to-r from-orange-500/20 via-blue-500/25 to-cyan-500/20 shadow-[0_0_18px_-4px_rgba(59,130,246,0.5)]"
                          />
                        )}
                        <Icon className="relative z-10 h-3.5 w-3.5 text-cyan-300" />
                        <span className="relative z-10">{mod.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModule.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="grid gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:p-8"
                >
                  <div className="flex min-w-0 flex-col justify-between space-y-6 lg:col-span-6">
                    <div>
                      <span className="inline-block rounded-md border border-orange-400/30 bg-orange-400/10 px-2.5 py-1 font-mono text-[10px] font-medium tracking-widest text-orange-300">
                        {activeModule.badge}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                        {activeModule.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                        {activeModule.subtitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      <div className="min-w-0 rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 sm:p-3">
                        <div className="truncate font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          Latency
                        </div>
                        <div className="mt-1 truncate font-mono text-xs font-semibold text-cyan-300 sm:text-sm">
                          {activeModule.latency}
                        </div>
                      </div>
                      <div className="min-w-0 rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 sm:p-3">
                        <div className="truncate font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          Throughput
                        </div>
                        <div className="mt-1 truncate font-mono text-xs font-semibold text-white sm:text-sm">
                          {activeModule.throughput}
                        </div>
                      </div>
                      <div className="min-w-0 rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 sm:p-3">
                        <div className="truncate font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          SLA
                        </div>
                        <div className="mt-1 truncate font-mono text-xs font-semibold text-emerald-400 sm:text-sm">
                          {activeModule.uptime}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {activeModule.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.08] bg-[#141720] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-6">
                    <div className="keep-dark min-w-0 max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#07080B]">
                      <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-4 py-2 font-mono text-[11px] text-slate-500">
                        <span className="truncate">production-core.impl</span>
                        <span className="shrink-0 text-emerald-400">● verified</span>
                      </div>
                      <pre
                        data-lenis-prevent
                        className="max-w-full overflow-x-auto overscroll-x-contain p-4 font-mono text-xs leading-relaxed text-blue-100/90"
                        style={{ WebkitOverflowScrolling: "touch" }}
                      >
                        <code className="block w-max min-w-full">{activeModule.codeSnippet}</code>
                      </pre>
                    </div>

                    <div className="space-y-2">
                      {activeModule.pipelineSteps.map((step) => (
                        <div
                          key={step.name}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-xs"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <CheckCircle2
                              className={cn(
                                "h-4 w-4 shrink-0",
                                step.status === "active"
                                  ? "text-amber-400"
                                  : "text-cyan-400"
                              )}
                            />
                            <span className="truncate font-medium text-slate-200">
                              {step.name}
                            </span>
                          </div>
                          <span className="shrink-0 font-mono text-[11px] text-slate-400">
                            {step.metric}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
