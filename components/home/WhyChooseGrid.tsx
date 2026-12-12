"use client";

import {
  Award,
  BookCheck,
  Compass,
  FileSpreadsheet,
  Laptop,
  Lightbulb,
} from "lucide-react";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import { FlowStagger, FlowStaggerItem } from "@/components/motion/ScrollMotion";

interface WhyChooseItem {
  readonly id: string;
  readonly step: string;
  readonly title: string;
  readonly description: string;
  readonly tag: string;
  readonly icon:
    | "experience"
    | "exams"
    | "concepts"
    | "problem-solving"
    | "practice"
    | "modes";
  readonly featured?: boolean;
}

const WHY_CHOOSE_ITEMS: readonly WhyChooseItem[] = [
  {
    id: "years-of-experience",
    step: "01",
    title: "20 Years of Teaching Experience",
    description: "Extensive experience in competitive examination coaching.",
    tag: "Proven Legacy",
    icon: "experience",
    featured: true,
  },
  {
    id: "expertise-neet-jee",
    step: "02",
    title: "Expertise in NEET & JEE",
    description:
      "Specialized Physics preparation for medical and engineering entrance examinations.",
    tag: "NEET • JEE",
    icon: "exams",
  },
  {
    id: "concept-oriented",
    step: "03",
    title: "Concept-Oriented Teaching",
    description:
      "Focus on understanding fundamental concepts rather than memorizing formulae.",
    tag: "Core Clarity",
    icon: "concepts",
  },
  {
    id: "systematic-problem-solving",
    step: "04",
    title: "Systematic Problem-Solving",
    description:
      "Progressive practice to develop analytical and numerical skills.",
    tag: "Structured Logic",
    icon: "problem-solving",
  },
  {
    id: "comprehensive-practice",
    step: "05",
    title: "Comprehensive Question Practice",
    description:
      "Preparation through examination-level questions and previous year questions.",
    tag: "PYQs & Drills",
    icon: "practice",
  },
  {
    id: "flexible-learning",
    step: "06",
    title: "Flexible Learning Options",
    description:
      "Choose from online live teaching, online recorded video courses and offline classroom coaching.",
    tag: "3 Modes",
    icon: "modes",
  },
] as const;

function PillarIcon({
  name,
  featured,
}: {
  name: WhyChooseItem["icon"];
  featured?: boolean;
}) {
  const iconClass = featured ? "h-5 w-5 text-gold" : "h-5 w-5 text-navy";
  switch (name) {
    case "experience":
      return <Award className={iconClass} aria-hidden="true" />;
    case "exams":
      return <Compass className={iconClass} aria-hidden="true" />;
    case "concepts":
      return <Lightbulb className={iconClass} aria-hidden="true" />;
    case "problem-solving":
      return <FileSpreadsheet className={iconClass} aria-hidden="true" />;
    case "practice":
      return <BookCheck className={iconClass} aria-hidden="true" />;
    case "modes":
      return <Laptop className={iconClass} aria-hidden="true" />;
  }
}

