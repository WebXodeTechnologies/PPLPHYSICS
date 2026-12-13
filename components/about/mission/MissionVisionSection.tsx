import { Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MISSION_VISION_CONTENT } from "./about-mission-data";
import { VisionMissionCards } from "./VisionMissionCards";
import { CoreValuesGrid } from "./CoreValuesGrid";
import { OurPromiseBanner } from "./OurPromiseBanner";

export function MissionVisionSection() {
  return (
    <section
      id="mission-vision-values"
      aria-labelledby="mission-vision-heading"
      className="relative overflow-x-clip border-t border-navy/10 bg-linear-to-b from-white via-[#F8FAFC] to-[#FAF7EE] py-14 sm:py-18 lg:py-22"
    >
      {/* Light Paper Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-[#FFF9EB] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy shadow-2xs">
              <Sparkles
                className="h-3.5 w-3.5 text-[#9A6B00]"
                aria-hidden="true"
              />
              <span>{MISSION_VISION_CONTENT.eyebrow}</span>
            </div>

            <h2
              id="mission-vision-heading"
              className="mt-4 text-3xl font-black tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.14]"
            >
              <span>{MISSION_VISION_CONTENT.headingLead} </span>
              <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
                {MISSION_VISION_CONTENT.headingAccent}
              </span>
            </h2>

            <p className="mt-3 text-sm font-medium leading-relaxed text-navy/80 sm:text-base">
              {MISSION_VISION_CONTENT.subtext}
            </p>
          </div>

          {/* 1. Vision & Mission Split */}
          <div className="mt-10 sm:mt-12">
            <VisionMissionCards />
          </div>

          {/* 2. Six Core Values Grid */}
          <CoreValuesGrid />

          {/* 3. Our Promise Banner */}
          <OurPromiseBanner />
        </div>
      </Container>
    </section>
  );
}
