import { Container } from "@/components/ui/Container";
import { aboutMetadata } from "@/components/about/journey/about-journey-data";
import { AboutSeoSchema } from "@/components/about/journey/AboutSeoSchema";
import { AboutLiveBackdrop } from "@/components/about/journey/AboutLiveBackdrop";
import { AboutNarrativeColumn } from "@/components/about/journey/AboutNarrativeColumn";
import { TeachingJourneyLedger } from "@/components/about/journey/TeachingJourneyLedger";

export const metadata = aboutMetadata;

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-white text-navy">
      <AboutSeoSchema />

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
    </main>
  );
}
