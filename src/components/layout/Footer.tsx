import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/silan-data";
import { SilanLogo } from "@/components/ui/SilanLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#07080A] text-slate-400">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <SilanLogo />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {COMPANY_INFO.legalName} engineers mission-critical software platforms,
              Agentic AI workflows, and high-throughput fintech systems from Bhubaneswar
              for global teams.
            </p>
            <div className="space-y-2 pt-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                <span>{COMPANY_INFO.phones.join("  ·  ")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                <a
                  href={`mailto:${COMPANY_INFO.emails.general}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.emails.general}
                </a>
                <span className="text-slate-600">·</span>
                <a
                  href={`mailto:${COMPANY_INFO.emails.careers}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.emails.careers}
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-200">
                Engineering
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/solutions#fintech" className="hover:text-white transition-colors">
                    Fintech & Payment Rails
                  </Link>
                </li>
                <li>
                  <Link href="/solutions#agentic-ai" className="hover:text-white transition-colors">
                    Agentic AI & RAG
                  </Link>
                </li>
                <li>
                  <Link href="/solutions#enterprise" className="hover:text-white transition-colors">
                    Custom Enterprise Apps
                  </Link>
                </li>
                <li>
                  <Link href="/solutions#cloud" className="hover:text-white transition-colors">
                    Cloud & DevSecOps
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-200">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/work" className="hover:text-white transition-colors">
                    Case Studies &amp; Projects
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About Silan
                  </Link>
                </li>
                <li>
                  <Link href="/clients" className="hover:text-white transition-colors">
                    Clients &amp; Partners
                  </Link>
                </li>
                <li>
                  <Link href="/research" className="hover:text-white transition-colors">
                    Research &amp; AI Lab
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors">
                    Engineering Blog
                  </Link>
                </li>
                <li>
                  <Link href="/academy" className="hover:text-white transition-colors">
                    Academy &amp; Internships
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-200">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={COMPANY_INFO.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.general}`}
                    className="hover:text-white transition-colors"
                  >
                    Architecture Desk
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.careers}`}
                    className="hover:text-white transition-colors"
                  >
                    Careers & Hiring
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            CIN: {COMPANY_INFO.cin} · Inc. {COMPANY_INFO.founded}
          </p>
        </div>
      </div>
    </footer>
  );
}
