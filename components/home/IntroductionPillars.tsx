"use client";

import { Atom, Compass, Layers } from "lucide-react";
import { FlowStagger, FlowStaggerItem } from "@/components/motion/ScrollMotion";

interface LearningPillar {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly summary: string;
  readonly icon: "atom" | "layers" | "compass";
}

const LEARNING_PILLARS: readonly LearningPillar[] = [
  {
    id: "first-principles",
    index: "01",
    title: "Concept-First Theory",
    summary:
      "Every topic starts from physical intuition and core laws so formulas make logical sense before solving problems.",
    icon: "atom",
  },
  {
    id: "structured-practice",
    index: "02",
    title: "Theory to PYQ Progression",
    summary:
      "Move step by step from illustrative examples and level-wise exercises to Previous Year Questions and revision.",
    icon: "layers",
  },
  {
    id: "exam-alignment",
    index: "03",
    title: "NEET & JEE Focus",
    summary:
      "Combines the conceptual depth of IIT-JEE preparation with examination-oriented NEET Physics expertise.",
    icon: "compass",
  },
] as const;

function PillarIcon({ name }: { name: LearningPillar["icon"] }) {
  switch (name) {
    case "atom":
      return <Atom className="h-5 w-5 text-gold" aria-hidden="true" />;
    case "layers":
      return <Layers className="h-5 w-5 text-gold" aria-hidden="true" />;
    case "compass":
      return <Compass className="h-5 w-5 text-gold" aria-hidden="true" />;
  }
}

export function IntroductionPillars() {
  return (
    <FlowStagger
      staggerDelay={0.1}
      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
    >
      {LEARNING_PILLARS.map((pillar) => (
        <FlowStaggerItem key={pillar.id} className="flex min-w-0">
          <article className="group relative flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-navy/12 bg-white p-5 shadow-[0_10px_28px_-18px_rgba(6,30,70,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_18px_36px_-18px_rgba(6,30,70,0.26)]">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-navy via-gold to-navy transition-transform duration-300 group-hover:scale-x-100"
            />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/45 bg-[#FFF9EB] transition-transform duration-300 group-hover:scale-105">
                  <PillarIcon name={pillar.icon} />
                </span>
                <span className="text-xs font-extrabold tracking-widest text-navy/40 transition-colors group-hover:text-gold">
                  {pillar.index}
                </span>
              </div>

              <h3 className="mt-4 text-base font-extrabold tracking-tight text-navy">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-black sm:text-sm">
                {pillar.summary}
              </p>
            </div>
          </article>
        </FlowStaggerItem>
      ))}
    </FlowStagger>
  );
}
