"use client";

import { Suspense, useState } from "react";
import { Logs, X } from "lucide-react";
import { HEADER_CTA } from "@/config/navigation";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/common/BrandMark";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import { TopAnnouncementBar } from "./TopAnnouncementBar";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full shadow-[0_4px_24px_-8px_rgba(6,30,70,0.08)]">
      {/* Top Sliding Promo & Tagline Bar */}
      <TopAnnouncementBar />

      {/* Main White Navigation Bar with Gold Accent Border */}
      <div className="border-b-2 border-gold/55 bg-white/95 backdrop-blur-md">
        <Container>
          <div className="flex h-20 items-center justify-between gap-4 sm:h-22 lg:h-24">
            <BrandMark variant="dark" />

            <Suspense fallback={<div className="hidden h-9 w-96 lg:block" />}>
              <DesktopNav />
            </Suspense>

            {/* Right Action Cluster */}
            <div className="hidden items-center gap-3 lg:flex">
              <GoldCtaButton href={HEADER_CTA.href}>
                {HEADER_CTA.label}
              </GoldCtaButton>
            </div>

            {/* Mobile Menu Toggle (Logs / X) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold/60 bg-surface-soft text-navy transition-colors hover:border-gold hover:bg-gold-soft lg:hidden"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Logs className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>
      </div>

      {mobileMenuOpen && (
        <Suspense fallback={null}>
          <MobileMenu onClose={() => setMobileMenuOpen(false)} />
        </Suspense>
      )}
    </header>
  );
}
