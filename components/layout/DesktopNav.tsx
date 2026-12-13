"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ArrowUpRight,
  Atom,
  Compass,
  Award,
  BookOpen,
} from "lucide-react";
import {
  PRIMARY_NAVIGATION,
  SERVICES_DROPDOWN_ITEMS,
  type ServiceDropdownItem,
} from "@/config/navigation";
import { cn } from "@/lib/utils";

const COURSE_ICONS: Record<ServiceDropdownItem["id"], typeof Atom> = {
  "neet-physics": Atom,
  "jee-main-physics": Compass,
  "jee-advanced-physics": Award,
};

export function DesktopNav() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const servicesOpen = openForPath === pathname;

  const setServicesOpen = (next: boolean) => {
    setOpenForPath(next ? pathname : null);
  };

  useEffect(() => {
    if (!servicesOpen) return;

    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenForPath(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenForPath(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [servicesOpen]);

  const isActiveRoute = (href: string): boolean => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden items-center gap-1 lg:flex xl:gap-2"
    >
      {PRIMARY_NAVIGATION.map((item) => {
        const active = isActiveRoute(item.href);

        if (item.href === "/services") {
          return (
            <div
              key={item.href}
              ref={dropdownRef}
              className="relative inline-flex items-center"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                onClick={() => setServicesOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative inline-flex items-center rounded-lg py-2 pl-3.5 pr-1 text-[15px] font-semibold",
                  "transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.04] active:scale-[0.98]",
                  active || servicesOpen
                    ? "text-navy"
                    : "text-navy-muted hover:text-navy",
                )}
              >
                <span>{item.label}</span>
                <span
                  className={cn(
                    "absolute inset-x-3.5 bottom-0.5 h-[2.5px] origin-center rounded-full bg-gold transition-transform duration-200 ease-out",
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                aria-label="Toggle Physics courses menu"
                className="inline-flex h-8 w-7 cursor-pointer items-center justify-center rounded-lg text-navy-muted transition-colors hover:bg-surface-soft hover:text-navy"
              >
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200 ease-out",
                    servicesOpen || active
                      ? "text-gold"
                      : "text-navy-muted hover:text-gold",
                    servicesOpen && "rotate-180 scale-110",
                  )}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  aria-label="Physics Courses"
                  className="absolute left-1/2 top-full z-50 w-107.5 -translate-x-1/2 pt-2.5"
                >
                  <div className="origin-top overflow-hidden rounded-2xl border border-gold/65 bg-white shadow-[0_24px_56px_-12px_rgba(6,30,70,0.22)] transition-all duration-200 ease-out">
                    {/* Top Gold Accent Line */}
                    <div
                      className="h-1 w-full bg-linear-to-r from-navy via-gold to-gold-hover"
                      aria-hidden="true"
                    />

                    <div className="p-3">
                      <div className="mb-2 flex items-center justify-between px-3 pt-1">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-muted">
                          Physics Coaching Programs
                        </span>
                        <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy ring-1 ring-gold/40">
                          Online &amp; Offline
                        </span>
                      </div>

                      <div className="space-y-1">
                        {SERVICES_DROPDOWN_ITEMS.map((course) => {
                          const Icon = COURSE_ICONS[course.id];
                          return (
                            <Link
                              key={course.id}
                              role="menuitem"
                              href={course.href}
                              onClick={() => setServicesOpen(false)}
                              className="group flex items-start gap-3.5 rounded-xl border border-transparent p-3 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.01] hover:border-gold/55 hover:bg-surface-soft hover:shadow-xs"
                            >
                              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-gold-soft text-navy transition-all duration-200 group-hover:scale-105 group-hover:bg-navy group-hover:text-gold">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                              </span>

                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-bold text-navy">
                                    {course.label}
                                  </span>
                                  <span className="text-[11px] font-semibold text-gold-hover transition-transform duration-200 group-hover:translate-x-0.5">
                                    {course.badge}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-xs leading-relaxed text-navy-muted">
                                  {course.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    {/* Dropdown Footer Bar */}
                    <div className="flex items-center justify-between border-t border-border-subtle bg-surface-soft px-5 py-3">
                      <Link
                        href="/services#teaching-methodology"
                        onClick={() => setServicesOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-muted transition-all duration-150 hover:scale-[1.02] hover:text-navy"
                      >
                        <BookOpen
                          className="h-3.5 w-3.5 text-gold"
                          aria-hidden="true"
                        />
                        <span>Teaching Methodology</span>
                      </Link>

                      <Link
                        href="/services"
                        onClick={() => setServicesOpen(false)}
                        className="group/all inline-flex items-center gap-1 text-xs font-bold text-navy transition-all duration-150 hover:scale-[1.03] hover:text-gold-hover"
                      >
                        <span>View All Courses</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-gold transition-transform duration-150 group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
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
            aria-current={active ? "page" : undefined}
            className={cn(
              "group relative rounded-lg px-3.5 py-2 text-[15px] font-semibold",
              "transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.04] active:scale-[0.98]",
              active ? "text-navy" : "text-navy-muted hover:text-navy",
            )}
          >
            <span>{item.label}</span>
            <span
              className={cn(
                "absolute inset-x-3.5 bottom-0.5 h-[2.5px] origin-center rounded-full bg-gold transition-transform duration-200 ease-out",
                active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
              )}
              aria-hidden="true"
            />
          </Link>
        );
      })}
    </nav>
  );
}
