"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function FloatingBackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 320);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className={cn(
        "group fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full",
        "border border-gold/65 bg-navy/95 text-gold backdrop-blur-md",
        "shadow-[0_10px_28px_-6px_rgba(6,30,70,0.55),0_0_16px_rgba(217,154,24,0.22)]",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:scale-105 hover:border-gold hover:bg-linear-to-br hover:from-[#FFF3C4] hover:via-[#F3C64F] hover:to-[#D99A18] hover:text-navy hover:shadow-[0_14px_32px_-6px_rgba(217,154,24,0.45)]",
        "active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp
        className="h-4.5 w-4.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </button>
  );
}
