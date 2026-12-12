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
        src="/images/branding/logobg.png"
        alt={`${SITE_CONFIG.name} logo`}
        width={120}
        height={80}
        sizes="120px"
        className="h-auto w-28 sm:w-30"
      />
    </Link>
  );
}
