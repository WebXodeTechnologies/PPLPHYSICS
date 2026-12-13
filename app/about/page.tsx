import { Container } from "@/components/ui/Container";
import { aboutMetadata } from "@/components/about/journey/about-journey-data";
import { AboutSeoSchema } from "@/components/about/journey/AboutSeoSchema";
import { AboutLiveBackdrop } from "@/components/about/journey/AboutLiveBackdrop";
import { AboutNarrativeColumn } from "@/components/about/journey/AboutNarrativeColumn";
import { TeachingJourneyLedger } from "@/components/about/journey/TeachingJourneyLedger";
import { MissionVisionSection } from "@/components/about/mission/MissionVisionSection";
import { FounderProfileSection } from "@/components/about/founder/FounderProfileSection";
import { MilestonesPhilosophySection } from "@/components/about/founder/MilestonesPhilosophySection";

export const metadata = aboutMetadata;

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-white text-navy">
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
    </main>
  );
}
