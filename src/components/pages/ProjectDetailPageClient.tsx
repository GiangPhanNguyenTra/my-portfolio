"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { Footer } from "@/components/layout/Footer";
import { SubpageHeader } from "@/components/layout/SubpageHeader";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { AbstractSvgCover } from "@/components/ui/AbstractSvgCover";
import type { ProjectItem } from "@/types/portfolio";

type ProjectDetailPageClientProps = {
  project: ProjectItem;
};

export function ProjectDetailPageClient({
  project,
}: ProjectDetailPageClientProps) {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <SubpageHeader
        title={project.title}
        description={project.subtitle[lang]}
        backHref="/projects"
        backLabel={t("proj.backList")}
      />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="surface-card overflow-hidden rounded-3xl hover:translate-y-0">
          <AbstractSvgCover
            variant="modal"
            badge={project.artLabel}
            accentColor={project.accentColor}
            className="h-52 sm:h-64"
            rightSlot={
              project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="accent-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-bold"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null
            }
          />

          <div className="space-y-8 p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
              <span className="rounded bg-[var(--accent)] px-2.5 py-0.5 font-bold text-[var(--accent-ink)]">
                {project.categoryLabel}
              </span>
              <span>{project.period}</span>
              <span>· {project.role[lang]}</span>
            </div>

            {project.highlights.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <div
                    key={item.value}
                    className="elevated-pill rounded-2xl p-4"
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-muted">
                      {item.label[lang]}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div>
              <h2 className="mb-3 font-display text-lg font-bold uppercase tracking-wider">
                {t("proj.overview")}
              </h2>
              <p className="leading-relaxed text-muted">
                {project.overview[lang]}
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-display text-lg font-bold uppercase tracking-wider">
                {t("proj.features")}
              </h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {project.features[lang].map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="accent-dot mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-3 font-display text-lg font-bold uppercase tracking-wider">
                {t("proj.techStack")}
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="elevated-pill rounded-lg px-3 py-1 font-mono text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-hairline pt-6">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-muted transition-colors hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t("proj.backList")}</span>
              </Link>
              <Link
                href="/#projects"
                className="font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                {t("proj.backHome")}
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer t={t} topHref="/" />
    </div>
  );
}
