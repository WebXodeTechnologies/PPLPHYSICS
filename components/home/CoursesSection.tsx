"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Atom,
  Check,
  Compass,
  Gauge,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import { FlowReveal } from "@/components/motion/ScrollMotion";

interface CourseProgram {
  readonly id: "neet-physics" | "jee-main-physics" | "jee-advanced-physics";
  readonly step: string;
  readonly title: string;
  readonly whoIsItFor: string;
  readonly summary: string;
  readonly ctaLabel: string;
  readonly href: string;
  readonly featured?: boolean;
  readonly formula: string;
  readonly formulaMeaning: string;
  readonly highlights: readonly string[];
  readonly icon: "neet" | "jee-main" | "jee-adv";
}

const COURSE_PROGRAMS: readonly CourseProgram[] = [
  {
    id: "neet-physics",
    step: "01",
    title: "NEET Physics",
    whoIsItFor: "For future doctors aiming for high Physics scores",
    summary:
      "Develop strong fundamentals, improve numerical accuracy and prepare systematically for NEET Physics.",
    ctaLabel: "Explore NEET Physics",
    href: "/courses/neet-physics",
    formula: "1/f = (n − 1)(1/R₁ − 1/R₂)",
    formulaMeaning: "Lens maker relation — understanding sign & medium changes",
    highlights: [
      "Clear explanation of every Class 11 & 12 NCERT concept",
      "Step-by-step practice to cut calculation and sign mistakes",
      "Regular NEET-pattern tests and past paper practice",
    ],
    icon: "neet",
  },
  {
    id: "jee-main-physics",
    step: "02",
    title: "JEE Main Physics",
    whoIsItFor: "For engineering aspirants building speed & accuracy",
    summary:
      "Strengthen your concepts and develop efficient problem-solving techniques for JEE Main.",
    ctaLabel: "Explore JEE Main",
    href: "/courses/jee-main-physics",
    featured: true,
    formula: "R = (u² sin 2θ) / g",
    formulaMeaning:
      "Projectile range — linking angle, speed, and time of flight",
    highlights: [
      "Concept-first teaching so formulas make logical sense",
      "Smart methods to solve numericals cleanly under time pressure",
      "Topic-wise drills and JEE Main previous year questions",
    ],
    icon: "jee-main",
  },
  {
    id: "jee-advanced-physics",
    step: "03",
    title: "JEE Advanced Physics",
    whoIsItFor: "For students tackling deep, multi-concept problems",
    summary:
      "Develop deeper conceptual understanding and analytical thinking to solve challenging Physics problems.",
    ctaLabel: "Explore JEE Advanced",
    href: "/courses/jee-advanced-physics",
    formula: "∮ E · dA = Q_enc / ε₀",
    formulaMeaning: "Gauss's law — using symmetry to simplify complex fields",
    highlights: [
      "Deep analytical training for unfamiliar, multi-step questions",
      "Connecting mechanics, electricity, magnetism, and optics",
      "Guided breakdown of tough problems from first principles",
    ],
    icon: "jee-adv",
  },
] as const;

const COURSES_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "PPL Physics Specialized Coaching Programs",
  description:
    "Dedicated NEET Physics, JEE Main Physics, and JEE Advanced Physics coaching programs led by experienced Physics faculty.",
  itemListElement: COURSE_PROGRAMS.map((course, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Course",
      name: course.title,
      description: course.summary,
      provider: {
        "@type": "EducationalOrganization",
        name: "PPL Physics",
      },
      url: `https://pplphysics.com${course.href}`,
    },
  })),
};

