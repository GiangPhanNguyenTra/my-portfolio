"use client";

import { useTheme } from "next-themes";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { BlogsSection } from "@/components/sections/BlogsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroAboutSection } from "@/components/sections/HeroAboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { scrollSpySections } from "@/config/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import type { ThemeMode } from "@/types/portfolio";

export default function HomePage() {
  const { lang, toggleLang, t } = useLanguage();
  const { theme, resolvedTheme, setTheme } = useTheme();

  const effectiveTheme =
    ((resolvedTheme ?? theme ?? "light") as ThemeMode) || "light";
  const activeSection = useActiveSection(scrollSpySections, 180);

  const toggleTheme = () => {
    setTheme(effectiveTheme === "dark" ? "light" : "dark");
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <ScrollProgressBar />

      <Header
        lang={lang}
        toggleLang={toggleLang}
        theme={effectiveTheme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        t={t}
      />

      <main>
        <HeroAboutSection t={t} />
        <CertificationsSection lang={lang} t={t} />
        <SkillsSection lang={lang} t={t} />
        <ExperienceSection lang={lang} t={t} />
        <ProjectsSection lang={lang} t={t} />
        <BlogsSection lang={lang} t={t} />
        <TestimonialsSection lang={lang} t={t} />
        <ContactSection t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}
