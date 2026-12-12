"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Target,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  METHODOLOGY_JSON_LD,
  METHODOLOGY_STEPS,
} from "./methodology/methodology-data";
import { FeaturedStageVisual } from "./methodology/MethodologyVisuals";
import { MethodologyStaircase } from "./methodology/MethodologyStaircase";

export function TeachingMethodologySection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const listRef = useRef<HTMLDivElement>(null);

  const activeStep = METHODOLOGY_STEPS[activeIndex] ?? METHODOLOGY_STEPS[0];

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  const goPrev = () =>
    setActiveIndex((prev) =>
      prev === 0 ? METHODOLOGY_STEPS.length - 1 : prev - 1,
    );

  const goNext = () =>
    setActiveIndex((prev) =>
      prev === METHODOLOGY_STEPS.length - 1 ? 0 : prev + 1,
    );

  return (
    <section
      id="teaching-methodology"
      aria-labelledby="methodology-heading"
      className="relative overflow-x-clip border-b border-black/12 bg-linear-to-b from-[#F5F7FB] via-[#FFFDF7] to-[#FAF7EE] py-16 sm:py-22 lg:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(METHODOLOGY_JSON_LD),
        }}
      />

      {/* Light Paper Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]"
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-white px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-black shadow-2xs">
            <Compass
              className="h-3.5 w-3.5 text-[#9A6B00]"
              aria-hidden="true"
            />
            Teaching Methodology
          </span>

          <h2
            id="methodology-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            Physics Is Better{" "}
            <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
              Understood, Not Memorized.
            </span>
          </h2>

          <p className="mt-3 text-sm font-medium leading-relaxed text-black sm:text-base lg:text-[17px]">
            At PPL Physics, we believe strong conceptual understanding is the
            foundation of competitive examination success. Our systematic
            teaching approach helps students progress through:
          </p>
        </motion.div>

        {/* Timeline Stack + Active Lab Diagram & Goal */}
        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-8 sm:mt-14 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div ref={listRef} className="lg:col-span-7">
            <MethodologyStaircase
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
              progress={smoothProgress}
            />
          </div>

          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            {/* Active Visual Stage Card */}
            <div className="rounded-3xl border border-black/12 bg-white p-6 shadow-[0_16px_40px_-20px_rgba(6,30,70,0.22)] sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-gold/65 bg-[#FFF9EB] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black">
                  Step {activeStep.step} / 07
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous step"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-black/15 text-black transition-colors hover:bg-[#FAF7EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next step"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-black/15 text-black transition-colors hover:bg-[#FAF7EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <FeaturedStageVisual kind={activeStep.visualKind} />
                <p className="mt-2 text-center text-[11px] font-bold text-[#9A6B00]">
                  {activeStep.caption}
                </p>
              </div>

              <h3 className="mt-4 text-xl font-extrabold tracking-tight text-black sm:text-2xl">
                {activeStep.title}
              </h3>

              <p className="mt-2 text-sm font-medium leading-relaxed text-black">
                {activeStep.summary}
              </p>

              <p className="mt-4 flex items-start gap-2.5 border-t border-black/10 pt-3.5 text-xs font-bold leading-snug text-navy sm:text-sm">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B00]"
                  aria-hidden="true"
                />
                <span>{activeStep.studentGain}</span>
              </p>
            </div>

            {/* Our Goal Banner */}
            <div className="rounded-3xl border border-gold/65 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] p-6 text-white shadow-[0_20px_48px_-18px_rgba(6,30,70,0.45)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold text-black">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
                  Our Goal
                </span>
              </div>

              <p className="mt-3.5 text-lg font-extrabold leading-snug tracking-tight text-white sm:text-xl">
                Develop the ability to understand, analyse and apply Physics
                concepts confidently.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
