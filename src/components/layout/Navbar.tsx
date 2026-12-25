"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Box,
  Briefcase,
  Building2,
  ChevronDown,
  Clock,
  Globe,
  Layers,
  Mail,
  Menu,
  Smartphone,
  X,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/silan-data";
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
    label: "About Us",
    desc: "Agentic AI & autonomous software company",
    href: "/about",
    icon: Building2,
  },
  {
    label: "Careers",
    desc: "Open engineering & AI roles",
    href: "/careers",
    icon: Briefcase,
  },
  {
    label: "Contact",
    desc: "Book discovery or reach Bhubaneswar HQ",
    href: "/contact",
    icon: Mail,
  },
];

const PRODUCTS_MENU: DropdownItem[] = [
  {
    label: "Hospital Management & Automation",
    desc: "Clinical OPD/IPD, EMR, pharmacy & AI triage",
    href: "/products/hospital-management",
    icon: Activity,
  },
  {
    label: "Asset Management",
    desc: "QR lifecycle tracking, custody & audit trails",
    href: "/products/asset-management",
    icon: Box,
  },
  {
    label: "Attendance Management",
    desc: "Biometric, geo-fenced & automated shift rosters",
    href: "/products/attendance-management",
    icon: Clock,
  },
];

const SERVICES_MENU: DropdownItem[] = [
  {
    label: "Agentic AI & Automation",
    desc: "LangGraph multi-agent workflows & private RAG",
    href: "/services/agentic-ai-automation",
    icon: Bot,
  },
  {
    label: "Web Application Development",
    desc: "Next.js, TypeScript & high-craft SaaS portals",
    href: "/services/web-application-development",
    icon: Globe,
  },
  {
    label: "Mobile Application Development",
    desc: "iOS & Android apps with offline-first sync",
    href: "/services/mobile-application-development",
    icon: Smartphone,
  },
  {
    label: "Enterprise Application Development",
    desc: "Java Spring Boot microservices & cloud ops",
    href: "/services/enterprise-application-development",
    icon: Layers,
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
    hrefOverview: string,
    items: DropdownItem[],
    activePath: boolean
  ) => (
    <div
      className="relative"
      onMouseEnter={() => setOpenMenu(keyName)}
    >
      <div className="inline-flex items-center">
        <Link
          href={hrefOverview}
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
        </Link>
      </div>

      <AnimatePresence>
        {openMenu === keyName && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="glass-panel absolute left-0 top-full mt-2 w-80 rounded-xl p-2 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.85)]"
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

        {/* CodeMate-style Navigation: Company, Products, Services, Internship, Blog (external), Academy */}
        <div className="hidden items-center gap-3 lg:flex">
          <nav
            className="flex items-center gap-1 xl:gap-1.5"
            aria-label="Main Navigation"
          >
            {renderDropdown(
              "company",
              "Company",
              "/about",
              COMPANY_MENU,
              pathname === "/about" || pathname === "/careers"
            )}
            {renderDropdown(
              "products",
              "Products",
              "/products",
              PRODUCTS_MENU,
              pathname.startsWith("/products")
            )}
            {renderDropdown(
              "services",
              "Services",
              "/solutions",
              SERVICES_MENU,
              pathname === "/solutions" || pathname.startsWith("/services")
            )}

            <Link
              href="/internship"
              className={cn(
                "whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-normal transition-colors xl:px-3",
                pathname === "/internship"
                  ? "text-white"
                  : "text-slate-300 hover:text-white"
              )}
            >
              Internship
            </Link>

            <a
              href={COMPANY_INFO.social.blog}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-normal text-slate-300 transition-colors hover:text-white xl:px-3"
            >
              Blog
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </a>

            <a
              href="https://silansoftware.tech/"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-medium transition-colors xl:px-3",
                pathname === "/academy"
                  ? "text-cyan-300"
                  : "text-slate-200 hover:text-cyan-300"
              )}
            >
              Academy
              <ArrowUpRight className="h-3.5 w-3.5 text-cyan-400" />
            </a>
          </nav>

          {/* Right Controls: Starry Night Toggle + Contact Us */}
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
            aria-expanded={mobileOpen}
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
            className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/[0.08] bg-[#0B0C10]/98 px-5 py-4 backdrop-blur-xl lg:hidden"
          >
            <nav className="grid grid-cols-2 gap-1.5">
              <Link
                href="/about"
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.05]"
              >
                About Us
              </Link>
              <Link
                href="/careers"
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.05]"
              >
                Careers
              </Link>
              <Link
                href="/products"
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.05]"
              >
                Products
              </Link>
              <Link
                href="/solutions"
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.05]"
              >
                Services
              </Link>
              <Link
                href="/internship"
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.05]"
              >
                Internship
              </Link>
              <a
                href={COMPANY_INFO.social.blog}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.05]"
              >
                Blog
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://silansoftware.tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2.5 text-sm font-medium text-cyan-300 hover:bg-white/[0.05]"
              >
                Academy
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/work"
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.05]"
              >
                Deployments
              </Link>
            </nav>
            <Link
              href="/contact"
              className="btn-contrast mt-3 block rounded-lg bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#090A0C]"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
