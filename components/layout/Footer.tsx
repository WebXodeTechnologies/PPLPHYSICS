"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  BookOpen,
  Video,
  Camera,
  Briefcase,
  Send,
  TrendingUp,
} from "lucide-react";
import {
  PRIMARY_NAVIGATION,
  SERVICES_DROPDOWN_ITEMS,
} from "@/config/navigation";
import { CONTACT_INFO, SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/common/BrandMark";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";

const SOCIAL_ITEMS = [
  {
    key: "youtube" as const,
    label: "YouTube",
    href: SITE_CONFIG.socials.youtube,
    icon: Video,
  },
  {
    key: "instagram" as const,
    label: "Instagram",
    href: SITE_CONFIG.socials.instagram,
    icon: Camera,
  },
  {
    key: "linkedin" as const,
    label: "LinkedIn",
    href: SITE_CONFIG.socials.linkedin,
    icon: Briefcase,
  },
  {
    key: "telegram" as const,
    label: "Telegram",
    href: SITE_CONFIG.socials.telegram,
    icon: Send,
  },
];

export function Footer() {
  const founderCredit = `${SITE_CONFIG.founderName} (${SITE_CONFIG.founderAlias})`;
  const regionsLabel = SITE_CONFIG.serviceRegions.join(" • ");

  return (
    <footer className="relative mt-24 bg-navy text-white">
      {/* Top Metallic Gold Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-linear-to-r from-navy via-gold to-navy"
      />

      {/* Ambient Radial Gold & Navy Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_15%_10%,rgba(217,154,24,0.14),transparent_42%),radial-gradient(circle_at_88%_85%,rgba(217,154,24,0.12),transparent_45%)]"
      />

      <Container className="relative">
        {/* Elevated Pre-Footer Admissions Bento Card */}
        <div className="-translate-y-12 rounded-3xl border border-gold/55 bg-linear-to-br from-[#0A295C] via-navy to-[#041430] p-6 shadow-[0_28px_64px_-16px_rgba(4,20,48,0.65)] sm:p-9 lg:p-11">
          <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>January 2027 Admissions Open</span>
              </div>

              <h2 className="mt-3.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-[1.18]">
                Ready to Master Physics{" "}
                <span className="bg-linear-to-r from-[#FFF3C4] via-[#F3C64F] to-[#D99A18] bg-clip-text text-transparent">
                  From Concepts to Ranks?
                </span>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
                Personal 1:1 Physics checkup & NEET/JEE study plan session with
                <span className="font-semibold text-white ml-2">
                  {founderCredit}
                </span>
                to map your NEET or JEE Physics roadmap.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <GoldCtaButton href="/contact" className="w-full sm:w-auto">
                Book Free Guidance Call
              </GoldCtaButton>

              <Link
                href="/services"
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
          <div className="lg:col-span-4">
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

            {/* Social Media Icons (Ready for URLs later) */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {SOCIAL_ITEMS.map((social) => {
                const Icon = social.icon;
                const sharedClasses =
                  "group inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-white/5 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-linear-to-br hover:from-[#FFF8E6] hover:via-[#F7E5B4] hover:to-[#E9C87B] hover:text-navy";

                if (social.href) {
                  return (
                    <a
                      key={social.key}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow PPL Physics on ${social.label}`}
                      className={`${sharedClasses} cursor-pointer`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                }

                return (
                  <span
                    key={social.key}
                    role="img"
                    aria-label={`${social.label} link coming soon`}
                    title={`${social.label} — Coming soon`}
                    className={`${sharedClasses} cursor-default`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                );
              })}
            </div>

            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-gold/30 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                Regions:
              </span>
              <span>{regionsLabel}</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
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
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
              Physics Programs
            </h3>
            <ul className="mt-4 space-y-3">
              {SERVICES_DROPDOWN_ITEMS.map((course) => (
                <li key={course.id}>
                  <Link
                    href={course.href}
                    className="group flex cursor-pointer flex-col rounded-xl border border-white/10 bg-white/3 px-3.5 py-2.5 transition-all duration-200 hover:border-gold/50 hover:bg-white/7"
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
                  href="/services#teaching-methodology"
                  className="inline-flex cursor-pointer items-center gap-1.5 pt-1 text-xs font-semibold text-gold/90 transition-colors hover:text-white"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Conceptual Learning</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Admissions & Direct Contact */}
          <div className="lg:col-span-3">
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
                      className="cursor-pointer break-all font-semibold text-white transition-colors hover:text-gold"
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

        {/* Interactive Framer Motion Brand Wordmark with Extra Spacing Below */}
        <div className="mb-10 mt-2 flex justify-center border-t border-white/10 pt-8">
          <motion.span
            initial={{ opacity: 0, y: 18, letterSpacing: "0.08em" }}
            whileInView={{ opacity: 1, y: 0, letterSpacing: "0.16em" }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ y: -4, scale: 1.03 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="inline-block cursor-pointer select-none text-center text-[clamp(2.25rem,8vw,6rem)] font-black uppercase leading-none text-white/25 transition-all duration-300 hover:bg-linear-to-r hover:from-[#FFF3C4] hover:via-[#F3C64F] hover:to-[#D99A18] hover:bg-clip-text hover:text-transparent hover:drop-shadow-[0_0_28px_rgba(217,154,24,0.65)]"
          >
            {SITE_CONFIG.legalBrandName || "PPL PHYSICS"}
          </motion.span>
        </div>

        {/* Bottom Copyright, Clickable Legal Links & Centered Developer Credit */}
        <div className="flex flex-col items-center gap-4 border-t border-white/10 pb-8 pt-6 text-xs text-white/65">
          <div className="flex w-full flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="transition-colors duration-200 hover:text-white/90">
              &copy; 2026{" "}
              <span className="font-semibold text-white/85">
                {SITE_CONFIG.name}
              </span>
              . All rights reserved.
            </p>

            <nav
              aria-label="Legal navigation"
              className="flex flex-wrap items-center justify-center gap-6"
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

          {/* Centered Developer Attribution Link */}
          <div className="pt-1 text-center">
            <a
              href="https://www.webxode.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex cursor-pointer items-center gap-1.5 py-1 text-white/75 transition-colors duration-200 hover:text-white"
            >
              <span>Developed with</span>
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
        </div>
      </Container>
    </footer>
  );
}
