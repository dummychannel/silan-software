import type { Metadata } from "next";
import { SolutionsExplorer } from "@/components/solutions/SolutionsExplorer";

export const metadata: Metadata = {
  title: "Services & Engineering Capabilities",
  description:
    "Explore Silan Software's engineering services across Agentic AI & Automation, Web Application Development, Mobile Apps, and Enterprise Applications.",
};

export default function SolutionsPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
            Engineering Services
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Production software engineered across four specialized services.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Silan Software operates as an Agentic AI and full-stack software
            engineering partner—bringing senior architecture, intelligent
            automation, and reliable cloud delivery to your roadmap.
          </p>
        </div>

        <SolutionsExplorer />
      </div>
    </div>
  );
}
