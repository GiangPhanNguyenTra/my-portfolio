"use client";

import { Footer } from "@/components/layout/Footer";
import { SubpageHeader } from "@/components/layout/SubpageHeader";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { BlogsSection } from "@/components/sections/BlogsSection";
import { blogsData } from "@/data/blogs";

export function BlogsPageClient() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <SubpageHeader
        title={t("blog.title")}
        description={t("blog.subtitle")}
      />

      <main>
        <BlogsSection
          lang={lang}
          t={t}
          articles={blogsData}
          showHeader={false}
        />
      </main>

      <Footer t={t} topHref="/" />
    </div>
  );
}
