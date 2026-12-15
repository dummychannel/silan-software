"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Mail, Phone, RotateCw } from "lucide-react";
import { COMPANY_INFO } from "@/data/silan-data";
import { cn } from "@/lib/utils";

interface DialPhase {
  id: string;
  step: string;
  label: string;
  angle: number;
  metric: string;
  detail: string;
}

const DIAL_PHASES: DialPhase[] = [
  {
    id: "scope",
    step: "01",
    label: "Scope",
    angle: -45,
    metric: "48h Blueprint",
    detail:
      "Architecture discovery, domain boundaries, and milestone scoping with senior leads.",
  },
  {
    id: "architect",
    step: "02",
    label: "Architect",
    angle: 45,
    metric: "98.6% Grounded",
    detail:
      "LangGraph agent workflows, Java Spring Boot microservices, and resilient data schemas.",
  },
  {
    id: "ship",
    step: "03",
    label: "Build & Ship",
    angle: 135,
    metric: "Weekly Deploys",
    detail:
      "Next.js TypeScript + distributed backend increments with automated QA security gates.",
  },
  {
    id: "scale",
    step: "04",
    label: "Scale",
    angle: 225,
    metric: "99.98% SLA",
    detail:
      "Blue-green Kubernetes rollouts, OpenTelemetry observability, and 24/7 reliability ops.",
  },
];

