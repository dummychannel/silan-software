import { cn } from "@/lib/utils";

export function SilanLogo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="silan-grad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22D3EE" />
            <stop offset="0.5" stopColor="#3B82F6" />
            <stop offset="1" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="9"
          fill="#11131A"
          stroke="rgba(255,255,255,0.14)"
        />
        <path
          d="M11 13.5C11 11.567 12.567 10 14.5 10H24.5L21.5 14.5H15.2C14.8134 14.5 14.5 14.8134 14.5 15.2C14.5 15.5866 14.8134 15.9 15.2 15.9H21.5C23.433 15.9 25 17.467 25 19.4V22.5C25 24.433 23.433 26 21.5 26H11.5L14.5 21.5H20.8C21.1866 21.5 21.5 21.1866 21.5 20.8C21.5 20.4134 21.1866 20.1 20.8 20.1H14.5C12.567 20.1 11 18.533 11 16.6V13.5Z"
          fill="url(#silan-grad)"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-tight text-white">
          Silan<span className="text-blue-400">.</span>
        </span>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-slate-400">
          Software
        </span>
      </div>
    </div>
  );
}
