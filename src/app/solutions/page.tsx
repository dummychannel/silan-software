import type { Metadata } from "next";
import { SolutionsExplorer } from "@/components/solutions/SolutionsExplorer";

export const metadata: Metadata = {
  title: "Solutions & Capabilities",
  description:
    "Explore Silan Software's engineering practices across Fintech Infrastructure, Agentic AI & RAG, Enterprise Java & Next.js systems, and Cloud DevSecOps.",
};

export default function SolutionsPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
            Engineering Practices
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Production software engineered across four specialized practices.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Silan Software operates as a dedicated engineering partner—bringing
            senior architecture, modern full-stack execution, and AI/fintech
            depth to your product roadmap.
          </p>
        </div>

        <SolutionsExplorer />
      </div>
    </div>
  );
}
