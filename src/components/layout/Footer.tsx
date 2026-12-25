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
              {COMPANY_INFO.legalName} is an Agentic AI and enterprise software
              company building autonomous workflows, healthcare automation, and
              cloud platforms from Bhubaneswar.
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
                  className="transition-colors hover:text-white"
                >
                  {COMPANY_INFO.emails.general}
                </a>
                <span className="text-slate-600">·</span>
                <a
                  href={`mailto:${COMPANY_INFO.emails.careers}`}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY_INFO.emails.careers}
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-200">
                Products &amp; Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/products/hospital-management"
                    className="transition-colors hover:text-white"
                  >
                    Hospital Management
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/asset-management"
                    className="transition-colors hover:text-white"
                  >
                    Asset Management
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/attendance-management"
                    className="transition-colors hover:text-white"
                  >
                    Attendance Management
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/agentic-ai-automation"
                    className="transition-colors hover:text-white"
                  >
                    Agentic AI &amp; Automation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions"
                    className="transition-colors hover:text-white"
                  >
                    All Services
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
                  <Link href="/about" className="transition-colors hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="transition-colors hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/internship" className="transition-colors hover:text-white">
                    Internship
                  </Link>
                </li>
                <li>
                  <a
                    href="https://silansoftware.tech/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    Academy
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-white">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-200">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={COMPANY_INFO.social.blog}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    Blog
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.general}`}
                    className="transition-colors hover:text-white"
                  >
                    Architecture Desk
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
