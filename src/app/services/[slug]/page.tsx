import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import { SERVICES_DATA } from "@/data/silan-data";

export function generateStaticParams() {
  return SERVICES_DATA.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          href="/solutions"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Engineering Services
        </Link>

        <div className="mt-6 max-w-3xl">
          <span className="inline-block rounded-md border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-300">
            {service.badge}
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {service.description}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {service.metrics.map((m) => (
            <div key={m.label} className="glass-card rounded-2xl p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {m.label}
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-cyan-300">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        <div className="lightsaber-frame mt-12 p-[1.5px]">
          <div
            aria-hidden="true"
            className="lightsaber-border-mask pointer-events-none absolute inset-0 rounded-[20px] opacity-85"
          />
          <div className="relative z-10 grid gap-8 rounded-[19px] bg-[#0B0C10] p-7 lg:grid-cols-12 lg:p-10">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-white">
                Engineering Deliverables
              </h2>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-xl border border-white/[0.08] bg-[#07080B] p-5">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <Cpu className="h-4 w-4" />
                  REFERENCE ARCHITECTURE TOPOLOGY
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  {service.topology.map((node, idx) => (
                    <div
                      key={node.name}
                      className="rounded-lg border border-white/[0.07] bg-[#11131B] p-3"
                    >
                      <div className="font-mono text-[10px] text-amber-300">
                        0{idx + 1}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-white">
                        {node.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-cyan-300">
                        {node.tech}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-[#141720] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Link
            href={`/contact?scope=${encodeURIComponent(service.title)}`}
            className="btn-contrast inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#090A0C]"
          >
            Scope {service.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
