import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { PRODUCTS_DATA } from "@/data/silan-data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function generateStaticParams() {
  return PRODUCTS_DATA.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS_DATA.find((p) => p.slug === slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS_DATA.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Silan Products
        </Link>

        <div className="mt-6 max-w-3xl">
          <span className="inline-block rounded-md border border-amber-400/25 bg-amber-500/10 px-3 py-1 font-mono text-[11px] text-amber-300">
            {product.badge}
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {product.description}
          </p>
        </div>

        {/* Key Metrics */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {product.metrics.map((metric) => (
            <div key={metric.label} className="glass-card rounded-2xl p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {metric.label}
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-cyan-300">
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        {/* Lightsaber Architecture Breakdown */}
        <div className="lightsaber-frame mt-12 p-[1.5px]">
          <div
            aria-hidden="true"
            className="lightsaber-border-mask pointer-events-none absolute inset-0 rounded-[20px] opacity-85"
          />
          <div className="relative z-10 grid gap-8 rounded-[19px] bg-[#0B0C10] p-7 lg:grid-cols-12 lg:p-10">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-white">
                Core Platform Modules
              </h2>
              <ul className="space-y-3">
                {product.modules.map((mod) => (
                  <li
                    key={mod}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Production Stack
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-[#141720] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <SpotlightCard className="p-5">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <Bot className="h-4 w-4" />
                  EMBEDDED AGENTIC AI CAPABILITIES
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  {product.aiCapabilities.map((ai) => (
                    <li key={ai} className="flex items-start gap-2">
                      <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <span>{ai}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>

              <div className="rounded-xl border border-white/[0.08] bg-[#07080B] p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Execution Flow
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {product.flowNodes.map((n, idx) => (
                    <div
                      key={n.title}
                      className="rounded-lg border border-white/[0.07] bg-[#11131B] p-3"
                    >
                      <div className="font-mono text-[10px] text-amber-300">
                        0{idx + 1}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-white">
                        {n.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-cyan-300">
                        {n.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Link
            href={`/contact?scope=${encodeURIComponent(product.name)}`}
            className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#090A0C] shadow-[0_0_28px_rgba(245,158,11,0.45)]"
          >
            Request Live Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:border-blue-400/50"
          >
            Compare All Products
          </Link>
        </div>
      </div>
    </div>
  );
}
