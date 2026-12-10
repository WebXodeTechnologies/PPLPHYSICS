import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn("max-w-3xl", isCenter && "mx-auto text-center", className)}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]",
            isDark ? "text-gold" : "text-navy",
          )}
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-gold"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        className={cn(
          "text-[28px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[32px] lg:text-[38px]",
          isDark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-4 text-[15px] leading-[1.7] sm:text-[17px]",
            isDark ? "text-white/80" : "text-navy-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
