"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";
import { ACADEMIC_PARTNERS, ACADEMY_COURSES } from "@/data/silan-data";

export function EngineeringLabSection() {
  return (
    <section className="relative border-t border-white/[0.06] bg-[#0B0C10]/45 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] text-indigo-300">
              <GraduationCap className="h-3.5 w-3.5" />
              SILAN ACADEMY · VISUAL LEARNING
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
              Visual coding mastery &amp; applied internships.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Alongside our Agentic AI &amp; software product teams,{" "}
              <span className="text-slate-200">Silan Academy</span> delivers
              animated, step-by-step computer science and AI programs across
              India.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {ACADEMIC_PARTNERS.slice(0, 5).map((partner) => (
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
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 transition-colors hover:text-indigo-200"
              >
                Explore Visual Academy
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/internship"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
              >
                Apply for Internship
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ACADEMY_COURSES.map((track) => (
              <div key={track.id} className="glass-card rounded-2xl p-5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-indigo-300">
                  {track.level}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-white">
                  {track.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {track.focus}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
