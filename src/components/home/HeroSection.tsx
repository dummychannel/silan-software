"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const beamHeight = useTransform(scrollYProgress, [0, 0.6], [112, 160]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#060709]/65 pt-28 pb-0 sm:pt-36"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 z-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_25%,#000_35%,transparent_100%)]"
      />

      {/* Striking Huly-style Diagonal Golden (left) & Electric Blue (right) Light Beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-52 w-[58%] -translate-y-1/2 rotate-[18deg] bg-[linear-gradient(90deg,rgba(245,158,11,0.38)_0%,rgba(249,115,22,0.12)_55%,transparent_100%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-52 w-[58%] -translate-y-1/2 rotate-[18deg] bg-[linear-gradient(270deg,rgba(59,130,246,0.44)_0%,rgba(34,211,238,0.14)_55%,transparent_100%)] blur-2xl"
      />

      {/* Bottom-left ambient blue flare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-0 h-72 w-[480px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.28)_0%,transparent_72%)] blur-2xl"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8"
      >
        {/* Centered Announcement Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex justify-center sm:mb-12"
        >
          <Link
            href="/solutions"
            className="group inline-flex items-center gap-3 rounded-lg border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs text-slate-700 backdrop-blur-md transition-colors hover:border-amber-400/50 dark:border-white/[0.12] dark:bg-[#0C0E14]/85 dark:text-slate-300"
          >
            <span className="btn-contrast rounded bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white dark:bg-white dark:text-[#090A0C]">
              Enterprise
            </span>
            <span>
              Custom Software,{" "}
              <strong className="text-slate-900 dark:text-white">
                Agentic AI
              </strong>{" "}
              &amp; Automation
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        {/* Striking Hero Typography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <h1 className="font-display text-4xl font-bold tracking-[-0.038em] text-slate-950 dark:text-white sm:text-6xl lg:text-[68px] lg:leading-[1.04]">
            Enterprise Software for{" "}
            <span className="bg-gradient-to-r from-amber-600 via-blue-700 to-indigo-700 bg-clip-text text-transparent dark:from-amber-200 dark:via-white dark:to-cyan-300">
              Intelligent Systems.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-xl sm:leading-relaxed">
            Build and ship faster with resilient Java &amp; Next.js platforms,
            LangGraph Agentic AI workflows, and intelligent enterprise
            automation under your control.
          </p>

          <div className="mt-6 flex justify-center">
            <a
              href="#workbench"
              onClick={(e) => {
                const el = document.getElementById("workbench");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              <span>Silan Architecture Workbench is</span>
              <strong className="font-semibold text-amber-200">
                Production-Ready
              </strong>
              <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Dual Pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="btn-contrast group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#090A0C] shadow-[0_0_32px_0_rgba(245,158,11,0.55)] transition-all hover:bg-amber-50"
            >
              Start a Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/80 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-900 transition-colors hover:border-blue-500/60 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-blue-400/50 dark:hover:bg-white/[0.08]"
            >
              Explore Solutions
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Signature Huly Luminous Vertical Laser Drop */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto mt-10 flex w-full max-w-2xl items-end justify-center"
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(ellipse_55%_45%_at_50%_100%,rgba(59,130,246,0.45)_0%,rgba(245,158,11,0.18)_48%,transparent_78%)]" />
        <motion.div
          style={{ height: beamHeight }}
          className="w-[2px] rounded-full bg-gradient-to-b from-amber-300/0 via-blue-400/80 to-white shadow-[0_0_22px_rgba(59,130,246,0.95)]"
        />
        <div className="absolute bottom-0 h-[1.5px] w-3/4 bg-gradient-to-r from-amber-400/60 via-white to-cyan-400/75" />
      </div>
    </section>
  );
}
