import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import { PRODUCTS_DATA } from "@/data/silan-data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "Products — Hospital, Asset & Attendance Management",
  description:
    "Explore Silan Software's flagship enterprise products: Hospital Management & Automation, Asset Management, and Attendance Management.",
};

export default function ProductsPage() {
  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-300">
            Silan Product Suite
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Enterprise platforms engineered for autonomous operations.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Ready-to-deploy vertical software suites combining resilient Java &amp;
            Next.js foundations with embedded Agentic AI automation.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PRODUCTS_DATA.map((product) => (
            <SpotlightCard key={product.slug} className="p-0">
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-amber-400/80 via-blue-500/80 to-cyan-400/80"
              />
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="inline-block rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] tracking-widest text-cyan-300">
                    {product.badge}
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-bold text-white">
                    {product.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {product.description}
                  </p>

                  {/* Mini Flow */}
                  <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#08090C] p-3.5">
                    <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                      <Cpu className="h-3 w-3 text-blue-400" />
                      WORKFLOW TOPOLOGY
                    </div>
                    <div className="space-y-1.5">
                      {product.flowNodes.map((n) => (
                        <div
                          key={n.title}
                          className="flex items-center justify-between rounded bg-[#11141D] px-2.5 py-1.5 text-xs"
                        >
                          <span className="font-medium text-white">
                            {n.title}
                          </span>
                          <span className="font-mono text-[10px] text-cyan-300">
                            {n.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {product.modules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-start gap-2 text-xs text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-white/[0.08] pt-5">
                  <Link
                    href={product.href}
                    className="btn-contrast inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#090A0C] hover:bg-amber-50"
                  >
                    Open Product Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </div>
  );
}
