import Link from "next/link";
import { ArrowRight, BookOpen, MessageSquare, Send } from "lucide-react";

export type SiteButtonVariant = "gold" | "know-more" | "navy";
export type SiteButtonIcon = "arrow" | "book" | "send" | "enquiry" | "none";

interface SiteButtonProps {
  href: string;
  label: string;
  variant?: SiteButtonVariant;
  icon?: SiteButtonIcon;
  className?: string;
}

const VARIANT_STYLES: Record<SiteButtonVariant, string> = {
  gold: "border border-[#B67C08] bg-[#D99A18] text-[#061E46] shadow-[0_8px_20px_-8px_rgba(182,124,8,0.55)] hover:border-[#9E6A04] hover:bg-[#C78A10]",
  "know-more":
    "border border-navy/20 bg-white text-navy shadow-2xs hover:border-[#C78A10] hover:bg-[#FFF9EB]",
  navy: "border border-navy bg-navy text-white shadow-[0_8px_20px_-8px_rgba(6,30,70,0.4)] hover:bg-[#0D3270]",
};

export function SiteButton({
  href,
  label,
  variant = "gold",
  icon = "arrow",
  className = "",
}: SiteButtonProps) {
  const iconColor = variant === "navy" ? "text-[#F5BE3B]" : "text-[#061E46]";

  return (
    <Link
      href={href}
      className={`group/btn inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold tracking-tight transition-[background-color,border-color,transform,box-shadow] duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${VARIANT_STYLES[variant]} ${className}`}
    >
      {icon === "book" && (
        <BookOpen
          className={`h-4 w-4 shrink-0 ${iconColor}`}
          aria-hidden="true"
        />
      )}
      {icon === "send" && (
        <Send className={`h-4 w-4 shrink-0 ${iconColor}`} aria-hidden="true" />
      )}
      {icon === "enquiry" && (
        <MessageSquare
          className={`h-4 w-4 shrink-0 ${iconColor}`}
          aria-hidden="true"
        />
      )}
      <span>{label}</span>
      {icon === "arrow" && (
        <ArrowRight
          className={`h-4 w-4 shrink-0 transition-transform duration-150 group-hover/btn:translate-x-0.5 ${iconColor}`}
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
