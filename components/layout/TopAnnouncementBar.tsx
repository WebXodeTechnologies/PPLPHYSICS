"use client";

import Link from "next/link";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { TOP_BAR_ANNOUNCEMENTS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";

export function TopAnnouncementBar() {
  const tickerTrack = [...TOP_BAR_ANNOUNCEMENTS, ...TOP_BAR_ANNOUNCEMENTS];

  return (
    <div className="relative overflow-hidden border-b border-gold/45 bg-navy text-white">
      {/* Ambient Gold Shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(217,154,24,0.2),transparent_45%),radial-gradient(circle_at_85%_50%,rgba(217,154,24,0.16),transparent_45%)]"
      />

      <Container className="relative">
        <div className="flex h-10 items-center gap-3 sm:gap-5">
          {/* Left Anchored Brand Tagline with Animated Sparkle */}
          <div className="relative z-10 flex shrink-0 items-center gap-2 pr-2 sm:pr-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-gold drop-shadow-[0_0_10px_rgba(217,154,24,0.45)] sm:text-xs">
              <Sparkles
                className="h-3.5 w-3.5 shrink-0 animate-pulse text-gold drop-shadow-[0_0_8px_rgba(217,154,24,0.8)]"
                aria-hidden="true"
              />
              <span>{SITE_CONFIG.taglineUppercase}</span>
            </span>

            <span
              aria-hidden="true"
              className="ml-2 hidden h-4 w-px bg-linear-to-b from-transparent via-gold/60 to-transparent sm:inline-block"
            />
          </div>

          {/* Right Continuous Sliding Promo & Batch News Marquee */}
          <div
            className="group relative min-w-0 flex-1 overflow-hidden mask-[linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
            aria-label="Latest PPL Physics batch and academic announcements"
          >
            <div className="animate-top-ticker items-center gap-8">
              {tickerTrack.map((item, idx) => {
                const isDuplicate = idx >= TOP_BAR_ANNOUNCEMENTS.length;
                return (
                  <Link
                    key={`${item.id}-${idx}`}
                    href={item.href}
                    tabIndex={isDuplicate ? -1 : undefined}
                    aria-hidden={isDuplicate ? true : undefined}
                    className="group/item inline-flex shrink-0 items-center gap-2.5 py-1 text-xs font-medium text-white/90 transition-colors hover:text-white"
                  >
                    <span className="rounded-full border border-gold/55 bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold shadow-[0_0_12px_rgba(217,154,24,0.28)] transition-all duration-200 group-hover/item:border-gold group-hover/item:bg-gold group-hover/item:text-navy">
                      {item.tag}
                    </span>

                    <span className="whitespace-nowrap tracking-[0.01em] text-white/90 transition-colors group-hover/item:text-gold">
                      {item.text}
                    </span>

                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-gold/80 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-gold"
                      aria-hidden="true"
                    />

                    <span
                      aria-hidden="true"
                      className="ml-3 h-1 w-1 rounded-full bg-gold/45"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
