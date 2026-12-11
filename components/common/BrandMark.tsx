import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandMark({ variant = "dark", className }: BrandMarkProps) {
  const isOnDarkBg = variant === "light";

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.02] focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
        isOnDarkBg ? "rounded-xl bg-white px-3.5 py-2 shadow-sm" : "py-1",
        className,
      )}
      aria-label={`${SITE_CONFIG.name} – ${SITE_CONFIG.tagline}`}
    >
      <Image
        src={SITE_CONFIG.logoPath}
        alt={`${SITE_CONFIG.legalBrandName} – ${SITE_CONFIG.taglineUppercase}`}
        width={280}
        height={96}
        priority
        className="h-14 w-auto max-w-51.25 object-contain sm:h-16 sm:max-w-60 md:h-18 md:max-w-66.25 lg:h-20 lg:max-w-72.5"
      />
    </Link>
  );
}
