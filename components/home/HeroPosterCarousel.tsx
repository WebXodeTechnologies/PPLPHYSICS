"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Atom,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  GraduationCap,
  Laptop,
} from "lucide-react";

export interface PromoPosterSlide {
  id: string;
  slideNumber: string;
  badge: string;
  kicker: string;
  headline: string;
  highlight: string;
  description: string;
  bullets: readonly string[];
  footerNote: string;
  ctaLabel: string;
  ctaHref: string;
  icon: "atom" | "compass" | "laptop" | "graduation";
}

export const PROMO_POSTER_SLIDES: readonly PromoPosterSlide[] = [
  {
    id: "neet-physics-poster",
    slideNumber: "01 / 04",
    badge: "NEET Physics",
    kicker: "PPL Physics • Medical Track",
    headline: "Build Strong Physics",
    highlight: "Concepts for NEET",
    description:
      "Clear theory explanations, formula applications, and step-by-step numerical problem practice.",
    bullets: [
      "Fundamental concepts & detailed theory",
      "Level-wise practice & Previous Year Questions",
    ],
    footerNote: "Mentored by Lakshman Reddy (PPL Sir)",
    ctaLabel: "View NEET Course",
    ctaHref: "/services#neet-physics",
    icon: "atom",
  },
  {
    id: "jee-main-poster",
    slideNumber: "02 / 04",
    badge: "JEE Main Physics",
    kicker: "PPL Physics • Engineering Track",
    headline: "Systematic Problem",
    highlight: "Solving for JEE Main",
    description:
      "Strengthen analytical thinking with illustrative examples and chapter-wise revision.",
    bullets: [
      "Formulae & structured applications",
      "Previous Year Questions (PYQs) practice",
    ],
    footerNote: "Online Live • Recorded • Classroom",
    ctaLabel: "View JEE Main Course",
    ctaHref: "/services#jee-main-physics",
    icon: "compass",
  },
  {
    id: "jee-advanced-poster",
    slideNumber: "03 / 04",
    badge: "JEE Advanced",
    kicker: "PPL Physics • Advanced Track",
    headline: "Deep Conceptual Mastery",
    highlight: "for JEE Advanced",
    description:
      "Multi-concept problem analysis built from fundamental principles rather than rote shortcuts.",
    bullets: [
      "In-depth theory & multi-step derivations",
      "Graded advanced problem-solving sets",
    ],
    footerNote: "From Concepts to Ranks",
    ctaLabel: "View JEE Advanced",
    ctaHref: "/services#jee-advanced-physics",
    icon: "graduation",
  },
  {
    id: "learning-modes-poster",
    slideNumber: "04 / 04",
    badge: "Learning Modes",
    kicker: "PPL Physics • Flexible Batches",
    headline: "Choose How You Learn",
    highlight: "With PPL Sir",
    description:
      "Attend live interactive classes, study with recorded video courses, or join offline classroom sessions.",
    bullets: [
      "Online Live Teaching & Recorded Courses",
      "Offline Classroom Coaching in Namakkal",
    ],
    footerNote: "Enquiries Open • Phase 1",
    ctaLabel: "Enquire Now",
    ctaHref: "/contact",
    icon: "laptop",
  },
] as const;

function PosterIcon({ name }: { name: PromoPosterSlide["icon"] }) {
  switch (name) {
    case "atom":
      return <Atom className="h-5 w-5 text-gold" aria-hidden="true" />;
    case "compass":
      return <Compass className="h-5 w-5 text-gold" aria-hidden="true" />;
    case "graduation":
      return <GraduationCap className="h-5 w-5 text-gold" aria-hidden="true" />;
    case "laptop":
      return <Laptop className="h-5 w-5 text-gold" aria-hidden="true" />;
  }
}

export function HeroPosterCarousel() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const currentSlide = PROMO_POSTER_SLIDES[activeIndex];

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? PROMO_POSTER_SLIDES.length - 1 : prev - 1,
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) =>
      prev === PROMO_POSTER_SLIDES.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <aside
      aria-label="Promotional posters carousel"
      className="min-w-0 lg:col-span-5"
    >
      <div className="mx-auto w-full max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-none">
        <div className="overflow-hidden rounded-3xl border border-gold/60 bg-white/95 shadow-[0_24px_60px_-18px_rgba(6,30,70,0.28)] backdrop-blur-sm">
          {/* Poster Top Ribbon */}
          <div className="flex items-center justify-between gap-2 border-b border-gold/30 bg-linear-to-r from-[#FFFDF7] via-[#FFF6DD] to-[#FFFDF7] px-4 py-3 sm:px-6 sm:py-3.5">
            <span className="inline-flex min-w-0 items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-navy">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-gold"
              />
              <span className="truncate">{currentSlide.badge}</span>
            </span>

            <span className="shrink-0 rounded-full border border-gold/55 bg-white px-2.5 py-0.5 text-[11px] font-bold text-navy">
              {currentSlide.slideNumber}
            </span>
          </div>

          {/* Fixed-Min-Height Poster Canvas to Prevent CLS */}
          <div className="relative min-h-85 p-5 sm:min-h-87.5 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -14 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold">
                      {currentSlide.kicker}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/50 bg-[#FFF9EB]">
                      <PosterIcon name={currentSlide.icon} />
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-extrabold leading-tight tracking-tight text-navy sm:text-2xl lg:text-[26px]">
                    {currentSlide.headline}{" "}
                    <span className="block bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
                      {currentSlide.highlight}
                    </span>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-navy/75">
                    {currentSlide.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {currentSlide.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 rounded-xl border border-gold/25 bg-[#FFFDF8] px-3.5 py-2.5 text-xs font-semibold text-navy sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 pt-4">
                  <span className="text-[11px] font-semibold text-navy/65">
                    {currentSlide.footerNote}
                  </span>

                  <Link
                    href={currentSlide.ctaHref}
                    className="group inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-navy transition-colors hover:text-gold"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-gold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Controls Footer with Accessible Touch Targets */}
          <div className="flex items-center justify-between border-t border-navy/10 bg-[#F9FAFC] px-4 py-3 sm:px-6">
            <div
              role="tablist"
              aria-label="Select promotional poster slide"
              className="flex items-center gap-1"
            >
              {PROMO_POSTER_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Poster ${idx + 1}: ${slide.badge}`}
                    onClick={() => setActiveIndex(idx)}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? "w-7 bg-gold"
                          : "w-2.5 bg-navy/25 hover:bg-navy/45"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous poster"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next poster"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
