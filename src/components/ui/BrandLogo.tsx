import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  href?: string;
  size?: "md" | "sm";
  className?: string;
};

/**
 * Official yang.dev brand mark: rounded yellow Y monogram + primary/accent wordmark.
 */
export function BrandLogo({
  href = "/#about",
  size = "md",
  className,
}: BrandLogoProps) {
  const isSmall = size === "sm";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 font-display font-extrabold tracking-tight group",
        isSmall ? "text-base" : "text-xl",
        className,
      )}
    >
      <span
        className={cn(
          "rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:rotate-6",
          isSmall ? "w-7 h-7 rounded-lg" : "w-8 h-8",
        )}
        aria-hidden="true"
      >
        <svg
          className={isSmall ? "w-3.5 h-3.5" : "w-4 h-4"}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 7l7 7 7-7" />
          <path d="M12 14v6" />
        </svg>
      </span>
      <span>
        <span className="text-[var(--text-primary)]">
          {siteConfig.brandPrefix}
        </span>
        <span className="text-[var(--accent)]">{siteConfig.brandSuffix}</span>
      </span>
    </Link>
  );
}
