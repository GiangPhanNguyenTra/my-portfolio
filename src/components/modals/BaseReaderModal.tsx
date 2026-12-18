"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { editorialEase } from "@/lib/utils";

type BaseReaderModalProps = {
  isOpen: boolean;
  onClose: () => void;
  closeLabel?: string;
  cover?: ReactNode;
  meta?: ReactNode;
  title: string;
  children: ReactNode;
};

export function BaseReaderModal({
  isOpen,
  onClose,
  closeLabel = "Close modal",
  cover,
  meta,
  title,
  children,
}: BaseReaderModalProps) {
  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: editorialEase }}
            onClick={(event) => event.stopPropagation()}
            className="surface-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl shadow-2xl hover:translate-y-0"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="elevated-pill absolute top-4 right-4 z-20 cursor-pointer rounded-lg p-2 transition-colors hover:border-[var(--accent)]"
            >
              <X className="h-4 w-4" />
            </button>

            {cover && (
              <div className="h-44 w-full overflow-hidden border-b border-hairline sm:h-52">
                {cover}
              </div>
            )}

            <div className="p-6 sm:p-8">
              {meta && (
                <div className="mb-3 flex flex-wrap items-center gap-2.5 font-mono text-xs text-muted">
                  {meta}
                </div>
              )}

              <h3 className="mb-4 pr-8 font-display text-2xl font-bold sm:text-3xl">
                {title}
              </h3>

              <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                {children}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
