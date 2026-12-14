"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";

function buildGearPath(teeth: number, outerR: number, innerR: number): string {
  const step = (Math.PI * 2) / teeth;
  const points: string[] = [];

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.78;

    const p0x = Math.cos(a0) * innerR;
    const p0y = Math.sin(a0) * innerR;
    const p1x = Math.cos(a1) * innerR;
    const p1y = Math.sin(a1) * innerR;
    const p2x = Math.cos(a2) * outerR;
    const p2y = Math.sin(a2) * outerR;
    const p3x = Math.cos(a3) * outerR;
    const p3y = Math.sin(a3) * outerR;
    const p4x = Math.cos(a4) * innerR;
    const p4y = Math.sin(a4) * innerR;

    points.push(
      `${i === 0 ? "M" : "L"} ${p0x.toFixed(2)} ${p0y.toFixed(2)}`,
      `L ${p1x.toFixed(2)} ${p1y.toFixed(2)}`,
      `L ${p2x.toFixed(2)} ${p2y.toFixed(2)}`,
      `L ${p3x.toFixed(2)} ${p3y.toFixed(2)}`,
      `L ${p4x.toFixed(2)} ${p4y.toFixed(2)}`
    );
  }
  points.push("Z");
  return points.join(" ");
}

function PrecisionGear({
  teeth,
  radius,
  holeRadius,
  strokeColor,
  fillColor,
}: {
  teeth: number;
  radius: number;
  holeRadius: number;
  strokeColor: string;
  fillColor: string;
}) {
  const innerR = radius * 0.84;
  const pathD = buildGearPath(teeth, radius, innerR);
  const spokeR = (innerR + holeRadius) * 0.5;
  const size = radius * 2 + 10;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`}
      aria-hidden="true"
    >
      <path
        d={pathD}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle
        cx="0"
        cy="0"
        r={innerR * 0.74}
        fill="none"
        stroke={strokeColor}
        strokeOpacity="0.45"
        strokeWidth="0.95"
        strokeDasharray="3.5 3.5"
      />
      <circle
        cx="0"
        cy="0"
        r={holeRadius}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.3"
      />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cxVal = (Math.cos(rad) * spokeR).toFixed(2);
        const cyVal = (Math.sin(rad) * spokeR).toFixed(2);
        const rVal = Math.max(1.8, radius * 0.06).toFixed(2);
        return (
          <circle
            key={deg}
            cx={cxVal}
            cy={cyVal}
            r={rVal}
            fill="none"
            stroke={strokeColor}
            strokeOpacity="0.5"
            strokeWidth="0.95"
          />
        );
      })}
    </svg>
  );
}

export function ScrollDrivenGears() {
  const mainRef = useRef<HTMLDivElement>(null);
  const pinionRef = useRef<HTMLDivElement>(null);
  const microRef = useRef<HTMLDivElement>(null);

  const targetAngleRef = useRef(0);
  const currentAngleRef = useRef(0);

  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (latest) => {
      // Directly map Lenis scroll position to gear rotation angle
      targetAngleRef.current = latest * 0.24;
    });
    return () => unsub();
  }, [scrollY]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const tick = () => {
      currentAngleRef.current +=
        (targetAngleRef.current - currentAngleRef.current) * 0.14;
      const angle = currentAngleRef.current;

      // Exact meshed tooth gear ratios: 18T -> 12T (-1.5x) -> 8T (+2.25x)
      if (mainRef.current) {
        mainRef.current.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      }
      if (pinionRef.current) {
        pinionRef.current.style.transform = `rotate(${(-angle * 1.5 + 12).toFixed(2)}deg)`;
      }
      if (microRef.current) {
        microRef.current.style.transform = `rotate(${(angle * 2.25).toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="relative hidden h-[126px] w-[196px] shrink-0 select-none sm:block"
    >
      {/* Master 18T Golden Gear */}
      <div ref={mainRef} className="absolute left-2 top-2">
        <PrecisionGear
          teeth={18}
          radius={50}
          holeRadius={15}
          strokeColor="rgba(245, 158, 11, 0.78)"
          fillColor="rgba(245, 158, 11, 0.08)"
        />
      </div>

      {/* Meshed 12T Electric-Blue Pinion */}
      <div ref={pinionRef} className="absolute left-[88px] top-[34px]">
        <PrecisionGear
          teeth={12}
          radius={34}
          holeRadius={10}
          strokeColor="rgba(59, 130, 246, 0.85)"
          fillColor="rgba(59, 130, 246, 0.09)"
        />
      </div>

      {/* Meshed 8T Cyan Micro Gear */}
      <div ref={microRef} className="absolute left-[138px] top-[6px]">
        <PrecisionGear
          teeth={8}
          radius={22}
          holeRadius={7}
          strokeColor="rgba(34, 211, 238, 0.88)"
          fillColor="rgba(34, 211, 238, 0.09)"
        />
      </div>
    </div>
  );
}
