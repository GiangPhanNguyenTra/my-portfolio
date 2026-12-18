"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { editorialEase } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: editorialEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
