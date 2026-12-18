"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { testimonialsData } from "@/data/testimonials";
import type { Language } from "@/types/portfolio";

type TestimonialsSectionProps = {
  lang: Language;
  t: (key: string) => string;
};

export function TestimonialsSection({ lang, t }: TestimonialsSectionProps) {
  const marqueeItems = [
    ...testimonialsData.map((item) => ({ ...item, trackKey: `a-${item.id}` })),
    ...testimonialsData.map((item) => ({ ...item, trackKey: `b-${item.id}` })),
  ];

  return (
    <section
      id="testimonials"
      className="border-b border-hairline py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow={t("test.eyebrow")}
            title={t("test.title")}
            rightSlot={
              <p className="max-w-md text-sm text-muted">
                {t("test.subtitle")}
              </p>
            }
          />
        </Reveal>
      </div>

      <div
        className="marquee-shell mx-auto max-w-7xl px-4 sm:px-6"
        aria-label={t("test.title")}
      >
        <div className="marquee-track">
          {marqueeItems.map((item) => (
            <article
              key={item.trackKey}
              className="surface-card test-marquee-card flex flex-col justify-between rounded-2xl p-6"
            >
              <p className="mb-5 text-sm leading-relaxed text-muted">
                “{item.quote[lang]}”
              </p>

              <div className="flex items-center justify-between gap-3 border-t border-hairline pt-4">
                <div>
                  <h3 className="font-display text-sm font-bold">
                    {item.name}
                  </h3>
                  <p className="font-mono text-[11px] text-muted">
                    {item.role[lang]}
                  </p>
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.name} external link`}
                    className="font-mono text-xs font-bold text-[var(--accent)] hover:underline"
                  >
                    ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
