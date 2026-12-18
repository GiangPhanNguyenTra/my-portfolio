"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BaseReaderModal } from "@/components/modals/BaseReaderModal";
import { AbstractSvgCover } from "@/components/ui/AbstractSvgCover";
import type { Language, ProjectItem } from "@/types/portfolio";

type ProjectCaseStudyModalProps = {
  project: ProjectItem | null;
  onClose: () => void;
  lang: Language;
  t: (key: string) => string;
};

export function ProjectCaseStudyModal({
  project,
  onClose,
  lang,
  t,
}: ProjectCaseStudyModalProps) {
  return (
    <BaseReaderModal
      isOpen={Boolean(project)}
      onClose={onClose}
      closeLabel={t("common.closeModal")}
      title={project?.title ?? ""}
      cover={
        project ? (
          <AbstractSvgCover
            variant="modal"
            badge={project.artLabel}
            accentColor={project.accentColor}
            className="h-full w-full border-b-0"
            rightSlot={
              <div className="flex items-center gap-2 pr-10 sm:pr-12">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-hairline bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs font-bold transition-colors hover:border-[var(--accent)]"
                  >
                    GitHub ↗
                  </a>
                )}
                <Link
                  href={`/projects/${project.id}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1 rounded-md bg-[var(--accent)] px-3 py-1 font-mono text-xs font-bold text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5"
                >
                  <span>{t("proj.viewFullPage")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            }
          />
        ) : null
      }
      meta={
        project ? (
          <>
            <span className="rounded bg-[var(--accent)] px-2.5 py-0.5 font-bold text-[var(--accent-ink)]">
              {project.categoryLabel}
            </span>
            <span>{project.period}</span>
            <span>· {project.role[lang]}</span>
          </>
        ) : null
      }
    >
      {project && (
        <>
          <div className="rounded-xl border-l-4 border-[var(--accent)] bg-[var(--bg-elevated)] p-4 text-sm font-medium text-[var(--text-primary)]">
            {project.subtitle[lang]}
          </div>

          <div>
            <h4 className="mb-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              {t("proj.overview")}
            </h4>
            <p>{project.overview[lang]}</p>
          </div>

          {project.features[lang].length > 0 && (
            <div>
              <h4 className="mb-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                {t("proj.features")}
              </h4>
              <ul className="space-y-2 text-sm">
                {project.features[lang].map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="accent-dot mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="mb-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              {t("proj.techStack")}
            </h4>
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
        </>
      )}
    </BaseReaderModal>
  );
}
