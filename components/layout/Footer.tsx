"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import type { IconType } from "react-icons";
import {
  PRIMARY_NAVIGATION,
  COURSES_DROPDOWN_ITEMS,
} from "@/config/navigation";
import { CONTACT_INFO, SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/common/BrandMark";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";

interface SocialItem {
  key: "youtube" | "instagram";
  label: string;
  href: string | null;
  icon: IconType;
  hoverClassName: string;
}

const SOCIAL_ITEMS: SocialItem[] = [
  {
    key: "youtube",
    label: "YouTube",
    href: SITE_CONFIG.socials.youtube,
    icon: FaYoutube,
    hoverClassName:
      "hover:border-[#FF0000] hover:bg-[#FF0000] hover:text-white hover:shadow-[0_10px_24px_-6px_rgba(255,0,0,0.65)]",
  },
  {
    key: "instagram",
    label: "Instagram",
    href: SITE_CONFIG.socials.instagram,
    icon: FaInstagram,
    hoverClassName:
      "hover:border-transparent hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white hover:shadow-[0_10px_24px_-6px_rgba(221,42,123,0.65)]",
  },
];

const ACTIVE_SOCIAL_ITEMS = SOCIAL_ITEMS.filter(
  (item): item is SocialItem & { href: string } =>
    typeof item.href === "string" && item.href.trim().length > 0,
);

export function Footer() {
  const founderCredit = `${SITE_CONFIG.founderName} (${SITE_CONFIG.founderAlias})`;
  const regionsLabel = SITE_CONFIG.serviceRegions.join(" • ");
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative bg-navy text-white">
      <Container className="relative">
        {/* CLS-Safe Pre-Footer Admissions Card */}
        <div className="-mt-10 mb-8 rounded-3xl border border-gold/55 bg-linear-to-br from-[#0A295C] via-navy to-[#041430] p-6 shadow-[0_28px_64px_-16px_rgba(4,20,48,0.65)] sm:p-9 lg:p-11">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:gap-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>January 2027 Admissions Open</span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-[1.18]">
                Ready to Master Physics{" "}
                <span className="bg-linear-to-r from-[#FFF3C4] via-[#F3C64F] to-[#D99A18] bg-clip-text text-transparent">
                  From Concepts to Ranks?
                </span>
              </h2>

              <p className="mt-3 text-sm leading-[1.7] text-white/80 sm:text-base">
                Personal 1:1 Physics checkup &amp; NEET/JEE study plan session
                with{" "}
                <span className="font-semibold text-white">
                  {founderCredit}
                </span>{" "}
                to map your NEET or JEE Physics roadmap.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <GoldCtaButton href="/contact" className="w-full sm:w-auto">
                Book Free Guidance Call
              </GoldCtaButton>

              <Link
                href="/courses"
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-white/10 hover:text-gold"
              >
                <span>Explore Courses</span>
                <ArrowUpRight
                  className="h-4 w-4 text-gold"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Main 4-Column Bento Grid */}
        <div className="grid grid-cols-1 gap-10 pb-12 pt-2 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Identity, Regions & Social Icons */}
          <div className="min-w-0 lg:col-span-4">
            <BrandMark variant="light" />

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              First-principles NEET, JEE Main, and JEE Advanced Physics
              mentorship by{" "}
              <strong className="font-semibold text-white">
                {founderCredit}
              </strong>
              . Designed for deep intuition, structured problem-solving, and
              consistent rank improvement.
            </p>

            {/* Active Social Media Icons */}
            {ACTIVE_SOCIAL_ITEMS.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {ACTIVE_SOCIAL_ITEMS.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.key}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow PPL Physics on ${social.label}`}
                      className={`group inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold/35 bg-white/5 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 ${social.hoverClassName}`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            )}

            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-gold/30 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                Regions:
              </span>
              <span>{regionsLabel}</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="min-w-0 lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PRIMARY_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-white/80 transition-all duration-200 hover:translate-x-1 hover:text-gold"
                  >
                    <TrendingUp
                      className="h-3.5 w-3.5 shrink-0 text-gold/65 transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:text-gold"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Physics Programs */}
          <div className="min-w-0 lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
              Physics Programs
            </h3>
            <ul className="mt-4 space-y-3">
              {COURSES_DROPDOWN_ITEMS.map((course) => (
                <li key={course.id}>
                  <Link
                    href={course.href}
                    className="group flex cursor-pointer flex-col rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition-all duration-200 hover:border-gold/50 hover:bg-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-white transition-colors group-hover:text-gold">
                        {course.label}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-gold/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="mt-0.5 text-[11px] font-medium text-white/60">
                      {course.badge}
                    </span>
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  href="/courses#teaching-methodology"
                  className="inline-flex cursor-pointer items-center gap-1.5 pt-1 text-xs font-semibold text-gold/90 transition-colors hover:text-white"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Conceptual Learning</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Admissions & Direct Contact */}
          <div className="min-w-0 lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
              Admissions Desk
            </h3>

            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-linear-to-br from-[#FFF9EB] via-[#F6E3B0] to-[#E6C26E] text-navy">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    Phone / WhatsApp
                  </span>
                  {CONTACT_INFO.phone ? (
                    <a
                      href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                      className="cursor-pointer font-semibold text-white transition-colors hover:text-gold"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-white/70">
                      {CONTACT_INFO.pendingLabel}
                    </span>
                  )}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-linear-to-br from-[#FFF9EB] via-[#F6E3B0] to-[#E6C26E] text-navy">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    Email Us
                  </span>
                  {CONTACT_INFO.email ? (
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="cursor-pointer wrap-break-word font-semibold text-white transition-colors hover:text-gold"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-white/70">
                      {CONTACT_INFO.pendingLabel}
                    </span>
                  )}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-linear-to-br from-[#FFF9EB] via-[#F6E3B0] to-[#E6C26E] text-navy">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    Location
                  </span>
                  <span className="text-xs leading-relaxed text-white/85">
                    {CONTACT_INFO.classroomAddress ?? CONTACT_INFO.pendingLabel}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive Framer Motion Brand Wordmark */}
        <div className="mb-10 mt-2 flex justify-center border-t border-white/10 pt-8">
          <motion.span
            initial={{ opacity: 0.25, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            whileHover={{ y: -4, scale: 1.03 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="inline-block cursor-pointer select-none text-center text-[clamp(2.25rem,8vw,6rem)] font-black uppercase tracking-[0.14em] leading-none text-white/25 transition-all duration-300 hover:bg-linear-to-r hover:from-[#FFF3C4] hover:via-[#F3C64F] hover:to-[#D99A18] hover:bg-clip-text hover:text-transparent hover:drop-shadow-[0_0_28px_rgba(217,154,24,0.65)]"
          >
            {SITE_CONFIG.legalBrandName || "PPL PHYSICS"}
          </motion.span>
        </div>

        {/* Bottom Copyright, Clickable Legal Links & Centered Developer Credit */}
        <div className="grid grid-cols-1 items-center gap-3 border-t border-white/10 pb-8 pt-6 text-xs text-white/65 md:grid-cols-3">
          <p className="whitespace-nowrap text-center transition-colors duration-200 hover:text-white/90 md:text-left">
            &copy; {currentYear}{" "}
            <span className="font-semibold text-white/85">
              {SITE_CONFIG.name}
            </span>
            . All rights reserved.
          </p>

          <div className="flex items-center justify-center">
            <a
              href="https://www.webxode.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap py-1 text-white/75 transition-colors duration-200 hover:text-white"
            >
              <span>Designed &amp; developed with</span>
              <motion.span
                aria-label="love"
                whileHover={{ scale: 1.3 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="inline-block"
              >
                ❤️
              </motion.span>
              <span>by</span>
              <span className="relative font-semibold tracking-wide text-white/90 transition-all duration-300 group-hover:bg-linear-to-r group-hover:from-[#FFF3C4] group-hover:via-[#F3C64F] group-hover:to-[#D99A18] group-hover:bg-clip-text group-hover:text-transparent">
                {SITE_CONFIG.developerName}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-linear-to-r from-[#FFF3C4] via-[#F3C64F] to-[#D99A18] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </span>
            </a>
          </div>

          <nav
            aria-label="Legal navigation"
            className="flex items-center justify-center gap-6 whitespace-nowrap md:justify-end"
          >
            <Link
              href="/privacy-policy"
              className="group relative inline-flex cursor-pointer items-center py-1 font-medium text-white/75 transition-colors duration-200 hover:text-gold"
            >
              <span>Privacy Policy</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>

            <Link
              href="/terms-of-service"
              className="group relative inline-flex cursor-pointer items-center py-1 font-medium text-white/75 transition-colors duration-200 hover:text-gold"
            >
              <span>Terms of Service</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
