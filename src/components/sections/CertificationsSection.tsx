"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CertModal } from "@/components/modals/CertModal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certificationsData } from "@/data/certifications";
import type { CertificateItem, Language } from "@/types/portfolio";

type CertificationsSectionProps = {
  lang: Language;
  t: (key: string) => string;
};

export function CertificationsSection({ lang, t }: CertificationsSectionProps) {
  const fanRef = useRef<HTMLDivElement>(null);
  const [deckWidth, setDeckWidth] = useState(960);
  const [isDeckActive, setIsDeckActive] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null,
  );

  useEffect(() => {
    const el = fanRef.current;
    if (!el) return;

    const updateWidth = () => setDeckWidth(el.clientWidth || 960);
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const total = certificationsData.length;
  const spreadGap = Math.min(
    155,
    Math.max(105, (deckWidth - 250) / Math.max(1, total - 1)),
  );

  const getFanStyle = (index: number): CSSProperties => {
    const offset = index - (total - 1) / 2;
    const isHovered = hoveredIdx === index;

    if (isDeckActive) {
      return {
        "--fan-x": `${offset * spreadGap}px`,
        "--fan-y": `${isHovered ? -18 : Math.abs(offset) * 6}px`,
        "--fan-r": `${offset * 4}deg`,
        "--fan-s": isHovered ? "1.06" : "1",
        zIndex: isHovered ? 50 : 20 - Math.abs(Math.round(offset)),
      } as CSSProperties;
    }

    return {
      "--fan-x": `${offset * 22}px`,
      "--fan-y": `${Math.abs(offset) * 5}px`,
      "--fan-r": `${offset * 2.5}deg`,
      "--fan-s": "1",
      zIndex: 20 - Math.abs(Math.round(offset)),
    } as CSSProperties;
  };

  return (
    <section id="certifications" className="border-b border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow={t("certs.eyebrow")}
            title={t("certs.title")}
            rightSlot={
              <p className="font-mono text-xs text-muted">{t("certs.hint")}</p>
            }
          />
        </Reveal>

        <Reveal>
          <div
            ref={fanRef}
            aria-label={t("certs.title")}
            onPointerEnter={() => setIsDeckActive(true)}
            onPointerLeave={() => {
              setIsDeckActive(false);
              setHoveredIdx(null);
            }}
            className="certificate-fan no-scrollbar"
          >
            {certificationsData.map((cert, index) => (
              <button
                key={cert.id}
                type="button"
                style={getFanStyle(index)}
                onPointerEnter={() => {
                  setIsDeckActive(true);
                  setHoveredIdx(index);
                }}
                onFocus={() => {
                  setIsDeckActive(true);
                  setHoveredIdx(index);
                }}
                onBlur={() => {
                  setHoveredIdx(null);
                }}
                onClick={() => setSelectedCert(cert)}
                className="cert-card flex flex-col justify-between p-5 text-left"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-md bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--accent-ink)]">
                      {cert.org}
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="mb-2 font-display text-lg font-bold leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted">
                    {cert.desc[lang]}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 font-mono text-[11px] text-muted">
                  <span>{t("certs.verified")}</span>
                  <span className="font-bold text-[var(--accent)]">↗</span>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <CertModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
        lang={lang}
        t={t}
      />
    </section>
  );
}
