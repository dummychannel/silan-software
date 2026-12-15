"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { COMPANY_INFO } from "@/data/silan-data";
import { cn } from "@/lib/utils";

const SCOPE_OPTIONS = [
  "Agentic AI & RAG",
  "Hospital Management & Automation",
  "Asset Management",
  "Attendance Management",
  "Custom Software / SaaS",
  "Internship / Academy",
];

function ContactFormContent() {
  const searchParams = useSearchParams();
  const [selectedScope, setSelectedScope] = useState(SCOPE_OPTIONS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const scopeParam = searchParams.get("scope");
    const modelParam = searchParams.get("model");
    if (scopeParam) {
      const matched = SCOPE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(scopeParam.toLowerCase().split(" ")[0])
      );
      if (matched) setSelectedScope(matched);
    }
    if (modelParam && !brief) {
      setBrief(`Interested in: ${modelParam} engagement.\n`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-transparent pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            Start a Project
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s architect your system.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Share your technical goals, timeline, or integration requirements.
            Our engineering directors respond with a concrete architecture
            discovery call.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-start space-y-4 py-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Project brief prepared for Silan Engineering
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Thank you,{" "}
                  <span className="font-semibold text-white">{name}</span>. Your
                  inquiry for{" "}
                  <span className="text-cyan-300">{selectedScope}</span> is
                  ready. Send it directly via your mail client or reach us at{" "}
                  <a
                    href={`mailto:${COMPANY_INFO.emails.general}`}
                    className="text-blue-400 underline"
                  >
                    {COMPANY_INFO.emails.general}
                  </a>
                  .
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`mailto:${COMPANY_INFO.emails.general}?subject=${encodeURIComponent(
                      `[${selectedScope}] Architecture Inquiry from ${name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nCompany: ${company || "N/A"}\nEmail: ${email}\nScope: ${selectedScope}\n\nBrief:\n${brief}`
                    )}`}
                    className="btn-contrast inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#090A0C]"
                  >
                    <Mail className="h-4 w-4" />
                    Open in Email Client
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setBrief("");
                    }}
                    className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-slate-400">
                    Focus Area
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SCOPE_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedScope(option)}
                        className={cn(
                          "rounded-xl border px-3.5 py-2 text-xs font-medium transition-all",
                          selectedScope === option
                            ? "border-blue-400/50 bg-blue-500/20 text-white"
                            : "border-white/[0.08] bg-[#0B0C10] text-slate-400 hover:border-white/20 hover:text-white"
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ananya Mohanty"
                      className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ananya@company.com"
                      className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization name"
                    className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block text-xs font-medium text-slate-300"
                  >
                    System Requirements &amp; Timeline *
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Tell us about your platform goals, current stack, expected scale, or target launch window..."
                    className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-contrast inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#090A0C] shadow-[0_0_28px_-4px_rgba(249,115,22,0.5)] transition-all hover:bg-orange-50 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  Submit Architecture Brief
                </button>
              </form>
            )}
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-blue-400">
                <MapPin className="h-4 w-4" />
                Engineering Headquarters
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {COMPANY_INFO.legalName}
                <br />
                {COMPANY_INFO.address}
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
                <Mail className="h-4 w-4" />
                Direct Desks
              </div>
              <div className="mt-3 space-y-2 text-sm">
                <div>
                  <span className="text-slate-400">Project &amp; Enterprise: </span>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.general}`}
                    className="text-white transition-colors hover:text-blue-400"
                  >
                    {COMPANY_INFO.emails.general}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400">Talent &amp; HR: </span>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.careers}`}
                    className="text-white transition-colors hover:text-blue-400"
                  >
                    {COMPANY_INFO.emails.careers}
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
                <Phone className="h-4 w-4" />
                Telephone
              </div>
              <div className="mt-3 space-y-1 font-mono text-sm text-slate-200">
                {COMPANY_INFO.phones.map((phone) => (
                  <div key={phone}>{phone}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#090A0C] pt-36 text-center font-mono text-xs text-slate-400">
          Loading inquiry workbench...
        </div>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}
