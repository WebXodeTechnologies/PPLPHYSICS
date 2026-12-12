"use client";

import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="group inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-navy"
    >
      <span>Back to Top</span>
      <ArrowUp
        className="h-3.5 w-3.5 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-navy"
        aria-hidden="true"
      />
    </button>
  );
}
