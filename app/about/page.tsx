import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { AboutSeoSchema } from "@/components/about/journey/AboutSeoSchema";
import { AboutLiveBackdrop } from "@/components/about/journey/AboutLiveBackdrop";
import { AboutNarrativeColumn } from "@/components/about/journey/AboutNarrativeColumn";
import { TeachingJourneyLedger } from "@/components/about/journey/TeachingJourneyLedger";
import { MissionVisionSection } from "@/components/about/mission/MissionVisionSection";
import { FounderProfileSection } from "@/components/about/founder/FounderProfileSection";
import { MilestonesPhilosophySection } from "@/components/about/founder/MilestonesPhilosophySection";

const ABOUT_TITLE = "About PPL Sir — NEET & JEE Physics Teacher in Namakkal";
const ABOUT_DESCRIPTION =
  "Meet Lakshman Reddy (PPL Sir), founder of PPL Physics in Nallipalayam, Namakkal. Discover his teaching journey, first-principles philosophy, and NEET/JEE Physics mentorship.";

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `${ABOUT_TITLE} | ${SITE_CONFIG.name}`,
    description: ABOUT_DESCRIPTION,
    url: `${SITE_CONFIG.url}/about`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "About Lakshman Reddy (PPL Sir) — PPL Physics Namakkal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${ABOUT_TITLE} | ${SITE_CONFIG.name}`,
    description: ABOUT_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function AboutPage() {
  return (
    <div className="bg-white text-navy">
      <AboutSeoSchema />

      {/* Section 01: About PPL Physics & Teaching Journey */}
      <section
        aria-labelledby="about-ppl-heading"
        className="relative overflow-x-clip py-12 sm:py-18 lg:py-22"
      >
        <AboutLiveBackdrop />

        <Container className="relative z-10">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <AboutNarrativeColumn />
            <TeachingJourneyLedger />
          </div>
        </Container>
      </section>

      {/* Section 02: Vision, Mission, Core Values & Promise */}
      <MissionVisionSection />

      {/* Section 03: Founder Portrait, Biography & Experience */}
      <FounderProfileSection />

      {/* Section 04: Historic 180/180 Milestones & Teaching Philosophy */}
      <MilestonesPhilosophySection />
    </div>
  );
}
