"use client";

import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to night mode"}
      title={isDark ? "Switch to light mode" : "Switch to night mode"}
      className={cn(
        "relative flex h-8 w-16 items-center rounded-full border p-1 transition-all duration-300",
        isDark
          ? "border-indigo-400/30 bg-gradient-to-r from-[#0F172A] via-[#131C3A] to-[#1E1B4B] shadow-[inset_0_1px_6px_rgba(0,0,0,0.8)]"
          : "border-sky-300 bg-gradient-to-r from-sky-200 via-blue-100 to-amber-100 shadow-[inset_0_1px_4px_rgba(14,165,233,0.25)]"
      )}
    >
      {/* Twinkling stars in night mode */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-2.5 top-2 h-1 w-1 rounded-full bg-white/80 transition-opacity duration-300",
          isDark ? "opacity-90" : "opacity-0"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-5 bottom-2 h-0.5 w-0.5 rounded-full bg-cyan-200 transition-opacity duration-300",
          isDark ? "opacity-80" : "opacity-0"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-6 top-2.5 h-0.5 w-0.5 rounded-full bg-indigo-200 transition-opacity duration-300",
          isDark ? "opacity-75" : "opacity-0"
        )}
      />

      {/* Sliding Moon / Sun Thumb */}
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 450, damping: 30 }}
        className={cn(
          "relative z-10 flex h-6 w-6 items-center justify-center rounded-full shadow-md",
          isDark
            ? "ml-auto bg-gradient-to-br from-indigo-400 to-blue-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.75)]"
            : "mr-auto bg-gradient-to-br from-amber-300 to-orange-400 text-amber-950 shadow-[0_0_12px_rgba(251,191,36,0.7)]"
        )}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 fill-current" />
        ) : (
          <Sun className="h-3.5 w-3.5" />
        )}
      </motion.span>
    </button>
  );
}
