import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AmbientScreenGlow } from "@/components/ui/AmbientScreenGlow";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COMPANY_INFO } from "@/data/silan-data";

const SITE_URL = "https://www.silansoftware.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Silan Software — Agentic AI & Enterprise Software Systems",
    template: "%s | Silan Software",
  },
  description:
    "Silan Software Pvt. Ltd. is an Agentic AI and enterprise software company building LangGraph automation, Hospital Management, Asset Management, and Attendance platforms.",
  keywords: [
    "Silan Software",
    "Silan Software Pvt Ltd",
    "Agentic AI Company",
    "RAG Systems",
    "Hospital Management and Automation",
    "Asset Management Software",
    "Attendance Management Software",
    "Enterprise Software Development",
    "Software Company Bhubaneswar",
  ],
  authors: [{ name: COMPANY_INFO.legalName, url: SITE_URL }],
  creator: COMPANY_INFO.legalName,
  publisher: COMPANY_INFO.legalName,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon", type: "image/png", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/icon", type: "image/png" }],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Silan Software",
    title: "Silan Software — Agentic AI & Enterprise Software Systems",
    description:
      "Autonomous LangGraph Agentic AI workflows, Hospital Automation, Asset & Attendance suites, and custom full-stack software engineered by Silan Software.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Silan Software — Agentic AI & Enterprise Software Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Silan Software — Agentic AI & Enterprise Software Systems",
    description:
      "Autonomous LangGraph Agentic AI, Hospital Management, Asset & Attendance software suites engineered by Silan Software Pvt. Ltd.",
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY_INFO.legalName,
        alternateName: COMPANY_INFO.name,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.svg`,
        },
        foundingDate: "2020-08-28",
        email: COMPANY_INFO.emails.general,
        telephone: COMPANY_INFO.phones[0],
        sameAs: [COMPANY_INFO.social.linkedin, COMPANY_INFO.social.blog],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "2nd Floor, Plot No. 741, Jayadev Vihar (Opposite Bhagabati Temple), Nayapalli",
          addressLocality: "Bhubaneswar",
          addressRegion: "Odisha",
          postalCode: "751013",
          addressCountry: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Silan Software",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-[#090A0C] text-slate-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <ThemeProvider>
          <SmoothScrollProvider>
            <div className="relative flex min-h-screen flex-col">
              <ScrollProgressBar />
              <AmbientScreenGlow />
              <Navbar />
              <main className="relative z-10 flex-1">{children}</main>
              <Footer />
            </div>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
