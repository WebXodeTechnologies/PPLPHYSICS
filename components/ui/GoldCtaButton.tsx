import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type CtaVariant = "gold" | "outline";

interface GoldCtaButtonProps {
  href: string;
  children: ReactNode;
  variant?: CtaVariant;
  className?: string;
  showArrow?: boolean;
  onClick?: () => void;
}

export function GoldCtaButton({
  href,
  children,
  variant = "gold",
  className,
  showArrow = true,
  onClick,
}: GoldCtaButtonProps) {
  const isGold = variant === "gold";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-2.5",
        "text-sm font-bold tracking-[-0.01em] transition-all duration-300 ease-out",
        "active:translate-y-0 active:scale-[0.99]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy",
        isGold
          ? [
              "border border-[#F5D061]/80 bg-linear-to-br from-[#F3C64F] via-[#D99A18] to-[#B47A08] text-navy",
              "shadow-[0_6px_20px_-4px_rgba(217,154,24,0.55),inset_0_1px_0_rgba(255,255,255,0.65)]",
              "hover:-translate-y-0.5 hover:from-[#FAD878] hover:via-[#E5A722] hover:to-[#C4860C]",
              "hover:shadow-[0_12px_28px_-4px_rgba(217,154,24,0.75),inset_0_1px_0_rgba(255,255,255,0.85)]",
            ]
          : [
              "border border-navy/20 bg-white text-navy shadow-2xs",
              "hover:-translate-y-0.5 hover:border-gold hover:bg-[#FFF9EB]",
            ],
        className,
      )}
    >
      {/* Sweeping metallic shine layer on hover */}
      {isGold && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 translate-x-[-140%] -skew-x-24 bg-linear-to-r from-transparent via-white/55 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[280%]"
        />
      )}

      <span className="relative z-10 inline-flex items-center gap-1.5">
        {children}
      </span>

      {showArrow && (
        <ArrowUpRight
          className={cn(
            "relative z-10 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
            isGold ? "text-navy" : "text-[#9A6B00]",
          )}
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
