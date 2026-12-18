"use client";

import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { orbitTools, skillsData } from "@/data/skills";
import type { Language, OrbitTool } from "@/types/portfolio";

type SkillsSectionProps = {
  lang: Language;
  t: (key: string) => string;
};

type OrbitRingProps = {
  tools: OrbitTool[];
  radius: number;
  isInner?: boolean;
};

function OrbitRing({ tools, radius, isInner = false }: OrbitRingProps) {
  return (
    <div className={isInner ? "orbit-track inner-track" : "orbit-track"}>
      {tools.map((tool, index) => {
        const angle = (360 / tools.length) * index;
        return (
          <div
            key={tool.label}
            className="orbit-node"
            style={{
              transform: `rotate(${angle}deg) translateX(${radius}px) rotate(-${angle}deg) translate(-50%, -50%)`,
            }}
          >
            <span className="counter">{tool.label}</span>
            <span className="tip">{tool.name}</span>
          </div>
        );
      })}
    </div>
  );
}

export function SkillsSection({ lang, t }: SkillsSectionProps) {
  const outerTools = orbitTools.slice(0, 5);
  const innerTools = orbitTools.slice(5);

  return (
    <section id="skills" className="border-b border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow={t("skills.eyebrow")}
            title={t("skills.title")}
            rightSlot={
              <p className="max-w-md text-sm text-muted">
                {t("skills.subtitle")}
              </p>
            }
          />
        </Reveal>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left: Interactive Orbiting Toolkit */}
          <Reveal className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <h3 className="mb-1 font-display text-xl font-bold">
              {t("skills.toolkitTitle")}
            </h3>
            <p className="mb-6 font-mono text-xs text-muted">
              {t("skills.toolkitSub")}
            </p>

            <div className="tool-orbit" aria-label={t("skills.toolkitTitle")}>
              <div className="orbit-ring" />
              <div className="orbit-ring inner" />

              <OrbitRing tools={outerTools} radius={138} />
              <OrbitRing tools={innerTools} radius={84} isInner />

              <div className="surface-card absolute top-1/2 left-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-center shadow-md hover:translate-y-[-50%]">
                <span className="font-display text-sm font-bold">
                  <span className="text-[var(--text-primary)]">
                    {siteConfig.brandPrefix}
                  </span>
                  <span className="text-[var(--accent)]">
                    {siteConfig.brandSuffix}
                  </span>
                </span>
                <span className="font-mono text-[10px] text-muted">
                  {t("skills.orbitSummary")}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Spotlight Capability Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {skillsData.map((group, index) => (
              <Reveal key={group.id} delay={index * 0.05}>
                <SpotlightCard className="h-full rounded-2xl p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="accent-dot h-2.5 w-2.5 rounded-sm" />
                    <h3 className="font-display text-base font-bold">
                      {group.category[lang]}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="elevated-pill rounded-lg px-3 py-1 font-mono text-xs"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
