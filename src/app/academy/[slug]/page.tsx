import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Cpu,
  Layers,
  Lightbulb,
  BookOpen,
  ShieldAlert,
  HelpCircle,
} from "lucide-react";
import { DSA_LESSONS } from "@/data/dsa-lessons";
import { VisualAcademyPlayer } from "@/components/academy/VisualAcademyPlayer";

export function generateStaticParams() {
  return DSA_LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = DSA_LESSONS.find((item) => item.slug === slug);

  if (!lesson) {
    return {
      title: "Topic Not Found | Silan Academy",
    };
  }

  return {
    title: lesson.seoTitle,
    description: lesson.seoDescription,
    keywords: lesson.keywords,
    alternates: {
      canonical: `/academy/${lesson.slug}`,
    },
    openGraph: {
      title: lesson.seoTitle,
      description: lesson.seoDescription,
      url: `https://www.silansoftware.com/academy/${lesson.slug}`,
      type: "article",
    },
  };
}

export default async function AcademyTopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = DSA_LESSONS.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const lesson = DSA_LESSONS[index];
  const prevLesson = index > 0 ? DSA_LESSONS[index - 1] : null;
  const nextLesson =
    index < DSA_LESSONS.length - 1 ? DSA_LESSONS[index + 1] : null;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${lesson.topic}: ${lesson.famousQuestion}`,
      description: lesson.seoDescription,
      educationalLevel: lesson.difficulty,
      learningResourceType: "2D Interactive Visualization & Code Walkthrough",
      url: `https://www.silansoftware.com/academy/${lesson.slug}`,
      provider: {
        "@type": "Organization",
        name: "Silan Software Academy",
        url: "https://www.silansoftware.com/academy",
      },
      about: lesson.keywords,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `What is the optimal time and space complexity for ${lesson.famousQuestion}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Using the ${lesson.topic} approach shown in Silan Academy's 2D visualizer, ${lesson.famousQuestion} runs in ${lesson.timeComplexity} time and ${lesson.spaceComplexity} space. ${lesson.hint}`,
          },
        },
        {
          "@type": "Question",
          name: `How does ${lesson.topic} solve ${lesson.famousQuestion}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${lesson.problemStatement} Trace steps: ${lesson.steps
              .map((s) => `${s.label} — ${s.traceNote}`)
              .join(" ")}`,
          },
        },
        {
          "@type": "Question",
          name: lesson.followUp.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: lesson.followUp.answer,
          },
        },
        {
          "@type": "Question",
          name: `What edge cases should I check for ${lesson.famousQuestion}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: lesson.edgeCases.join(" "),
          },
        },
      ],
    },
  ];

  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <Link
          href="/academy"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-400 transition hover:text-blue-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Silan Academy Library
        </Link>

        {/* Topic Hero Header */}
        <div className="mt-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-400">
              {lesson.category}
            </span>
            <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-300">
              {lesson.difficulty}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            {lesson.topic}:{" "}
            <span className="text-gradient-brand">{lesson.famousQuestion}</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed opacity-80 sm:text-lg">
            {lesson.problemStatement}
          </p>
        </div>

        {/* Complexity Summary Row */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="glass-card rounded-2xl border border-white/10 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <Clock className="h-4 w-4" />
              Time Complexity
            </div>
            <div className="mt-2 font-mono text-2xl font-bold">
              {lesson.timeComplexity}
            </div>
          </div>

          <div className="glass-card rounded-2xl border border-white/10 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
              <Cpu className="h-4 w-4" />
              Space Complexity
            </div>
            <div className="mt-2 font-mono text-2xl font-bold">
              {lesson.spaceComplexity}
            </div>
          </div>

          <div className="glass-card rounded-2xl border border-white/10 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <Layers className="h-4 w-4" />
              Core Pattern
            </div>
            <div className="mt-2 text-lg font-bold">{lesson.pattern}</div>
          </div>
        </div>

        {/* Dedicated Interactive 2D Player */}
        <div className="mt-10">
          <VisualAcademyPlayer
            initialSlug={lesson.slug}
            showDetailLink={false}
          />
        </div>

        {/* Step-by-Step Trace Notes & Intuition */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl border border-white/10 p-6 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400">
              <BookOpen className="h-4 w-4" />
              2D Visual Execution Breakdown
            </div>
            <div className="mt-5 space-y-4">
              {lesson.steps.map((step, idx) => (
                <div
                  key={step.label}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
                >
                  <div className="text-sm font-bold text-amber-300">
                    {idx + 1}. {step.label}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed opacity-80">
                    {step.traceNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl border border-white/10 p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
              <Lightbulb className="h-4 w-4" />
              Interview Intuition &amp; SEO Key Concepts
            </div>
            <p className="mt-4 text-sm leading-relaxed opacity-85">
              {lesson.hint}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {lesson.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs opacity-75"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Interview Edge Cases & Follow-Up Question */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl border border-white/10 p-6 lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400">
              <ShieldAlert className="h-4 w-4" />
              Edge Cases Interviewers Check
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed opacity-85">
              {lesson.edgeCases.map((edge) => (
                <li key={edge} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{edge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-2xl border border-white/10 p-6 lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
              <HelpCircle className="h-4 w-4" />
              Common Interviewer Follow-Up
            </div>
            <h3 className="mt-4 text-base font-bold">{lesson.followUp.question}</h3>
            <p className="mt-2.5 text-sm leading-relaxed opacity-85">
              {lesson.followUp.answer}
            </p>
          </div>
        </div>

        {/* Prev / Next Topic Navigation */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          {prevLesson ? (
            <Link
              href={`/academy/${prevLesson.slug}`}
              className="glass-card group flex items-center gap-3 rounded-2xl border border-white/10 px-5 py-4 transition hover:border-blue-400/40"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-blue-400 transition group-hover:-translate-x-1" />
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-60">
                  Previous Topic
                </div>
                <div className="text-sm font-bold">
                  {prevLesson.topic} — {prevLesson.famousQuestion}
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextLesson && (
            <Link
              href={`/academy/${nextLesson.slug}`}
              className="glass-card group flex items-center justify-end gap-3 rounded-2xl border border-white/10 px-5 py-4 text-right transition hover:border-amber-400/40"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-60">
                  Next Topic
                </div>
                <div className="text-sm font-bold">
                  {nextLesson.topic} — {nextLesson.famousQuestion}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-amber-400 transition group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
