import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandMark({ variant = "light", className }: BrandMarkProps) {
  const isLightText = variant === "light";

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 focus-visible:outline-gold",
        className,
      )}
      aria-label={`${SITE_CONFIG.name} – ${SITE_CONFIG.tagline}`}
    >
      {/* Clean geometric vector/atom emblem */}
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border transition-colors duration-200",
          isLightText
            ? "border-gold/40 bg-white/5 text-gold group-hover:border-gold"
            : "border-navy/15 bg-navy text-gold",
        )}
        aria-hidden="true"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="4.2"
            transform="rotate(-28 12 12)"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="4.2"
            transform="rotate(28 12 12)"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="2.25" fill="#D99A18" />
        </svg>
      </span>

      <span className="flex flex-col">
        <span
          className={cn(
            "text-base font-extrabold tracking-[0.04em] sm:text-[18px]",
            isLightText ? "text-white" : "text-navy",
          )}
        >
          {SITE_CONFIG.legalBrandName}
        </span>
        <span
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.16em]",
            isLightText ? "text-gold" : "text-navy-muted",
          )}
        >
          {SITE_CONFIG.taglineUppercase}
        </span>
      </span>
    </Link>
  );
}
