import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AbstractSvgCoverProps = {
  badge?: string;
  accentColor?: string;
  variant?: "card" | "modal" | "cert";
  className?: string;
  artClassName?: string;
  rightSlot?: ReactNode;
  centerSlot?: ReactNode;
};

/**
 * Theme-synchronized abstract geometric SVG cover (Black + Yellow editorial aesthetic).
 */
export function AbstractSvgCover({
  badge,
  accentColor = "var(--accent)",
  variant = "card",
  className,
  artClassName,
  rightSlot,
  centerSlot,
}: AbstractSvgCoverProps) {
  const isModal = variant === "modal" || variant === "cert";

  return (
    <div
      className={cn(
        "relative overflow-hidden border-b border-hairline bg-[var(--bg-elevated)]",
        centerSlot ? "flex items-center justify-center p-6" : "flex items-end justify-between p-4 sm:p-6",
        className,
      )}
    >
      <svg
        className={cn(
          "pointer-events-none absolute inset-0 h-full w-full",
          isModal ? "opacity-40" : "opacity-35 dark:opacity-30",
          artClassName,
        )}
        viewBox={isModal ? "0 0 640 220" : "0 0 360 160"}
        fill="none"
        aria-hidden="true"
      >
        {isModal ? (
          <>
            <circle
              cx="520"
              cy="40"
              r="140"
              fill={accentColor}
              fillOpacity="0.35"
            />
            <path
              d="M0 175 Q 200 70 420 155 T 640 90 V 220 H 0 Z"
              fill={accentColor}
              fillOpacity="0.24"
            />
            {variant === "cert" && (
              <rect
                x="44"
                y="34"
                width="552"
                height="152"
                rx="16"
                stroke="var(--accent)"
                strokeOpacity="0.4"
                strokeDasharray="6 6"
              />
            )}
          </>
        ) : (
          <>
            <circle
              cx="310"
              cy="25"
              r="95"
              fill={accentColor}
              fillOpacity="0.35"
            />
            <path
              d="M-20 130 Q 120 55 240 120 T 400 70 V 180 H -20 Z"
              fill={accentColor}
              fillOpacity="0.22"
            />
            <line
              x1="24"
              y1="28"
              x2="120"
              y2="28"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeDasharray="4 4"
            />
          </>
        )}
      </svg>

      {centerSlot ? (
        <div className="relative z-10">{centerSlot}</div>
      ) : (
        <>
          {badge && (
            <span className="relative z-10 rounded-md bg-[var(--accent)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-ink)]">
              {badge}
            </span>
          )}
          {rightSlot && <div className="relative z-10">{rightSlot}</div>}
        </>
      )}
    </div>
  );
}
