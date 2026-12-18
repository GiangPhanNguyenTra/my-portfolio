"use client";

import { useState } from "react";
import { BlogArticleModal } from "@/components/modals/BlogArticleModal";
import { AbstractSvgCover } from "@/components/ui/AbstractSvgCover";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { blogsData } from "@/data/blogs";
import type { BlogArticle, Language } from "@/types/portfolio";

type BlogsSectionProps = {
  lang: Language;
  t: (key: string) => string;
  articles?: BlogArticle[];
  showHeader?: boolean;
};

export function BlogsSection({
  lang,
  t,
  articles = blogsData,
  showHeader = true,
}: BlogsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(
    null,
  );

  return (
    <section id="blogs" className="border-b border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {showHeader && (
          <Reveal>
            <SectionHeader
              eyebrow={t("blog.eyebrow")}
              title={t("blog.title")}
              rightSlot={
                <p className="max-w-md text-sm text-muted">
                  {t("blog.subtitle")}
                </p>
              }
            />
          </Reveal>
        )}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.05}>
              <SpotlightCard
                role="button"
                tabIndex={0}
                onClick={() => setSelectedArticle(article)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedArticle(article);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl text-left"
              >
                <div>
                  <AbstractSvgCover
                    badge={article.category}
                    artClassName="project-art"
                    className="h-32"
                  />

                  <div className="p-5">
                    <div className="mb-2 flex items-center gap-2 font-mono text-[11px] text-muted">
                      <span>{article.date}</span>
                      <span>·</span>
                      <span>{article.readTime[lang]}</span>
                    </div>

                    <h3 className="mb-2 font-display text-lg font-bold leading-snug transition-colors group-hover:text-[var(--accent)]">
                      {article.title[lang]}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted">
                      {article.excerpt[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-5 pt-2 pb-5 font-mono text-xs font-semibold text-[var(--accent)]">
                  {t("blog.readNote")}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      <BlogArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        lang={lang}
        t={t}
      />
    </section>
  );
}
