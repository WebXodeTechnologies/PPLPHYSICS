import { Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { FlowReveal } from "@/components/motion/ScrollMotion";
import { ExperienceStatsGrid } from "./ExperienceStatsGrid";

export function ExperienceHighlightsSection() {
  const founderCredit = `${SITE_CONFIG.founderName} (${SITE_CONFIG.founderAlias})`;

  return (
    <section
      id="experience-highlights"
      aria-labelledby="experience-highlights-heading"
      className="relative overflow-x-clip border-b border-navy/10 bg-linear-to-b from-[#F8FAFC] via-white to-[#F9FBFE] py-14 sm:py-18 lg:py-22"
    >
      {/* Subtle Ambient Gold Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(217,154,24,0.12),transparent_70%)]"
      />

      <Container className="relative z-10">
        <FlowReveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-[#FFF9EB] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Proven Academic Track Record</span>
          </div>

          <h2
            id="experience-highlights-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            Experience That{" "}
            <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
              Builds Excellence
            </span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-navy/75 sm:text-base lg:text-[17px]">
            Led by{" "}
            <strong className="font-bold text-navy">{founderCredit}</strong>,{" "}
            {SITE_CONFIG.name} brings two decades of dedicated NEET and IIT-JEE
            Physics mentorship across South India.
          </p>
        </FlowReveal>

        <div className="mt-10 sm:mt-12">
          <ExperienceStatsGrid />
        </div>
      </Container>
    </section>
  );
}
