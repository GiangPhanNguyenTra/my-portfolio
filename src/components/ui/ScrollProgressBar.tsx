"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Top 3px scroll-linked progress indicator using GPU-composited scaleX.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-soft)] pointer-events-none"
    />
  );
}
