"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useVelocity } from "framer-motion";

export function HeroOrbitalAircraft() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const craftRef = useRef<SVGGElement>(null);

  const [evading, setEvading] = useState(false);

  const scrollBoostRef = useRef(0);
  const pointerTiltRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const cursorSvgRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
  const evadeRef = useRef({ ox: 0, oy: 0, vx: 0, vy: 0, boost: 0 });

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  useEffect(() => {
    const unsub = scrollVelocity.on("change", (latest) => {
      scrollBoostRef.current = Math.min(Math.abs(latest) * 0.00002, 0.025);
    });
    return () => unsub();
  }, [scrollVelocity]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const onPointerMove = (e: PointerEvent) => {
      const svgEl = svgRef.current;
      const containerEl = containerRef.current;
      if (!svgEl || !containerEl) return;

      const cRect = containerEl.getBoundingClientRect();
      if (e.clientY >= cRect.top && e.clientY <= cRect.bottom) {
        pointerTiltRef.current.targetX =
          (e.clientX / window.innerWidth - 0.5) * 12;
        pointerTiltRef.current.targetY =
          ((e.clientY - cRect.top) / cRect.height - 0.5) * 8;

        const sRect = svgEl.getBoundingClientRect();
        if (sRect.width > 0 && sRect.height > 0) {
          cursorSvgRef.current = {
            x: ((e.clientX - sRect.left) / sRect.width) * 1000,
            y: ((e.clientY - sRect.top) / sRect.height) * 520,
            active: true,
          };
        }
      } else {
        cursorSvgRef.current.active = false;
      }
    };

    const onPointerLeaveWindow = () => {
      cursorSvgRef.current.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeaveWindow);

    let theta = -0.55;
    let speed = 0.0044;
    let rafId = 0;
    let lastEvadingUi = false;

    const cx = 500;
    const cy = 270;
    const rx = 420;
    const ry = 175;
    const tiltRad = (-8 * Math.PI) / 180;
    const cosT = Math.cos(tiltRad);
    const sinT = Math.sin(tiltRad);

    const tick = () => {
      scrollBoostRef.current *= 0.92;

      // Base orbital point
      const ex0 = rx * Math.cos(theta);
      const ey0 = ry * Math.sin(theta);
      const baseX = cx + ex0 * cosT - ey0 * sinT;
      const baseY = cy + ex0 * sinT + ey0 * cosT;

      const ev = evadeRef.current;
      const curX = baseX + ev.ox;
      const curY = baseY + ev.oy;

      // Check cursor proximity so the aircraft runs away before & during hover
      let isNear = false;
      if (cursorSvgRef.current.active) {
        const distX = curX - cursorSvgRef.current.x;
        const distY = curY - cursorSvgRef.current.y;
        const dist = Math.hypot(distX, distY);
        const fleeRadius = 115;

        if (dist < fleeRadius) {
          isNear = true;
          const safeDist = Math.max(dist, 8);
          const strength = ((fleeRadius - dist) / fleeRadius) * 5.4;
          // Push away from cursor + burst forward along orbit
          ev.vx += (distX / safeDist) * strength;
          ev.vy += (distY / safeDist) * strength;
          ev.boost = Math.min(ev.boost + 0.006, 0.032);
        }
      }

      if (isNear !== lastEvadingUi) {
        lastEvadingUi = isNear;
        setEvading(isNear);
      }

      // Spring back toward orbital path when cursor leaves
      ev.vx += -ev.ox * 0.045;
      ev.vy += -ev.oy * 0.045;
      ev.vx *= 0.84;
      ev.vy *= 0.84;
      ev.ox = Math.max(-130, Math.min(130, ev.ox + ev.vx));
      ev.oy = Math.max(-95, Math.min(95, ev.oy + ev.vy));
      ev.boost *= 0.93;

      const targetSpeed = 0.0044 + scrollBoostRef.current + ev.boost;
      speed += (targetSpeed - speed) * 0.1;
      theta = (theta + speed) % (Math.PI * 2);

      // Update 3D perspective tilt of orbit
      const pTilt = pointerTiltRef.current;
      pTilt.x += (pTilt.targetX - pTilt.x) * 0.06;
      pTilt.y += (pTilt.targetY - pTilt.y) * 0.06;

      if (svgRef.current) {
        svgRef.current.style.transform = `perspective(900px) rotateY(${(pTilt.x * 0.4).toFixed(2)}deg) rotateX(${(-pTilt.y * 0.4).toFixed(2)}deg)`;
      }

      const ex = rx * Math.cos(theta);
      const ey = ry * Math.sin(theta);
      const nextX = cx + ex * cosT - ey * sinT + ev.ox;
      const nextY = cy + ex * sinT + ey * cosT + ev.oy;

      // Tangent velocity + evasive velocity so the nose points away as it flees
      const dex = -rx * Math.sin(theta) * speed * 12;
      const dey = ry * Math.cos(theta) * speed * 12;
      const orbDx = dex * cosT - dey * sinT;
      const orbDy = dex * sinT + dey * cosT;
      const headingDeg =
        (Math.atan2(orbDy + ev.vy * 3.5, orbDx + ev.vx * 3.5) * 180) / Math.PI;

      const depth = (Math.sin(theta) + 1) / 2;
      const scale = (0.85 + depth * 0.35) * (isNear ? 1.12 : 1);
      const opacity = isNear ? 0.94 : 0.34 + depth * 0.44;

      if (craftRef.current) {
        craftRef.current.setAttribute(
          "transform",
          `translate(${nextX.toFixed(2)} ${nextY.toFixed(2)}) rotate(${headingDeg.toFixed(2)}) scale(${scale.toFixed(3)})`
        );
        craftRef.current.style.opacity = opacity.toFixed(3);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeaveWindow);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1000 520"
        className="h-[520px] w-full max-w-[1060px] overflow-visible will-change-transform"
        fill="none"
      >
        <defs>
          <linearGradient
            id="flight-orbit-grad"
            x1="0"
            y1="0"
            x2="1000"
            y2="520"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.44" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.48" />
          </linearGradient>
          <linearGradient
            id="jet-stroke"
            x1="-28"
            y1="0"
            x2="30"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="1" />
          </linearGradient>
          <linearGradient
            id="jet-fill"
            x1="-24"
            y1="-20"
            x2="28"
            y2="20"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.16)" />
            <stop offset="100%" stopColor="rgba(245, 158, 11, 0.1)" />
          </linearGradient>
          <linearGradient
            id="contrail-grad"
            x1="-140"
            y1="0"
            x2="-16"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="65%" stopColor="#22D3EE" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Subtle Dashed Orbital Flight Path */}
        <ellipse
          cx="500"
          cy="270"
          rx="420"
          ry="175"
          transform="rotate(-8 500 270)"
          stroke="url(#flight-orbit-grad)"
          strokeWidth={evading ? "1.45" : "1.15"}
          strokeDasharray="6 8"
          className="opacity-45 transition-all duration-300 dark:opacity-55"
        />

        {/* Cursor-Evading Transparent Blueprint Aircraft */}
        <g
          ref={craftRef}
          transform="translate(857 170) rotate(125) scale(1)"
          style={{ opacity: 0.6 }}
        >
          {/* Contrail */}
          <line
            x1={evading ? "-138" : "-90"}
            y1="0"
            x2="-16"
            y2="0"
            stroke="url(#contrail-grad)"
            strokeWidth={evading ? "2.6" : "1.6"}
            strokeLinecap="round"
          />
          {/* Main Delta Airframe */}
          <path
            d="M28 0L-18 -20L-10 0L-18 20L28 0Z"
            fill="url(#jet-fill)"
            stroke="url(#jet-stroke)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Center Fuselage Spine */}
          <line
            x1="-10"
            y1="0"
            x2="26"
            y2="0"
            stroke="url(#jet-stroke)"
            strokeWidth="1.1"
            strokeOpacity="0.85"
          />
          {/* Cockpit Canopy */}
          <path
            d="M4 -3L17 0L4 3L1 0L4 -3Z"
            fill="rgba(34, 211, 238, 0.28)"
            stroke="#67E8F9"
            strokeWidth="0.95"
          />
          {/* Tail Stabilizers */}
          <path
            d="M-14 -11L-22 -15L-16 -6M-14 11L-22 15L-16 6"
            stroke="url(#jet-stroke)"
            strokeWidth="1"
            strokeOpacity="0.75"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
