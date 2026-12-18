"use client";

import Image from "next/image";
import { BaseReaderModal } from "@/components/modals/BaseReaderModal";
import { AbstractSvgCover } from "@/components/ui/AbstractSvgCover";
import type { CertificateItem, Language } from "@/types/portfolio";

type CertModalProps = {
  cert: CertificateItem | null;
  onClose: () => void;
  lang: Language;
  t: (key: string) => string;
};

export function CertModal({ cert, onClose, lang, t }: CertModalProps) {
  return (
    <BaseReaderModal
      isOpen={Boolean(cert)}
      onClose={onClose}
      closeLabel={t("common.closeModal")}
      title={cert?.title ?? ""}
      cover={
        cert ? (
          cert.imageUrl ? (
            <div className="relative h-full w-full bg-[var(--bg-elevated)]">
              <Image
                src={cert.imageUrl}
                alt={cert.title}
                fill
                sizes="(min-width: 640px) 42rem, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <AbstractSvgCover
              variant="cert"
              className="h-full w-full border-b-0"
              centerSlot={
                <div className="rounded-2xl border border-[var(--accent)] bg-[var(--bg-surface)]/90 px-6 py-4 text-center shadow-lg backdrop-blur-sm sm:px-7 sm:py-5">
                  <span className="mb-2 inline-block rounded-full bg-[var(--accent)] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-ink)]">
                    {cert.org} · {cert.year}
                  </span>
                  <p className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    {cert.title}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    {t("certs.previewLabel")}
                  </p>
                </div>
              }
            />
          )
        ) : null
      }
      meta={
        cert ? (
          <>
            <span className="rounded bg-[var(--accent)] px-2.5 py-0.5 font-bold text-[var(--accent-ink)]">
              {cert.org}
            </span>
            <span>{cert.year}</span>
            <span>· {t("certs.verified")}</span>
          </>
        ) : null
      }
    >
      {cert && (
        <>
          <div className="rounded-xl border-l-4 border-[var(--accent)] bg-[var(--bg-elevated)] p-4 text-sm font-medium text-[var(--text-primary)]">
            {cert.desc[lang]}
          </div>
          {!cert.imageUrl && (
            <p className="font-mono text-xs text-muted">
              {t("certs.replaceNote")}
            </p>
          )}
        </>
      )}
    </BaseReaderModal>
  );
}
