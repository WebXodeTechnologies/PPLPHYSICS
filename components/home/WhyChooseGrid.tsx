"use client";

import { useState } from "react";
import {
  Award,
  BookCheck,
  Compass,
  FileSpreadsheet,
  Laptop,
  Lightbulb,
} from "lucide-react";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";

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
}

const WHY_CHOOSE_ITEMS: readonly WhyChooseItem[] = [
  {
    id: "years-of-experience",
    step: "01",
    title: "20 Years of Teaching Experience",
    description: "Extensive experience in competitive examination coaching.",
    tag: "Proven Legacy",
    icon: "experience",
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
  active,
}: {
  name: WhyChooseItem["icon"];
  active: boolean;
}) {
  const iconClass = active ? "h-5 w-5 text-gold" : "h-5 w-5 text-navy";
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
  active,
}: {
  name: WhyChooseItem["icon"];
  active: boolean;
}) {
  const strokeColor = active ? "text-gold" : "text-navy";

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -right-2 -top-2 h-24 w-24 ${strokeColor} transition-opacity duration-300 ${
        active ? "opacity-[0.14]" : "opacity-[0.06] group-hover:opacity-[0.13]"
      }`}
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
  const [activeId, setActiveId] = useState<string>(WHY_CHOOSE_ITEMS[0].id);

  return (
    <ol
      aria-label="Reasons to choose PPL Physics"
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
    >
      {WHY_CHOOSE_ITEMS.map((item) => {
        const isActive = activeId === item.id;

        return (
          <li key={item.id} className="flex min-w-0">
            <CornerAccentFrame
              active={isActive}
              tone={isActive ? "gold" : "dual"}
              className="h-full w-full"
            >
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(item.id)}
                className={`group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:p-6 lg:p-7 ${
                  isActive
                    ? "-translate-y-1 border-gold/75 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] text-white shadow-[0_22px_50px_-18px_rgba(6,30,70,0.52)]"
                    : "border-navy/12 bg-white text-navy shadow-[0_12px_32px_-18px_rgba(6,30,70,0.16)] hover:-translate-y-1 hover:border-gold/75 hover:shadow-[0_22px_46px_-18px_rgba(6,30,70,0.24)]"
                }`}
              >
                {/* Top Progress Accent Bar */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-300 ${
                    isActive
                      ? "scale-x-100 bg-linear-to-r from-gold via-[#F3C64F] to-gold"
                      : "scale-x-0 bg-linear-to-r from-navy via-gold to-navy group-hover:scale-x-100"
                  }`}
                />

                <SubtleCardMotif name={item.icon} active={isActive} />

                <div className="relative z-10 w-full">
                  {/* Top Row: Icon + Step Number + Concise Tag */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                          isActive
                            ? "border-gold/55 bg-white/10"
                            : "border-gold/50 bg-[#FFF9EB]"
                        }`}
                      >
                        <PillarIcon name={item.icon} active={isActive} />
                      </span>

                      <span
                        className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2.5 text-xs font-extrabold tracking-wider transition-colors duration-200 ${
                          isActive
                            ? "bg-gold text-navy"
                            : "bg-navy text-white group-hover:bg-gold group-hover:text-navy"
                        }`}
                      >
                        {item.step}
                      </span>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${
                        isActive
                          ? "border border-gold/45 bg-white/10 text-gold"
                          : "border border-navy/15 bg-surface-soft text-navy"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* Title & Copy (Uniform text-navy when inactive) */}
                  <h3
                    className={`mt-5 text-lg font-extrabold leading-snug tracking-tight sm:text-xl ${
                      isActive ? "text-white" : "text-navy"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed sm:text-[15px] ${
                      isActive ? "text-white/90" : "text-navy"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Bottom Live Signal Track */}
                <div
                  aria-hidden="true"
                  className={`relative z-10 mt-6 flex w-full items-center gap-2.5 border-t pt-4 ${
                    isActive ? "border-white/15" : "border-navy/10"
                  }`}
                >
                  <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                    {isActive && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
                  </span>

                  <span
                    className={`h-1 flex-1 overflow-hidden rounded-full ${
                      isActive ? "bg-white/15" : "bg-navy/10"
                    }`}
                  >
                    <span
                      className={`block h-full rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-full bg-gold"
                          : "w-1/2 bg-linear-to-r from-navy to-gold group-hover:w-full"
                      }`}
                    />
                  </span>
                </div>
              </button>
            </CornerAccentFrame>
          </li>
        );
      })}
    </ol>
  );
}
