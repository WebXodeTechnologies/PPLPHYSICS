import Link from "next/link";
import { PRIMARY_NAVIGATION } from "@/config/navigation";
import { CONTACT_INFO, SITE_CONFIG } from "@/config/site";
import { SOCIAL_LINKS } from "@/config/social-links";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/common/BrandMark";

const PROGRAM_LINKS = [
  { label: "NEET Physics", href: "/services#neet-physics" },
  { label: "JEE Main Physics", href: "/services#jee-main-physics" },
  { label: "JEE Advanced Physics", href: "/services#jee-advanced-physics" },
  { label: "Teaching Methodology", href: "/services#teaching-methodology" },
];

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-4">
            <BrandMark variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-[1.7] text-white/80">
              Specialized Physics coaching for NEET, JEE Main and JEE Advanced
              aspirants, led by{" "}
              <span className="font-semibold text-white">
                {SITE_CONFIG.founderName} ({SITE_CONFIG.founderAlias})
              </span>
              .
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              {SITE_CONFIG.name} – {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gold">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRIMARY_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gold">
              Physics Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PROGRAM_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Connect */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gold">
              Contact &amp; Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <span className="font-medium text-white">
                  Phone / WhatsApp:
                </span>{" "}
                {CONTACT_INFO.phone ? (
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="transition-colors hover:text-gold"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                ) : (
                  <span className="text-white/60">
                    {CONTACT_INFO.pendingLabel}
                  </span>
                )}
              </li>
              <li>
                <span className="font-medium text-white">Email:</span>{" "}
                {CONTACT_INFO.email ? (
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="transition-colors hover:text-gold"
                  >
                    {CONTACT_INFO.email}
                  </a>
                ) : (
                  <span className="text-white/60">
                    {CONTACT_INFO.pendingLabel}
                  </span>
                )}
              </li>
              <li>
                <span className="font-medium text-white">Location:</span>{" "}
                <span>
                  {CONTACT_INFO.classroomAddress || CONTACT_INFO.pendingLabel}
                </span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) =>
                social.href ? (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-gold hover:text-gold"
                  >
                    {social.platform}
                  </a>
                ) : (
                  <span
                    key={social.platform}
                    title={social.statusLabel}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/50"
                  >
                    {social.platform}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row">
          <p>
            © {COPYRIGHT_YEAR} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <span className="font-medium text-white/85">
              {SITE_CONFIG.developerName}
            </span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
