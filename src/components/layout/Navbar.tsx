"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  ChevronDown,
  Cloud,
  Cpu,
  CreditCard,
  GraduationCap,
  Layers,
  Menu,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { SilanLogo } from "@/components/ui/SilanLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

interface DropdownItem {
  label: string;
  desc: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const COMPANY_MENU: DropdownItem[] = [
  {
    label: "About Silan",
    desc: "Founded Aug 2020 · Bhubaneswar HQ",
    href: "/about",
    icon: Building2,
  },
  {
    label: "Leadership & Governance",
    desc: "Directors, engineering culture & CIN",
    href: "/about#leadership",
    icon: Users,
  },
  {
    label: "Clients & Partners",
    desc: "Enterprise engagements & university network",
    href: "/clients",
    icon: Briefcase,
  },
];

const SERVICES_MENU: DropdownItem[] = [
  {
    label: "Fintech & Payment Rails",
    desc: "Pay-in, payout, POS bridges & ACID ledgers",
    href: "/solutions#fintech",
    icon: CreditCard,
  },
  {
    label: "Agentic AI & RAG",
    desc: "LangGraph multi-agent workflows & private RAG",
    href: "/solutions#agentic-ai",
    icon: Bot,
  },
  {
    label: "Enterprise Software",
    desc: "Java Spring Boot microservices & Next.js apps",
    href: "/solutions#enterprise",
    icon: Layers,
  },
  {
    label: "Cloud & DevSecOps",
    desc: "Kubernetes, CI/CD, OWASP audits & 24/7 SLA",
    href: "/solutions#cloud",
    icon: Cloud,
  },
];

const PROJECTS_MENU: DropdownItem[] = [
  {
    label: "Case Studies",
    desc: "Production results across fintech & AI",
    href: "/work",
    icon: Briefcase,
  },
  {
    label: "Engineering Workbench",
    desc: "Interactive live domain architecture explorer",
    href: "/#workbench",
    icon: Cpu,
  },
  {
    label: "3-Layer System Stack",
    desc: "Interface, AI Engine & Backend orchestration",
    href: "/#architecture-stack",
    icon: ShieldCheck,
  },
];

const COURSES_MENU: DropdownItem[] = [
  {
    label: "Silan Academy",
    desc: "Java Full Stack, Agentic AI, Python & DSA",
    href: "/academy",
    icon: GraduationCap,
  },
  {
    label: "Applied Internships",
    desc: "Project-based industry cohorts & live repos",
    href: "/academy#internships",
    icon: BookOpen,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const renderDropdown = (
    keyName: string,
    label: string,
    items: DropdownItem[],
    activePath: boolean
  ) => (
    <div
      className="relative"
      onMouseEnter={() => setOpenMenu(keyName)}
    >
      <button
        type="button"
        onClick={() => setOpenMenu(openMenu === keyName ? null : keyName)}
        className={cn(
          "inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-normal transition-colors xl:px-3",
          openMenu === keyName || activePath
            ? "text-white"
            : "text-slate-300 hover:text-white"
        )}
      >
        {label}
        <ChevronDown
          className={cn(
            "h-3 w-3 text-slate-400 transition-transform duration-200",
            openMenu === keyName && "rotate-180 text-white"
          )}
        />
      </button>

      <AnimatePresence>
        {openMenu === keyName && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="glass-panel absolute left-0 top-full mt-2 w-72 rounded-xl p-2 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.85)]"
          >
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  onClick={() => setOpenMenu(null)}
                  className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-white/[0.06]"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">
                      {item.label}
                    </div>
                    <div className="text-xs text-slate-400">{item.desc}</div>
                  </div>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <header
      ref={navRef}
      onMouseLeave={() => setOpenMenu(null)}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.08] bg-[#090A0C]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="Silan Software Home" className="shrink-0">
          <SilanLogo />
        </Link>

        {/* Full CodeMate + Silan Navigation aligned cleanly right */}
        <div className="hidden items-center gap-3 lg:flex">
          <nav
            className="flex items-center gap-1 xl:gap-1.5"
            aria-label="Main Navigation"
          >
          {renderDropdown("company", "Company", COMPANY_MENU, pathname === "/about")}
          {renderDropdown("courses", "Courses", COURSES_MENU, pathname === "/academy")}
          {renderDropdown("projects", "Projects", PROJECTS_MENU, pathname === "/work")}
          {renderDropdown("services", "Services", SERVICES_MENU, pathname === "/solutions")}

          <Link
            href="/academy#internships"
            className="whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-normal text-slate-300 transition-colors hover:text-white xl:px-3"
          >
            Internship
          </Link>

          <Link
            href="/blog"
            className={cn(
              "whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-normal transition-colors xl:px-3",
              pathname === "/blog"
                ? "text-white"
                : "text-slate-300 hover:text-white"
            )}
          >
            Blog
          </Link>

          <Link
            href="/research"
            className={cn(
              "whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-normal transition-colors xl:px-3",
              pathname === "/research"
                ? "text-white"
                : "text-slate-300 hover:text-white"
            )}
          >
            Research
          </Link>

          <Link
            href="/clients"
            className={cn(
              "whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-normal transition-colors xl:px-3",
              pathname === "/clients"
                ? "text-white"
                : "text-slate-300 hover:text-white"
            )}
          >
            Clients
          </Link>
          </nav>

          {/* Right Controls: Starry Night Toggle + CodeMate White Contact Us Button */}
          <div className="flex shrink-0 items-center gap-3 pl-1">
            <ThemeToggle />
            <Link
              href="/contact"
              className="btn-contrast whitespace-nowrap rounded-md bg-white px-4 py-1.5 text-[14px] font-semibold text-[#090A0C] shadow-[0_0_20px_-6px_rgba(255,255,255,0.65)] transition-all hover:bg-slate-200"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-200 hover:bg-white/5"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0B0C10]/98 px-5 py-4 backdrop-blur-xl lg:hidden"
          >
            <nav className="grid grid-cols-2 gap-1.5">
              {[
                { href: "/about", label: "Company" },
                { href: "/solutions", label: "Services" },
                { href: "/work", label: "Projects" },
                { href: "/academy", label: "Courses" },
                { href: "/academy#internships", label: "Internship" },
                { href: "/blog", label: "Blog" },
                { href: "/research", label: "Research" },
                { href: "/clients", label: "Clients" },
              ].map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.05]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/contact"
              className="mt-3 block rounded-lg bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#090A0C]"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
