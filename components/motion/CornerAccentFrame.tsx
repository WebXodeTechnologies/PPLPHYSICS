"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface CornerAccentFrameProps {
  children: ReactNode;
  className?: string;
  active?: boolean;
  tone?: "gold" | "navy" | "dual";
}

export function CornerAccentFrame({
  children,
  className = "",
  active = false,
  tone = "dual",
}: CornerAccentFrameProps) {
  const prefersReducedMotion = useReducedMotion();

  const cornerColorClass =
    tone === "navy"
      ? active
        ? "border-gold"
        : "border-navy/70 group-hover/frame:border-gold"
      : tone === "gold"
        ? "border-gold group-hover/frame:border-gold-hover"
        : active
          ? "border-gold"
          : "border-gold/75 group-hover/frame:border-gold";

  const bracketVariants = {
    rest: { x: 0, y: 0, scale: 1 },
    hover: { x: -3, y: -3, scale: 1.12 },
    active: { x: -3, y: -3, scale: 1.14 },
  };

  if (prefersReducedMotion) {
    return (
      <div className={`group/frame relative rounded-3xl ${className}`}>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -left-1 -top-1 z-20 h-3.5 w-3.5 rounded-tl-xl border-l-[2.5px] border-t-[2.5px] ${cornerColorClass}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -right-1 -top-1 z-20 h-3.5 w-3.5 rounded-tr-xl border-r-[2.5px] border-t-[2.5px] ${cornerColorClass}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-1 -left-1 z-20 h-3.5 w-3.5 rounded-bl-xl border-b-[2.5px] border-l-[2.5px] ${cornerColorClass}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-1 -right-1 z-20 h-3.5 w-3.5 rounded-br-xl border-b-[2.5px] border-r-[2.5px] ${cornerColorClass}`}
        />
        <div className="relative z-10 h-full w-full rounded-3xl">
          {children}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate={active ? "active" : "rest"}
      className={`group/frame relative rounded-3xl ${className}`}
    >
      {/* Subtle Outer Border Glow on Hover / Active */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[-1.5px] rounded-[25px] border transition-all duration-300 ${
          active
            ? "border-gold/85 shadow-[0_0_24px_-4px_rgba(217,154,24,0.45)]"
            : "border-transparent group-hover/frame:border-gold/50 group-hover/frame:shadow-[0_0_20px_-6px_rgba(217,154,24,0.28)]"
        }`}
      />

      {/* Top-Left Corner Bracket */}
      <motion.span
        aria-hidden="true"
        variants={bracketVariants}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className={`pointer-events-none absolute -left-1 -top-1 z-20 h-3.5 w-3.5 rounded-tl-xl border-l-[2.5px] border-t-[2.5px] ${cornerColorClass}`}
      />

      {/* Top-Right Corner Bracket */}
      <motion.span
        aria-hidden="true"
        variants={{
          rest: { x: 0, y: 0, scale: 1 },
          hover: { x: 3, y: -3, scale: 1.12 },
          active: { x: 3, y: -3, scale: 1.14 },
        }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className={`pointer-events-none absolute -right-1 -top-1 z-20 h-3.5 w-3.5 rounded-tr-xl border-r-[2.5px] border-t-[2.5px] ${cornerColorClass}`}
      />

      {/* Bottom-Left Corner Bracket */}
      <motion.span
        aria-hidden="true"
        variants={{
          rest: { x: 0, y: 0, scale: 1 },
          hover: { x: -3, y: 3, scale: 1.12 },
          active: { x: -3, y: 3, scale: 1.14 },
        }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className={`pointer-events-none absolute -bottom-1 -left-1 z-20 h-3.5 w-3.5 rounded-bl-xl border-b-[2.5px] border-l-[2.5px] ${cornerColorClass}`}
      />

      {/* Bottom-Right Corner Bracket */}
      <motion.span
        aria-hidden="true"
        variants={{
          rest: { x: 0, y: 0, scale: 1 },
          hover: { x: 3, y: 3, scale: 1.12 },
          active: { x: 3, y: 3, scale: 1.14 },
        }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className={`pointer-events-none absolute -bottom-1 -right-1 z-20 h-3.5 w-3.5 rounded-br-xl border-b-[2.5px] border-r-[2.5px] ${cornerColorClass}`}
      />

      {/* Inner Content (no overflow-hidden so card shadows and hover lift are not clipped) */}
      <div className="relative z-10 h-full w-full rounded-3xl">{children}</div>
    </motion.div>
  );
}
