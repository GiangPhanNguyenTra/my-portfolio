"use client";

import type { PointerEvent } from "react";

/**
 * Updates CSS custom properties on the hovered element for GPU-friendly
 * radial spotlight tracking without triggering React state re-renders.
 */
export function useSpotlightHandlers() {
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    el.style.setProperty("--spot-opacity", "1");
  };

  const onPointerLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--spot-opacity", "0");
  };

  return { onPointerMove, onPointerLeave };
}
