"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ArrowUpRight,
  Atom,
  Compass,
  Award,
  X,
} from "lucide-react";
import {
  HEADER_CTA,
  PRIMARY_NAVIGATION,
  SERVICES_DROPDOWN_ITEMS,
  type ServiceDropdownItem,
} from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { BrandMark } from "@/components/common/BrandMark";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  onClose: () => void;
}

const COURSE_ICONS: Record<ServiceDropdownItem["id"], typeof Atom> = {
  "neet-physics": Atom,
  "jee-main-physics": Compass,
  "jee-advanced-physics": Award,
};

export function MobileMenu({ onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [servicesExpanded, setServicesExpanded] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  const isActiveRoute = (href: string): boolean => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="animate-drawer-from-right fixed inset-0 z-50 flex h-dvh w-screen flex-col justify-between overflow-y-auto bg-white px-5 pb-8 pt-4 will-change-transform sm:px-8 lg:hidden"
    >
      <div>
        {/* Full-Screen Drawer Top Bar */}
        <div className="flex items-center justify-between border-b border-gold/40 pb-4">
          <div onClick={onClose}>
            <BrandMark variant="dark" />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold/60 bg-surface-soft text-navy transition-all duration-200 hover:scale-105 hover:border-gold hover:bg-gold-soft"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Mobile navigation"
          className="mt-6 flex flex-col space-y-2"
        >
          {PRIMARY_NAVIGATION.map((item) => {
            const active = isActiveRoute(item.href);

            if (item.href === "/services") {
              return (
                <div
                  key={item.href}
                  className={cn(
                    "overflow-hidden rounded-xl border transition-colors",
                    active
                      ? "border-gold/60 bg-surface-soft/80"
                      : "border-gold/30 bg-surface-soft/70",
                  )}
                >
                  <div className="flex min-h-12 items-center justify-between pr-3">
                    <Link
                      href="/services"
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex-1 px-4 py-3 text-left text-base font-semibold transition-colors",
                        active
                          ? "text-navy"
                          : "text-navy-muted hover:text-navy",
                      )}
                    >
                      {item.label}
                    </Link>

                    <button
                      type="button"
                      onClick={() => setServicesExpanded((prev) => !prev)}
                      aria-expanded={servicesExpanded}
                      aria-label="Toggle Physics courses"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gold/45 bg-linear-to-br from-[#FFF8E6] via-[#F7E5B4] to-[#E9C87B] text-navy shadow-2xs"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-navy transition-transform duration-200",
                          servicesExpanded && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {servicesExpanded && (
                    <div className="space-y-1.5 border-t border-gold/20 bg-white px-3 py-3">
                      {SERVICES_DROPDOWN_ITEMS.map((course) => {
                        const Icon = COURSE_ICONS[course.id];
                        return (
                          <Link
                            key={course.id}
                            href={course.href}
                            onClick={onClose}
                            className="group flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-all duration-200 hover:bg-surface-soft"
                          >
                            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-linear-to-br from-[#FFF9EB] via-[#F6E3B0] to-[#E6C26E] text-navy shadow-[0_2px_8px_-2px_rgba(217,154,24,0.35),inset_0_1px_0_rgba(255,255,255,0.85)] transition-transform duration-200 group-hover:scale-105">
                              <Icon
                                className="h-4 w-4 text-navy transition-colors duration-200 group-hover:text-gold-hover"
                                aria-hidden="true"
                              />
                            </span>
                            <div className="min-w-0 flex-1">
                              <span className="block font-semibold text-navy transition-colors group-hover:text-gold-hover">
                                {course.label}
                              </span>
                              <span className="block text-[11px] font-medium text-navy-muted">
                                {course.badge}
                              </span>
                            </div>
                          </Link>
                        );
                      })}

                      <div className="border-t border-border-subtle pt-2">
                        <Link
                          href="/services"
                          onClick={onClose}
                          className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-bold text-navy transition-colors hover:bg-surface-soft hover:text-gold-hover"
                        >
                          <span>Explore All Physics Courses</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-gold"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-12 items-center rounded-xl border-l-2 px-4 py-3 text-base font-semibold transition-colors",
                  active
                    ? "border-gold bg-surface-soft text-navy"
                    : "border-transparent text-navy-muted hover:bg-surface-soft hover:text-navy",
                )}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Shining Gold CTA + Brand Tagline */}
      <div className="mt-8 border-t border-gold/30 pt-5">
        <GoldCtaButton
          href={HEADER_CTA.href}
          onClick={onClose}
          className="w-full"
        >
          {HEADER_CTA.label}
        </GoldCtaButton>

        <p className="mt-4 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-muted">
          {SITE_CONFIG.name} &bull; {SITE_CONFIG.taglineUppercase}
        </p>
      </div>
    </div>
  );
}
