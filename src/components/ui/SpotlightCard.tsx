"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { useSpotlightHandlers } from "@/hooks/useSpotlight";
import { cn } from "@/lib/utils";

type SpotlightCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

/**
 * Editorial surface card enhanced with pointer-tracked radial gold spotlight.
 */
export function SpotlightCard({
  children,
  className,
  onPointerMove,
  onPointerLeave,
  ...props
}: SpotlightCardProps) {
  const handlers = useSpotlightHandlers();

  return (
    <div
      {...props}
      onPointerMove={(e) => {
        handlers.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        handlers.onPointerLeave(e);
        onPointerLeave?.(e);
      }}
      className={cn("surface-card spotlight-card", className)}
    >
      {children}
    </div>
  );
}
