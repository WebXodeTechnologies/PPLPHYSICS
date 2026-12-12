import { Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FlowReveal } from "@/components/motion/ScrollMotion";
import { WhyChoosePhysicsBackdrop } from "./WhyChoosePhysicsBackdrop";
import { WhyChooseGrid } from "./WhyChooseGrid";
import { WhyChooseCtaBanner } from "./WhyChooseCtaBanner";

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-ppl-physics"
      aria-labelledby="why-choose-heading"
      className="relative overflow-x-clip border-b border-navy/10 bg-linear-to-b from-[#FAFBFD] via-white to-[#F4F6F9] py-14 sm:py-18 lg:py-24"
    >
      <WhyChoosePhysicsBackdrop />

      <Container className="relative z-10">
        <FlowReveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-[#FFF9EB] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>The PPL Physics Advantage</span>
          </div>

          <h2
            id="why-choose-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            Why Choose{" "}
            <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
              PPL Physics?
            </span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-navy-muted sm:text-base lg:text-[17px]">
            Dedicated NEET and JEE Physics coaching built on conceptual depth,
            structured problem-solving practice, and flexible learning modes.
          </p>
        </FlowReveal>

        <div className="mt-10 sm:mt-12">
          <WhyChooseGrid />
        </div>

        <div className="mt-10 sm:mt-12">
          <WhyChooseCtaBanner />
        </div>
      </Container>
    </section>
  );
}
