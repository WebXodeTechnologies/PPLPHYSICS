"use client";

import { Award, Building2, GraduationCap, MapPinned } from "lucide-react";
import { FlowStagger, FlowStaggerItem } from "@/components/motion/ScrollMotion";

export interface ExperienceHighlightItem {
  readonly id: string;
  readonly metric: string;
  readonly label: string;
  readonly detail: string;
  readonly icon: "award" | "states" | "institution" | "neet";
}

const EXPERIENCE_HIGHLIGHTS: readonly ExperienceHighlightItem[] = [
  {
    id: "total-experience",
    metric: "20 Years",
    label: "Physics Teaching Experience",
    detail:
      "Two decades of mentoring competitive exam aspirants from first principles.",
    icon: "award",
  },
  {
    id: "regional-reach",
    metric: "3 States",
    label: "Andhra Pradesh, Karnataka & Tamil Nadu",
    detail: "Proven classroom and academic leadership across South India.",
    icon: "states",
  },
  {
    id: "narayana-tenure",
    metric: "13 Years",
    label: "Teaching Experience at Narayana Educational Institutions",
    detail: "Dedicated IIT-JEE Main & Advanced Physics coaching foundation.",
    icon: "institution",
  },
  {
    id: "neet-tenure",
    metric: "7 Years",
    label: "NEET Physics Coaching Experience",
    detail: "Focused medical entrance preparation in Tamil Nadu.",
    icon: "neet",
  },
] as const;

function StatIcon({ name }: { name: ExperienceHighlightItem["icon"] }) {
  switch (name) {
    case "award":
      return <Award className="h-5 w-5 text-gold" aria-hidden="true" />;
    case "states":
      return <MapPinned className="h-5 w-5 text-gold" aria-hidden="true" />;
    case "institution":
      return <Building2 className="h-5 w-5 text-gold" aria-hidden="true" />;
    case "neet":
      return <GraduationCap className="h-5 w-5 text-gold" aria-hidden="true" />;
  }
}

export function ExperienceStatsGrid() {
  return (
    <FlowStagger
      staggerDelay={0.09}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {EXPERIENCE_HIGHLIGHTS.map((item) => (
        <FlowStaggerItem key={item.id} className="flex min-w-0">
          <article className="group relative flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-navy/12 bg-white p-6 shadow-[0_14px_34px_-20px_rgba(6,30,70,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/75 hover:shadow-[0_22px_44px_-20px_rgba(6,30,70,0.28)]">
            {/* Subtle Gold Top Bar Reveal on Hover */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-navy via-gold to-navy transition-transform duration-300 group-hover:scale-x-100"
            />

            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/45 bg-[#FFF9EB] transition-transform duration-300 group-hover:scale-105">
                  <StatIcon name={item.icon} />
                </span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-gold/60 transition-colors group-hover:bg-gold"
                />
              </div>

              <p className="mt-5 bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-4xl">
                {item.metric}
              </p>

              <h3 className="mt-2 text-base font-extrabold leading-snug text-navy">
                {item.label}
              </h3>
            </div>

            <p className="mt-3 border-t border-navy/8 pt-3 text-xs leading-relaxed text-navy/70 sm:text-sm">
              {item.detail}
            </p>
          </article>
        </FlowStaggerItem>
      ))}
    </FlowStagger>
  );
}
