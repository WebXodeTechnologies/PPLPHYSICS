import { Suspense } from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { ContactHeroSection } from "@/components/contact/ContactHeroSection";
import { ContactEnquirySection } from "@/components/contact/ContactEnquirySection";

const CONTACT_TITLE = "Contact PPL Physics — Admissions Desk";
const CONTACT_DESCRIPTION =
  "Book a 1:1 Physics guidance call with PPL Sir. Visit our Nallipalayam, Namakkal centre or call +91 99123 78646 for NEET, JEE Main & JEE Advanced admissions.";

export const metadata: Metadata = {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `${CONTACT_TITLE} | ${SITE_CONFIG.name}`,
    description: CONTACT_DESCRIPTION,
    url: `${SITE_CONFIG.url}/contact`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact PPL Physics — NEET & JEE Admissions in Namakkal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CONTACT_TITLE} | ${SITE_CONFIG.name}`,
    description: CONTACT_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function ContactPage() {
  return (
    <div className="bg-white text-navy">
      <ContactHeroSection />
      <Suspense
        fallback={
          <section
            aria-label="Send Us an Enquiry"
            className="bg-white py-14 sm:py-18"
          >
            <div className="mx-auto max-w-6xl px-4 text-sm font-semibold text-navy/75">
              Loading enquiry section...
            </div>
          </section>
        }
      >
        <ContactEnquirySection />
      </Suspense>
    </div>
  );
}
