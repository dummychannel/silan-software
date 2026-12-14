import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 48,
  height: 48,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B0C10",
          borderRadius: 12,
          border: "1.5px solid rgba(96, 165, 250, 0.35)",
        }}
      >
        <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
          <defs>
            <linearGradient id="g" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F59E0B" />
              <stop offset="0.5" stopColor="#3B82F6" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <path
            d="M11 13.5C11 11.567 12.567 10 14.5 10H24.5L21.5 14.5H15.2C14.8134 14.5 14.5 14.8134 14.5 15.2C14.5 15.5866 14.8134 15.9 15.2 15.9H21.5C23.433 15.9 25 17.467 25 19.4V22.5C25 24.433 23.433 26 21.5 26H11.5L14.5 21.5H20.8C21.1866 21.5 21.5 21.1866 21.5 20.8C21.5 20.4134 21.1866 20.1 20.8 20.1H14.5C12.567 20.1 11 18.533 11 16.6V13.5Z"
            fill="url(#g)"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
