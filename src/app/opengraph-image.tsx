import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Silan Software — Enterprise Software, Agentic AI & Fintech Systems";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#08090C",
          color: "#FFFFFF",
          position: "relative",
        }}
      >
        {/* Top Row: Brand & Domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 14,
                background: "#11131A",
                border: "1.5px solid rgba(96, 165, 250, 0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                <defs>
                  <linearGradient id="og" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#F59E0B" />
                    <stop offset="0.5" stopColor="#3B82F6" />
                    <stop offset="1" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>
                <path
                  d="M11 13.5C11 11.567 12.567 10 14.5 10H24.5L21.5 14.5H15.2C14.8134 14.5 14.5 14.8134 14.5 15.2C14.5 15.5866 14.8134 15.9 15.2 15.9H21.5C23.433 15.9 25 17.467 25 19.4V22.5C25 24.433 23.433 26 21.5 26H11.5L14.5 21.5H20.8C21.1866 21.5 21.5 21.1866 21.5 20.8C21.5 20.4134 21.1866 20.1 20.8 20.1H14.5C12.567 20.1 11 18.533 11 16.6V13.5Z"
                  fill="url(#og)"
                />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>
                Silan Software
              </span>
              <span style={{ fontSize: 15, color: "#94A3B8" }}>
                silansoftware.com
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              background: "rgba(59, 130, 246, 0.14)",
              border: "1px solid rgba(59, 130, 246, 0.4)",
              color: "#93C5FD",
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            ENTERPRISE SYSTEMS
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -2,
              color: "#FFFFFF",
            }}
          >
            Enterprise Software for Intelligent Systems.
          </div>
          <div style={{ fontSize: 26, color: "#CBD5E1", lineHeight: 1.4 }}>
            Custom Java &amp; Next.js Platforms · LangGraph Agentic AI · Fintech
            Payment Rails
          </div>
        </div>

        {/* Bottom Accent Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: 24,
            fontSize: 18,
            color: "#94A3B8",
          }}
        >
          <span>Silan Software Pvt. Ltd. · Bhubaneswar, India</span>
          <span style={{ color: "#FCD34D" }}>99.98% Target SLA</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
