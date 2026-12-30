import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { HeroSection } from "@/components/home/HeroSection";
import { ExperienceHighlightsSection } from "@/components/home/ExperienceHighlightsSection";
import { AboutFounderSection } from "@/components/home/AboutFounderSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { CoursesSection } from "@/components/home/CoursesSection";
import { LearningModesSection } from "@/components/home/LearningModesSection";
import { TeachingMethodologySection } from "@/components/home/TeachingMethodologySection";
import { ContactSection } from "@/components/home/ContactSection";

const HOME_TITLE = `${SITE_CONFIG.name} | NEET & JEE Physics Coaching in Namakkal`;

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: SITE_CONFIG.defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_TITLE,
    description: SITE_CONFIG.defaultDescription,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — NEET & JEE Physics Coaching in Namakkal`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: SITE_CONFIG.defaultDescription,
    images: ["/og-image.png"],
  },
};

export default function Home() {
  return (
    <>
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
