"use client";

import { Footer } from "@/components/layout/Footer";
import { SubpageHeader } from "@/components/layout/SubpageHeader";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { projectsData } from "@/data/projects";

export function ProjectsPageClient() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <SubpageHeader
        title={t("proj.title")}
        description={t("proj.subtitle")}
      />

      <main>
        <ProjectsSection
          lang={lang}
          t={t}
          projects={projectsData}
          enableOrbit={false}
          showHeader
        />
      </main>

      <Footer t={t} topHref="/" />
    </div>
  );
}
