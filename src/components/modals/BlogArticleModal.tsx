"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BaseReaderModal } from "@/components/modals/BaseReaderModal";
import { AbstractSvgCover } from "@/components/ui/AbstractSvgCover";
import type { BlogArticle, Language } from "@/types/portfolio";

type BlogArticleModalProps = {
  article: BlogArticle | null;
  onClose: () => void;
  lang: Language;
  t: (key: string) => string;
};

export function BlogArticleModal({
  article,
  onClose,
  lang,
  t,
}: BlogArticleModalProps) {
  return (
    <BaseReaderModal
      isOpen={Boolean(article)}
      onClose={onClose}
      closeLabel={t("common.closeModal")}
      title={article ? article.title[lang] : ""}
      cover={
        article ? (
          <AbstractSvgCover
            variant="modal"
            badge={article.coverTag}
            className="h-full w-full border-b-0"
            rightSlot={
              <Link
                href={`/blogs/${article.id}`}
                onClick={onClose}
                className="mr-10 inline-flex items-center gap-1 rounded-md border border-hairline bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs font-bold transition-colors hover:border-[var(--accent)] sm:mr-12"
              >
                <span>{t("blog.viewFullPage")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
        ) : null
      }
      meta={
        article ? (
          <>
            <span className="rounded bg-[var(--accent)] px-2.5 py-0.5 font-bold text-[var(--accent-ink)]">
              {article.category}
            </span>
            <span>{article.date}</span>
            <span>· {article.readTime[lang]}</span>
          </>
        ) : null
      }
    >
      {article && (
        <>
          {article.callout && (
            <div className="rounded-xl border-l-4 border-[var(--accent)] bg-[var(--bg-elevated)] p-4 text-sm font-medium text-[var(--text-primary)]">
              <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                {t("blog.keyTakeaway")}
              </span>
              {article.callout[lang]}
            </div>
          )}

          {article.body[lang].map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </>
      )}
    </BaseReaderModal>
  );
}
