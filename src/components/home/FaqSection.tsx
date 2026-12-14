"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface FaqItem {
  question: string;
  answer: string;
  tag: string;
}

const FAQS: FaqItem[] = [
  {
    tag: "SOFTWARE ENGINEERING",
    question: "What core software engineering services does Silan Software deliver?",
    answer:
      "Silan Software Pvt. Ltd. designs and ships custom enterprise web platforms (Java Spring Boot, Next.js, TypeScript, MERN), LangGraph Agentic AI & private RAG systems, high-throughput fintech payment rails (Pay-In, Payout, POS bridges), and Cloud DevSecOps infrastructure.",
  },
  {
    tag: "AGENTIC AI & RAG",
    question: "How do you keep enterprise RAG and AI agents private and accurate?",
    answer:
      "We deploy hybrid semantic + lexical retrieval (pgvector + BM25) with strict tenant ACL metadata filtering so models only access authorized documents. LangGraph tool calls are guarded by deterministic schema validation, citation checks, and optional human-in-the-loop approvals.",
  },
  {
    tag: "FINTECH RAILS",
    question: "How does Silan engineer zero-drift payment and POS systems?",
    answer:
      "Our fintech backends enforce idempotency keys, distributed Redis locks, ACID serializable double-entry PostgreSQL ledgers, and automated dead-letter webhook replay—delivering sub-20ms p99 commits and automated T+0/T+1 reconciliation.",
  },
  {
    tag: "ENGAGEMENT",
    question: "What engagement models and timelines do you support?",
    answer:
      "Clients partner with us via Dedicated Engineering Squads, Fixed-Scope Milestone Builds (4–12 weeks), or 2-Week Architecture & Security Audits. Every engagement begins with a concrete 48-hour technical blueprint.",
  },
  {
    tag: "ACADEMY",
    question: "Does Silan Software still run technical training and internships?",
    answer:
      "Yes. Alongside our primary enterprise software and AI delivery practice, Silan Academy partners with universities across India to run applied cohorts and project internships in Java Full Stack, Agentic AI, Python, and DSA.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="relative border-t border-white/[0.06] bg-transparent py-20 sm:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            <HelpCircle className="h-3.5 w-3.5" />
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Answers on architecture, security &amp; delivery.
          </h2>
        </motion.div>

        <div className="mt-12 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={cn(
                  "overflow-hidden rounded-2xl border transition-colors",
                  isOpen
                    ? "border-blue-400/35 bg-[#10131C]/90"
                    : "border-white/[0.08] bg-[#0C0E13]/80 hover:border-white/[0.16]"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-amber-300">
                      {item.tag}
                    </span>
                    <div className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
                      {item.question}
                    </div>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200",
                      isOpen && "rotate-180 text-cyan-300"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.06] px-6 py-4 text-sm leading-relaxed text-slate-300">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