function TrackDiagram({
  icon,
  isDark,
}: {
  icon: CourseProgram["icon"];
  isDark: boolean;
}) {
  const mainStroke = isDark ? "#D99A18" : "#061E46";
  const accentStroke = isDark ? "#F3C34E" : "#B87D0B";
  const guideStroke = isDark ? "rgba(255,255,255,0.28)" : "rgba(6,30,70,0.2)";

  switch (icon) {
    case "neet":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 54"
          fill="none"
          className="h-12 w-full"
        >
          <line
            x1="10"
            y1="27"
            x2="190"
            y2="27"
            stroke={guideStroke}
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <path
            d="M 14 27 L 56 27 L 68 9 L 80 45 L 92 15 L 104 35 L 116 27 L 186 27"
            stroke={mainStroke}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="152" cy="27" r="4.5" fill={accentStroke} />
        </svg>
      );

    case "jee-main":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 54"
          fill="none"
          className="h-12 w-full"
        >
          <line
            x1="14"
            y1="45"
            x2="186"
            y2="45"
            stroke={guideStroke}
            strokeWidth="1.4"
          />
          <path
            d="M 24 45 Q 100 -8, 176 45"
            stroke={mainStroke}
            strokeWidth="2.3"
            strokeDasharray="5 4"
          />
          <line
            x1="24"
            y1="45"
            x2="66"
            y2="16"
            stroke={accentStroke}
            strokeWidth="2"
          />
          <circle cx="100" cy="18.5" r="4.5" fill="#D99A18" />
        </svg>
      );

    case "jee-adv":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 54"
          fill="none"
          className="h-12 w-full"
        >
          <ellipse
            cx="100"
            cy="27"
            rx="70"
            ry="17"
            stroke={guideStroke}
            strokeWidth="1.4"
          />
          <ellipse
            cx="100"
            cy="27"
            rx="42"
            ry="17"
            transform="rotate(-24 100 27)"
            stroke={mainStroke}
            strokeWidth="2"
          />
          <circle cx="100" cy="27" r="5" fill="#D99A18" />
          <circle cx="146" cy="16" r="3.5" fill={accentStroke} />
        </svg>
      );
  }
}

function ProgramIcon({
  icon,
  isDark,
}: {
  icon: CourseProgram["icon"];
  isDark: boolean;
}) {
  const iconClass = isDark ? "h-5 w-5 text-gold" : "h-5 w-5 text-navy";
  switch (icon) {
    case "neet":
      return <Activity className={iconClass} aria-hidden="true" />;
    case "jee-main":
      return <Gauge className={iconClass} aria-hidden="true" />;
    case "jee-adv":
      return <Atom className={iconClass} aria-hidden="true" />;
  }
}

