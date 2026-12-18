"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { navItems } from "@/config/navigation";
import { useMounted } from "@/hooks/useMounted";
import { cn, editorialEase } from "@/lib/utils";
import type { Language, ThemeMode } from "@/types/portfolio";

type HeaderProps = {
  lang: Language;
  toggleLang: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  activeSection: string;
  t: (key: string) => string;
};

export function Header({
  lang,
  toggleLang,
  theme,
  toggleTheme,
  activeSection,
  t,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useMounted();

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-[var(--bg-primary)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandLogo href="#about" />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 font-mono text-xs uppercase tracking-wider text-muted md:flex"
        >
          {navItems
            .filter((item) => !item.mobileOnly)
            .map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={cn(
                    "relative py-1 transition-colors hover:text-[var(--text-primary)]",
                    isActive && "font-semibold text-[var(--text-primary)]",
                  )}
                >
                  {t(item.labelKey)}
                  {isActive && (
                    <motion.span
                      layoutId="yangActiveNav"
                      transition={{ duration: 0.25, ease: editorialEase }}
                      className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="elevated-pill cursor-pointer rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold uppercase transition-colors hover:border-[var(--accent)]"
          >
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="elevated-pill cursor-pointer rounded-lg p-2 transition-colors hover:border-[var(--accent)]"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <span className="block h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="elevated-pill cursor-pointer rounded-lg p-2 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: editorialEase }}
            className="overflow-hidden border-t border-hairline bg-[var(--bg-surface)] px-4 py-3 md:hidden"
          >
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={cn(
                    "rounded-lg px-3 py-2 transition-colors hover:bg-[var(--bg-elevated)]",
                    activeSection === item.id &&
                      "bg-[var(--bg-elevated)] font-semibold text-[var(--accent)]",
                  )}
                >
                  {t(item.labelKey)}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
