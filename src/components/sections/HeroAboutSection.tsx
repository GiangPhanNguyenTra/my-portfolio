"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { siteConfig } from "@/config/site";
import { profileData } from "@/data/profile";
import { editorialEase } from "@/lib/utils";

type HeroAboutSectionProps = {
  t: (key: string) => string;
};

export function HeroAboutSection({ t }: HeroAboutSectionProps) {
  return (
    <section
      id="about"
      className="hero-dot-grid relative overflow-hidden border-b border-hairline"
    >
      {/* Synchronized SVG Wave Illustration */}
      <svg
        className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[620px] opacity-20 dark:opacity-25"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M120 0C220 140 420 90 600 260V0H120Z"
          fill="var(--accent)"
        />
        <path
          d="M0 320C140 220 310 390 600 180V500H0V320Z"
          fill="var(--accent-soft)"
          fillOpacity="0.45"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Main Intro */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: editorialEase }}
            className="lg:col-span-7"
          >
            <div className="elevated-pill mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                <span className="accent-dot relative inline-flex h-2 w-2 rounded-full" />
              </span>
              <span>{t("hero.badge")}</span>
            </div>

            <h1 className="mb-4 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Phan Nguyen <br className="hidden sm:inline" />
              Tra Giang
              <span className="ml-2 inline-block rounded-lg bg-[var(--accent)] px-3 py-0.5 align-middle font-mono text-sm font-bold text-[var(--accent-ink)] sm:text-base">
                {siteConfig.brandPrefix}
                {siteConfig.brandSuffix}
              </span>
            </h1>

            <p className="mb-5 font-mono text-sm text-muted sm:text-base">
              {t("hero.role")}
            </p>

            <p className="mb-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {t("hero.bio")}
            </p>

            <div className="mb-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="accent-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-semibold"
              >
                <span>{t("hero.ctaProjects")}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="surface-card inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-semibold"
              >
                <span>{t("hero.ctaContact")}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-sm text-muted">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <span className="opacity-40">•</span>
              <a
                href={siteConfig.email}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
              >
                {siteConfig.emailText}
              </a>
              <span className="opacity-40">•</span>
              <a
                href={siteConfig.phoneHref}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {siteConfig.phoneText}
              </a>
            </div>
          </motion.div>

          {/* Right Floating Education Card */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: editorialEase }}
            className="lg:col-span-5"
          >
            <div className="surface-card animate-float rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  {t("hero.eduLabel")}
                </span>
                <span className="rounded-lg bg-[var(--accent)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent-ink)]">
                  {profileData.education.period}
                </span>
              </div>

              <h3 className="mb-1 font-display text-xl font-bold">
                {t("hero.eduSchool")}
              </h3>
              <p className="mb-5 text-sm text-muted">{t("hero.eduDegree")}</p>

              <div className="elevated-pill flex items-center justify-between rounded-2xl p-4">
                <div>
                  <span className="block font-mono text-xs text-muted">
                    {t("hero.gpaLabel")}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    {t("hero.eduHonors")}
                  </span>
                </div>
                <span className="font-display text-3xl font-extrabold">
                  {profileData.education.gpa}
                  <span className="text-sm font-normal text-muted">
                    {profileData.education.gpaMax}
                  </span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