export function CtaSection() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [istTime, setIstTime] = useState<string>("--:--:-- IST");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, cursorAngle: -45 });
  const dialRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });
  const dialScrollScale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const beamRotate = useTransform(scrollYProgress, [0, 1], [14, 22]);

  const activePhase = DIAL_PHASES[phaseIdx];

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("LIVE OPS");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDialMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = dialRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const rx = -(dy / (rect.height / 2)) * 9;
    const ry = (dx / (rect.width / 2)) * 9;
    const cursorAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    setTilt({ rx, ry, cursorAngle });
  };

  const handleDialLeave = () => {
    setTilt({ rx: 0, ry: 0, cursorAngle: activePhase.angle });
  };

  const cyclePhase = () => {
    setPhaseIdx((prev) => {
      const next = (prev + 1) % DIAL_PHASES.length;
      setTilt((t) => ({ ...t, cursorAngle: DIAL_PHASES[next].angle }));
      return next;
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#060709]/65 py-24 sm:py-32"
    >
      {/* Scroll-reactive Diagonal Huly Orange (left) & Blue (right) Light Beams */}
      <motion.div
        aria-hidden="true"
        style={{ rotate: beamRotate }}
        className="pointer-events-none absolute -left-24 top-1/2 h-44 w-[55%] -translate-y-1/2 bg-[linear-gradient(90deg,rgba(249,115,22,0.34)_0%,rgba(251,146,60,0.08)_60%,transparent_100%)] blur-2xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ rotate: beamRotate }}
        className="pointer-events-none absolute -right-24 top-1/2 h-44 w-[55%] -translate-y-1/2 bg-[linear-gradient(270deg,rgba(59,130,246,0.38)_0%,rgba(96,165,250,0.1)_60%,transparent_100%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Restored Interactive Dual-Tone Clock */}
          <motion.div
            style={{ scale: dialScrollScale }}
            className="flex flex-col items-center lg:col-span-5"
          >
            <div className="mb-6 flex flex-wrap justify-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0C0E14] p-1">
              {DIAL_PHASES.map((phase, idx) => (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => {
                    setPhaseIdx(idx);
                    setTilt((t) => ({ ...t, cursorAngle: phase.angle }));
                  }}
                  className={cn(
                    "rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-all",
                    idx === phaseIdx
                      ? "bg-gradient-to-r from-orange-500/85 to-blue-500/85 text-white shadow-[0_0_14px_rgba(59,130,246,0.45)]"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  {phase.step} {phase.label}
                </button>
              ))}
            </div>

            <motion.div
              ref={dialRef}
              onMouseMove={handleDialMove}
              onMouseLeave={handleDialLeave}
              onClick={cyclePhase}
              animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              style={{ transformStyle: "preserve-3d" }}
              className="group relative flex h-[272px] w-[272px] cursor-pointer select-none items-center justify-center sm:h-[304px] sm:w-[304px]"
            >
              <motion.div
                aria-hidden="true"
                animate={{ rotate: activePhase.angle }}
                transition={{ type: "spring", stiffness: 110, damping: 18 }}
                className="pointer-events-none absolute -inset-4 rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,rgba(59,130,246,0.48)_0deg,rgba(34,211,238,0.22)_120deg,transparent_180deg,rgba(249,115,22,0.48)_210deg,rgba(251,146,60,0.25)_330deg,rgba(59,130,246,0.48)_360deg)] blur-xl"
              />

              <div className="dial-shell relative flex h-64 w-64 items-center justify-center rounded-full border border-white/[0.14] bg-[#0B0C10] shadow-[inset_0_0_44px_rgba(0,0,0,0.95)] transition-colors group-hover:border-white/25 sm:h-72 sm:w-72">
                <div className="halftone-dots pointer-events-none absolute inset-4 rounded-full opacity-25" />

                <motion.svg
                  viewBox="0 0 220 220"
                  className="absolute inset-0 h-full w-full"
                  animate={{ rotate: activePhase.angle }}
                  transition={{ type: "spring", stiffness: 120, damping: 16 }}
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="cta-dial-orange" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FED7AA" />
                      <stop offset="50%" stopColor="#F97316" />
                      <stop offset="100%" stopColor="#EA580C" />
                    </linearGradient>
                    <linearGradient id="cta-dial-blue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#BAE6FD" />
                      <stop offset="50%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#6366F1" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="110"
                    cy="110"
                    r="86"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 92 26 A 86 86 0 0 0 92 194"
                    fill="none"
                    stroke="url(#cta-dial-orange)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    style={{
                      filter: "drop-shadow(0 0 10px rgba(249,115,22,0.9))",
                    }}
                  />
                  <path
                    d="M 128 26 A 86 86 0 0 1 128 194"
                    fill="none"
                    stroke="url(#cta-dial-blue)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    style={{
                      filter: "drop-shadow(0 0 10px rgba(59,130,246,0.9))",
                    }}
                  />
                </motion.svg>

                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: tilt.cursorAngle }}
                  transition={{ type: "spring", stiffness: 180, damping: 20 }}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <div className="h-24 w-[1.5px] -translate-y-12 bg-gradient-to-t from-white/80 to-transparent" />
                </motion.div>

                <div className="relative z-10 flex flex-col items-center text-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange-300">
                    Phase {activePhase.step}
                  </span>
                  <div className="mt-1 font-display text-lg font-bold text-white">
                    {activePhase.metric}
                  </div>
                  <div className="mt-1.5 rounded-full border border-white/10 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                    {istTime}
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-slate-500 group-hover:text-slate-300">
                    <RotateCw className="h-2.5 w-2.5" />
                    Click dial to cycle
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Closing CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">
              Launch with Silan Engineering
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Build Your Next
              <br />
              System Faster.
            </h2>

            <div className="mt-6 min-h-[76px] max-w-xl rounded-2xl border border-white/[0.08] bg-[#0D0F15]/90 p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-orange-300">
                      {activePhase.step} / {activePhase.label.toUpperCase()}
                    </span>
                    <span className="text-cyan-300">{activePhase.metric}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {activePhase.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="btn-contrast group relative inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#090A0C] shadow-[0_0_32px_0_rgba(249,115,22,0.55)] transition-all hover:bg-orange-50"
              >
                Start a Project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-blue-400/50 hover:bg-white/[0.08]"
              >
                Explore Products
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-slate-400">
              <a
                href={`mailto:${COMPANY_INFO.emails.general}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-orange-400" />
                {COMPANY_INFO.emails.general}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-blue-400" />
                {COMPANY_INFO.phones[0]}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
