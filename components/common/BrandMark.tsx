import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  variant?: "light" | "dark";
  priority?: boolean;
  className?: string;
}

export function BrandMark({
  variant = "light",
  priority = false,
  className,
}: BrandMarkProps) {
  const isLightSurface = variant === "dark";

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex shrink-0 items-center rounded-[10px] focus-visible:outline-gold",
        className,
      )}
      aria-label={`${SITE_CONFIG.name} – ${SITE_CONFIG.tagline}`}
    >
      <span
        className={cn(
          "relative block h-11 w-[144px] overflow-hidden rounded-[10px] bg-[#fdfffe] transition-shadow duration-200 sm:h-[52px] sm:w-[164px]",
          isLightSurface
            ? "border border-border shadow-xs group-hover:border-gold"
            : "shadow-xs ring-1 ring-white/15 group-hover:ring-gold/60",
        )}
      >
        <Image
          src={SITE_CONFIG.logoPath}
          alt={`${SITE_CONFIG.name} – ${SITE_CONFIG.tagline}`}
          fill
          sizes="(max-width: 640px) 144px, 164px"
          priority={priority}
          className="object-cover object-[50%_47.9%]"
        />
      </span>
    </Link>
  );
}
