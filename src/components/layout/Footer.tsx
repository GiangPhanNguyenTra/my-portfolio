import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/config/site";

type FooterProps = {
  t: (key: string) => string;
  topHref?: string;
};

export function Footer({ t, topHref = "#about" }: FooterProps) {
  return (
    <footer className="border-t border-hairline py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-muted sm:flex-row sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-2 text-center sm:justify-start sm:text-left">
          <span>© {new Date().getFullYear()}</span>
          <BrandLogo href="/" size="sm" />
          <span>· {siteConfig.fullName}.</span>
          <span>{t("footer.rights")}</span>
        </div>
        <a
          href={topHref}
          className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text-primary)]"
        >
          {t("footer.top")}
        </a>
      </div>
    </footer>
  );
}
