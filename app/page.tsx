import type { Metadata } from "next";
import { CONTACT_INFO, SITE_CONFIG } from "@/config/site";
import { HeroSection } from "@/components/home/HeroSection";
import { ExperienceHighlightsSection } from "@/components/home/ExperienceHighlightsSection";
import { AboutFounderSection } from "@/components/home/AboutFounderSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { CoursesSection } from "@/components/home/CoursesSection";
import { LearningModesSection } from "@/components/home/LearningModesSection";
import { TeachingMethodologySection } from "@/components/home/TeachingMethodologySection";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | NEET, JEE Main & JEE Advanced Physics Coaching`,
  description: SITE_CONFIG.defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.defaultDescription,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE_CONFIG.name,
  legalName: SITE_CONFIG.legalBrandName,
  slogan: SITE_CONFIG.tagline,
  url: SITE_CONFIG.url,
  telephone: CONTACT_INFO.phone,
  email: CONTACT_INFO.email,
  founder: {
    "@type": "Person",
    name: SITE_CONFIG.founderName,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nallipalayam",
    addressLocality: "Namakkal",
    postalCode: "637003",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <HeroSection />
      <ExperienceHighlightsSection />
      <AboutFounderSection />
      <WhyChooseSection />
      <CoursesSection />
      <LearningModesSection />
      <TeachingMethodologySection />
      <ContactSection />
    </>
  );
}