function SubtleCardMotif({
  name,
  featured,
}: {
  name: WhyChooseItem["icon"];
  featured?: boolean;
}) {
  const strokeColor = featured ? "text-gold" : "text-navy";

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -right-2 -top-2 h-24 w-24 ${strokeColor} opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.13]`}
    >
      {name === "experience" && (
        <>
          <circle
            cx="44"
            cy="36"
            r="24"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="44" cy="36" r="14" stroke="#D99A18" strokeWidth="1.5" />
          <circle cx="44" cy="36" r="4" fill="#D99A18" />
        </>
      )}
      {name === "exams" && (
        <>
          <ellipse
            cx="42"
            cy="38"
            rx="28"
            ry="11"
            transform="rotate(-25 42 38)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="42"
            cy="38"
            rx="28"
            ry="11"
            transform="rotate(25 42 38)"
            stroke="#D99A18"
            strokeWidth="1.5"
          />
        </>
      )}
      {name === "concepts" && (
        <>
          <polygon
            points="44,14 20,58 68,58"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="10"
            y1="42"
            x2="33"
            y2="37"
            stroke="#D99A18"
            strokeWidth="1.8"
          />
          <line
            x1="57"
            y1="37"
            x2="76"
            y2="30"
            stroke="#D99A18"
            strokeWidth="1.5"
          />
        </>
      )}
      {name === "problem-solving" && (
        <>
          <path
            d="M14 56 L66 56 L66 20 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="14"
            y1="56"
            x2="66"
            y2="20"
            stroke="#D99A18"
            strokeWidth="1.8"
          />
        </>
      )}
      {name === "practice" && (
        <>
          <path
            d="M12 42 Q 26 18, 40 42 T 68 42"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M12 52 Q 26 28, 40 52 T 68 52"
            stroke="#D99A18"
            strokeWidth="1.4"
          />
        </>
      )}
      {name === "modes" && (
        <>
          <rect
            x="20"
            y="18"
            width="44"
            height="44"
            rx="10"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="42" cy="40" r="10" stroke="#D99A18" strokeWidth="1.6" />
        </>
      )}
    </svg>
  );
}

export function WhyChooseGrid() {
  return (
    <FlowStagger staggerDelay={0.07}>
      <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {WHY_CHOOSE_ITEMS.map((item) => {
          const isFeatured = Boolean(item.featured);

          return (
            <FlowStaggerItem key={item.id} className="flex min-w-0">
              <CornerAccentFrame
                active={isFeatured}
                tone={isFeatured ? "gold" : "dual"}
                className="h-full w-full"
              >
                <article
                  className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 lg:p-7 ${
                    isFeatured
                      ? "border-gold/70 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] text-white shadow-[0_20px_48px_-18px_rgba(6,30,70,0.48)]"
                      : "border-navy/12 bg-white text-navy shadow-[0_12px_32px_-18px_rgba(6,30,70,0.16)] hover:border-gold/75 hover:shadow-[0_22px_46px_-18px_rgba(6,30,70,0.24)]"
                  }`}
                >
                  {/* Top Progress Accent Bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-300 ${
                      isFeatured
                        ? "scale-x-100 bg-linear-to-r from-gold via-[#F3C64F] to-gold"
                        : "scale-x-0 bg-linear-to-r from-navy via-gold to-navy group-hover:scale-x-100"
                    }`}
                  />

                  <SubtleCardMotif name={item.icon} featured={isFeatured} />

                  <div className="relative z-10">
                    {/* Top Row: Icon + Step Number + Concise Tag */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                            isFeatured
                              ? "border-gold/55 bg-white/10"
                              : "border-gold/50 bg-[#FFF9EB]"
                          }`}
                        >
                          <PillarIcon name={item.icon} featured={isFeatured} />
                        </span>

                        <span
                          className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2.5 text-xs font-extrabold tracking-wider transition-colors duration-200 ${
                            isFeatured
                              ? "bg-gold text-navy"
                              : "bg-navy text-white group-hover:bg-gold group-hover:text-navy"
                          }`}
                        >
                          {item.step}
                        </span>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${
                          isFeatured
                            ? "border border-gold/45 bg-white/10 text-gold"
                            : "border border-border-subtle bg-surface-soft text-navy-muted"
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>

                    {/* Title & Approved Copy */}
                    <h3
                      className={`mt-5 text-lg font-extrabold leading-snug tracking-tight sm:text-xl ${
                        isFeatured ? "text-white" : "text-navy"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm leading-relaxed sm:text-[15px] ${
                        isFeatured ? "text-white/85" : "text-navy-muted"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Subtle Signal Track */}
                  <div
                    aria-hidden="true"
                    className={`relative z-10 mt-6 flex items-center gap-2.5 border-t pt-4 ${
                      isFeatured ? "border-white/12" : "border-navy/8"
                    }`}
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
                    <span
                      className={`h-1 flex-1 overflow-hidden rounded-full ${
                        isFeatured ? "bg-white/15" : "bg-navy/10"
                      }`}
                    >
                      <span
                        className={`block h-full rounded-full transition-all duration-300 ${
                          isFeatured
                            ? "w-full bg-gold"
                            : "w-1/2 bg-linear-to-r from-navy to-gold group-hover:w-full"
                        }`}
                      />
                    </span>
                  </div>
                </article>
              </CornerAccentFrame>
            </FlowStaggerItem>
          );
        })}
      </ol>
    </FlowStagger>
  );
}
