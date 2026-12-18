"use client";

import Link from "next/link";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { useMounted } from "@/hooks/useMounted";
import type { ThemeMode } from "@/types/portfolio";

type SubpageHeaderProps = {
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
};

export function SubpageHeader({
  title,
  description,
  backHref = "/",
  backLabel,
}: SubpageHeaderProps) {
  const { lang, toggleLang, t } = useLanguage();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const effectiveTheme =
    ((resolvedTheme ?? theme ?? "light") as ThemeMode) || "light";

  const toggleTheme = () => {
    setTheme(effectiveTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <ScrollProgressBar />
      <header className="sticky top-0 z-40 border-b border-hairline bg-[var(--bg-primary)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <BrandLogo href="/" />
            <Link
              href={backHref}
              className="elevated-pill inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors hover:border-[var(--accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{backLabel ?? t("common.backHome")}</span>
            </Link>
          </div>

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
                effectiveTheme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )
              ) : (
                <span className="block h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="border-b border-hairline hero-dot-grid py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </>
  );
}
