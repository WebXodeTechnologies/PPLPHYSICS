import { Suspense } from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { ContactHeroSection } from "@/components/contact/ContactHeroSection";
import { ContactEnquirySection } from "@/components/contact/ContactEnquirySection";

export const metadata: Metadata = {
  title: "Contact Us | PPL Physics",
  description:
    "Are you ready to crack your career? Connect with PPL Physics for NEET, JEE Main, and JEE Advanced Physics coaching across online and offline learning modes.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact Us | ${SITE_CONFIG.name}`,
    description:
      "Connect with PPL Physics to learn more about our NEET, JEE Main, and JEE Advanced Physics programs.",
    url: `${SITE_CONFIG.url}/contact`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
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
