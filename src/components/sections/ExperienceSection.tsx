"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experienceData } from "@/data/experience";
import { cn } from "@/lib/utils";
import type { Language } from "@/types/portfolio";

type ExperienceSectionProps = {
  lang: Language;
  t: (key: string) => string;
};

export function ExperienceSection({ lang, t }: ExperienceSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 65%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="border-b border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow={t("exp.eyebrow")}
            title={t("exp.title")}
            className="mb-12"
          />
        </Reveal>

        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          {/* Scroll-linked Vertical Rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-0.5 rounded-full bg-[var(--border-subtle)] sm:left-3"
          >
            <motion.div
              style={{ scaleY }}
              className="h-full w-full origin-top rounded-full bg-[var(--accent)]"
            />
          </div>

          <div className="space-y-8">
            {experienceData.map((exp, index) => (
              <Reveal key={exp.id} delay={index * 0.06}>
                <article className="surface-card relative rounded-2xl p-6 sm:p-7">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-8 -left-[22px] h-3.5 w-3.5 rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent)] sm:-left-[34px]",
                      exp.current && "timeline-pulse",
                    )}
                  />

                  <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold">
                          {exp.company}
                        </h3>
                        {exp.current && (
                          <span className="rounded-md bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--accent-ink)]">
                            {t("exp.current")}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 font-mono text-sm text-muted">
                        {exp.role[lang]}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1 sm:items-end">
                      <span className="elevated-pill rounded-lg px-3 py-1 font-mono text-xs">
                        {exp.period[lang]}
                      </span>
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-muted underline transition-colors hover:text-[var(--text-primary)]"
                        >
                          ↗ {exp.linkLabel ?? exp.link}
                        </a>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
                    {exp.bullets[lang].map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span className="accent-dot mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