export function CoursesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] =
    useState<CourseProgram["id"]>("jee-main-physics");

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="relative overflow-x-clip border-b border-black/12 bg-linear-to-b from-[#F5F7FB] via-[#FFFDF7] to-[#FAF7EE] py-16 sm:py-22 lg:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COURSES_JSON_LD) }}
      />

      {/* Light Paper Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]"
      />

      <Container className="relative z-10">
        {/* Clear, Direct Section Header */}
        <FlowReveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-white px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-black shadow-2xs">
            <Compass
              className="h-3.5 w-3.5 text-[#9A6B00]"
              aria-hidden="true"
            />
            Courses
          </span>

          <h2
            id="courses-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            Specialized Physics{" "}
            <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
              Coaching Programs
            </span>
          </h2>

          <p className="mt-3 text-sm font-medium leading-relaxed text-black sm:text-base lg:text-[17px]">
            Build conceptual clarity and strengthen your problem-solving
            abilities with dedicated Physics preparation programs.
          </p>

          {/* Simple Interactive Course Selector */}
          <div
            role="tablist"
            aria-label="Choose a Physics course to highlight"
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-black/12 bg-white p-1.5 shadow-xs"
          >
            {COURSE_PROGRAMS.map((program) => {
              const selected = activeId === program.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(program.id)}
                  className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-4 sm:text-sm ${
                    selected
                      ? "bg-navy text-white"
                      : "text-black hover:bg-[#FFF9EB]"
                  }`}
                >
                  {program.title}
                </button>
              );
            })}
          </div>
        </FlowReveal>

        {/* 3-Column Program Cards */}
        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-7 sm:mt-14 sm:gap-8 lg:grid-cols-3 lg:items-stretch lg:gap-7">
          {COURSE_PROGRAMS.map((program, idx) => {
            const isDark = activeId === program.id;

            return (
              <motion.div
                key={program.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: -6,
                        scale: 1.015,
                        transition: {
                          type: "spring",
                          stiffness: 320,
                          damping: 22,
                        },
                      }
                }
                onClick={() => setActiveId(program.id)}
                className="flex"
              >
                <CornerAccentFrame
                  active={isDark}
                  tone={isDark ? "gold" : "dual"}
                  className="flex w-full"
                >
                  <article
                    aria-labelledby={`course-title-${program.id}`}
                    className={`relative flex h-full w-full cursor-pointer flex-col p-6 transition-colors duration-300 sm:p-7 ${
                      isDark
                        ? "bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] text-white shadow-[0_24px_56px_-18px_rgba(6,30,70,0.5)]"
                        : "bg-white text-black shadow-[0_14px_36px_-20px_rgba(6,30,70,0.2)] hover:shadow-[0_22px_48px_-18px_rgba(6,30,70,0.28)]"
                    }`}
                  >
                    {/* Header Row: Step + Icon + Popular Tag */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
                            isDark
                              ? "border-gold/60 bg-white/10"
                              : "border-gold/65 bg-[#FFF9EB]"
                          }`}
                        >
                          <ProgramIcon icon={program.icon} isDark={isDark} />
                        </span>

                        <span
                          className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2.5 text-xs font-black ${
                            isDark ? "bg-gold text-black" : "bg-navy text-white"
                          }`}
                        >
                          {program.step}
                        </span>
                      </div>

                      {program.featured && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                            isDark
                              ? "bg-gold text-black"
                              : "border border-gold/65 bg-[#FFF9EB] text-black"
                          }`}
                        >
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Most Popular
                        </span>
                      )}
                    </div>

                    {/* Title & Plain-Language Fit */}
                    <h3
                      id={`course-title-${program.id}`}
                      className={`mt-5 text-2xl font-extrabold tracking-tight ${
                        isDark ? "text-white" : "text-black"
                      }`}
                    >
                      {program.title}
                    </h3>

                    <p
                      className={`mt-1 text-xs font-bold ${
                        isDark ? "text-gold" : "text-[#9A6B00]"
                      }`}
                    >
                      {program.whoIsItFor}
                    </p>

                    <p
                      className={`mt-3 text-sm font-medium leading-relaxed ${
                        isDark ? "text-white/90" : "text-black"
                      }`}
                    >
                      {program.summary}
                    </p>

                    {/* Formula + Diagram in Everyday Words */}
                    <div
                      className={`mt-5 rounded-2xl border p-3.5 ${
                        isDark
                          ? "border-white/15 bg-white/5"
                          : "border-black/10 bg-[#FAF7EE]"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider ${
                            isDark ? "text-white/70" : "text-black/65"
                          }`}
                        >
                          Sample Concept
                        </span>
                        <span
                          className={`font-serif text-sm font-bold italic ${
                            isDark ? "text-gold" : "text-black"
                          }`}
                        >
                          {program.formula}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          isDark ? "text-white/80" : "text-black/80"
                        }`}
                      >
                        {program.formulaMeaning}
                      </p>
                      <div className="mt-2">
                        <TrackDiagram icon={program.icon} isDark={isDark} />
                      </div>
                    </div>

                    {/* Simple Bullet Points */}
                    <ul
                      className={`mt-5 space-y-2.5 text-sm font-medium ${
                        isDark ? "text-white/90" : "text-black"
                      }`}
                    >
                      {program.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isDark ? "text-gold" : "text-navy"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Bottom Action Button */}
                    <div className="mt-auto pt-6">
                      <Link
                        href={program.href}
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                          isDark
                            ? "bg-gold text-black hover:bg-[#E7A922]"
                            : "bg-navy text-white hover:bg-[#0D3270]"
                        }`}
                      >
                        <span>{program.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </CornerAccentFrame>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
