"use client";

import { useState, type CSSProperties } from "react";
import { ProjectCaseStudyModal } from "@/components/modals/ProjectCaseStudyModal";
import { AbstractSvgCover } from "@/components/ui/AbstractSvgCover";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { siteConfig } from "@/config/site";
import { projectsData } from "@/data/projects";
import { cn } from "@/lib/utils";
import type {
  Language,
  ProjectFilterTag,
  ProjectItem,
} from "@/types/portfolio";

type FilterValue = "all" | ProjectFilterTag;

type ProjectsSectionProps = {
  lang: Language;
  t: (key: string) => string;
  projects?: ProjectItem[];
  enableOrbit?: boolean;
  showHeader?: boolean;
};

const FILTER_OPTIONS: {
  value: FilterValue;
  labelKey?: string;
  label?: string;
}[] = [
  { value: "all", labelKey: "proj.filterAll" },
  { value: "ai", label: "AI / ML" },
  { value: "backend", label: "Backend" },
  { value: "fullstack", label: "Fullstack" },
  { value: "mobile", label: "Mobile" },
];

const ORBIT_PRESETS = [
  { x: -340, y: -95, r: -8, z: 6 },
  { x: 0, y: -125, r: 3, z: 4 },
  { x: 340, y: -90, r: 7, z: 7 },
  { x: 310, y: 120, r: -5, z: 8 },
  { x: 0, y: 140, r: 2, z: 5 },
  { x: -315, y: 118, r: 6, z: 9 },
  { x: -165, y: 15, r: -3, z: 3 },
];

export function ProjectsSection({
  lang,
  t,
  projects = projectsData,
  enableOrbit = true,
  showHeader = true,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [viewMode, setViewMode] = useState<"orbit" | "grid">(
    enableOrbit ? "orbit" : "grid",
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.tags.includes(filter));

  const useOrbit = enableOrbit && viewMode === "orbit" && filter === "all";

  return (
    <section id="projects" className="border-b border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {showHeader && (
          <Reveal>
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
                  {t("proj.eyebrow")}
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {t("proj.title")}
                </h2>
                {enableOrbit && (
                  <p className="mt-1 hidden font-mono text-xs text-muted lg:block">
                    {t("proj.hoverHint")}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {enableOrbit && (
                  <button
                    type="button"
                    onClick={() =>
                      setViewMode((prev) =>
                        prev === "orbit" ? "grid" : "orbit",
                      )
                    }
                    className="elevated-pill hidden cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors hover:border-[var(--accent)] lg:inline-flex"
                  >
                    <span className="accent-dot h-2 w-2 rounded-full" />
                    <span>
                      {viewMode === "orbit"
                        ? t("proj.orbitView")
                        : t("proj.gridView")}
                    </span>
                  </button>
                )}

                <div
                  role="tablist"
                  aria-label={t("proj.title")}
                  className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
                >
                  {FILTER_OPTIONS.map((opt) => {
                    const isActive = filter === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setFilter(opt.value)}
                        className={cn(
                          "cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 font-mono text-xs transition-colors",
                          isActive
                            ? "accent-btn font-semibold"
                            : "elevated-pill font-medium hover:border-[var(--accent)]",
                        )}
                      >
                        {opt.labelKey ? t(opt.labelKey) : opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        )}

        <div
          className={cn(
            "projects-stage rounded-3xl p-2 sm:p-4",
            useOrbit ? "is-orbit" : "is-grid",
          )}
        >
          {/* Center Orbital Hub (yang.dev) */}
          {enableOrbit && (
            <div className="projects-hub surface-card flex h-24 w-24 flex-col items-center justify-center rounded-3xl border-2 border-[var(--accent)] text-center shadow-2xl">
              <span className="font-display text-xs font-extrabold tracking-tight">
                <span className="text-[var(--text-primary)]">
                  {siteConfig.brandPrefix}
                </span>
                <span className="text-[var(--accent)]">
                  {siteConfig.brandSuffix}
                </span>
              </span>
              <span className="mt-1 font-mono text-[9px] font-bold uppercase tracking-wider text-muted">
                Hover
              </span>
            </div>
          )}

          <div className="projects-grid grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const isFeatured = !useOrbit && filter === "all" && index === 0;
              const preset = ORBIT_PRESETS[index % ORBIT_PRESETS.length];
              const orbitStyle = {
                "--orbit-x": `${preset.x}px`,
                "--orbit-y": `${preset.y}px`,
                "--orbit-r": `${preset.r}deg`,
                "--orbit-z": preset.z,
              } as CSSProperties;

              return (
                <SpotlightCard
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  style={orbitStyle}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className={cn(
                    "project-card group flex cursor-pointer flex-col justify-between rounded-2xl text-left",
                    isFeatured && "md:col-span-2 lg:col-span-2",
                  )}
                >
                  <div>
                    <AbstractSvgCover
                      badge={project.artLabel}
                      accentColor={project.accentColor}
                      artClassName="project-art"
                      className={isFeatured ? "h-48 sm:h-52" : "h-32"}
                      rightSlot={
                        <span className="rounded-md border border-hairline bg-[var(--bg-surface)]/85 px-2.5 py-1 font-mono text-[10px] font-semibold opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                          {t("proj.caseStudy")}
                        </span>
                      }
                    />

                    <div className="p-5 pb-3">
                      <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                        <span className="uppercase tracking-wider">
                          {project.categoryLabel}
                        </span>
                        <span>{project.period}</span>
                      </div>

                      <h3
                        className={cn(
                          "mb-1 font-display font-bold transition-colors group-hover:text-[var(--accent)]",
                          isFeatured ? "text-2xl sm:text-3xl" : "text-lg",
                        )}
                      >
                        {project.title}
                      </h3>

                      <p className="mb-2 font-mono text-xs text-[var(--accent)]">
                        {project.subtitle[lang]}
                      </p>

                      <p className="line-clamp-2 text-xs leading-relaxed text-muted">
                        {project.desc[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-1 flex items-end justify-between gap-2 px-5 pt-2.5 pb-4">
                    <div className="flex flex-wrap gap-1">
                      {project.tech.slice(0, isFeatured ? 6 : 3).map((tech) => (
                        <span
                          key={tech}
                          className="elevated-pill rounded-md px-2 py-0.5 font-mono text-[10px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="elevated-pill flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                      ↗
                    </span>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        lang={lang}
        t={t}
      />
    </section>
  );
}
