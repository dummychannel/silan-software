"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function AmbientScreenGlow() {
  const { scrollYProgress } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);

  const goldY = useTransform(scrollYProgress, [0, 1], ["-6%", "18%"]);
  const blueY = useTransform(scrollYProgress, [0, 1], ["8%", "-14%"]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.setProperty("--cursor-x", `${currentX}px`);
      el.style.setProperty("--cursor-y", `${currentY}px`);
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-300"
    >
      {/* Interactive Cursor-Tracking Dual-Tone Spotlight (Gold + Blue) */}
      <div
        className="absolute inset-0 opacity-100 dark:opacity-100"
        style={{
          background:
            "radial-gradient(520px circle at var(--cursor-x, 50%) var(--cursor-y, 35%), rgba(59, 130, 246, 0.14), rgba(245, 158, 11, 0.06) 42%, transparent 72%)",
        }}
      />

      {/* Top-Left / Mid-Left Golden-Amber Glow */}
      <motion.div
        style={{ y: goldY }}
        className="absolute -left-40 top-[18%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.16)_0%,rgba(249,115,22,0.07)_42%,transparent_72%)] blur-3xl dark:opacity-100 opacity-55"
      />

      {/* Bottom-Left Electric Blue Mist */}
      <div className="absolute -bottom-36 -left-28 h-[520px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.22)_0%,rgba(59,130,246,0.09)_45%,transparent_72%)] blur-3xl dark:opacity-100 opacity-45" />

      {/* Mid-Right / Top-Right Electric Blue + Cyan Glow */}
      <motion.div
        style={{ y: blueY }}
        className="absolute -right-40 top-[12%] h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18)_0%,rgba(34,211,238,0.07)_42%,transparent_72%)] blur-3xl dark:opacity-100 opacity-45"
      />

      {/* Bottom-Right Subtle Golden Horizon Wash */}
      <div className="absolute -bottom-40 -right-24 h-[480px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.14)_0%,rgba(245,158,11,0.05)_45%,transparent_72%)] blur-3xl dark:opacity-100 opacity-40" />
    </div>
  );
}
