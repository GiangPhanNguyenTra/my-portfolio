import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  rightSlot,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10",
        className,
      )}
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-muted max-w-xl mt-2 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
