"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { SubpageHeader } from "@/components/layout/SubpageHeader";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { AbstractSvgCover } from "@/components/ui/AbstractSvgCover";
import { blogsData } from "@/data/blogs";

type BlogArticlePageClientProps = {
  blogId: string;
};

export function BlogArticlePageClient({ blogId }: BlogArticlePageClientProps) {
  const { lang, t } = useLanguage();
  const article = blogsData.find((item) => item.id === blogId) ?? null;

  if (!article) return null;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <SubpageHeader
        title={article.title[lang]}
        description={article.excerpt[lang]}
        backHref="/blogs"
        backLabel={t("blog.backList")}
      />

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <article className="surface-card overflow-hidden rounded-3xl hover:translate-y-0">
          <AbstractSvgCover
            variant="modal"
            badge={article.coverTag}
            className="h-48 sm:h-56"
          />

          <div className="space-y-6 p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-muted">
              <span className="rounded bg-[var(--accent)] px-2.5 py-0.5 font-bold text-[var(--accent-ink)]">
                {article.category}
              </span>
              <span>{article.date}</span>
              <span>· {article.readTime[lang]}</span>
            </div>

            {article.callout && (
              <div className="rounded-xl border-l-4 border-[var(--accent)] bg-[var(--bg-elevated)] p-4 text-sm font-medium text-[var(--text-primary)]">
                <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  {t("blog.keyTakeaway")}
                </span>
                {article.callout[lang]}
              </div>
            )}

            <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              {article.body[lang].map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
              <p className="font-mono text-xs text-muted">{t("blog.thanks")}</p>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t("blog.backList")}</span>
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer t={t} topHref="/" />
    </div>
  );
}
