"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  CheckCircle2,
  Compass,
  Laptop,
  PlayCircle,
  School,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";

interface CarouselSlide {
  id: string;
  eyebrow: string;
  bannerTitle: string;
  bannerSummary: string;
  ctaText: string;
  ctaHref: string;
  tiles: readonly {
    title: string;
    subtitle: string;
    href: string;
    icon: "atom" | "book" | "compass" | "live" | "recorded" | "classroom";
  }[];
}

const CAROUSEL_SLIDES: readonly CarouselSlide[] = [
  {
    id: "courses-showcase",
    eyebrow: "Exam Tracks • NEET & JEE",
    bannerTitle: "Focused Physics Preparation for Every Exam Stage",
    bannerSummary:
      "Structured conceptual guidance tailored to NEET Physics, JEE Main Physics, and JEE Advanced Physics.",
    ctaText: "View All Courses",
    ctaHref: "/services",
    tiles: [
      {
        title: "NEET Physics",
        subtitle:
          "Strong core concepts, theory clarity & structured numerical practice",
        href: "/services",
        icon: "atom",
      },
      {
        title: "JEE Main Physics",
        subtitle:
          "Analytical problem solving, formulae application & PYQ practice",
        href: "/services",
        icon: "book",
      },
      {
        title: "JEE Advanced Physics",
        subtitle:
          "Deep conceptual synthesis, multi-step reasoning & rigorous drills",
        href: "/services",
        icon: "compass",
      },
    ],
  },
  {
    id: "learning-modes-showcase",
    eyebrow: "Learning Modes • Flexible Delivery",
    bannerTitle: "Learn Live, Recorded, or In Classroom with PPL Sir",
    bannerSummary:
      "Choose the format that fits your study routine while following the same disciplined Physics curriculum.",
    ctaText: "Enquire About Modes",
    ctaHref: "/contact",
    tiles: [
      {
        title: "Online Live Teaching",
        subtitle: "Interactive guided sessions with clear concept explanations",
        href: "/services",
        icon: "live",
      },
      {
        title: "Online Recorded Video Courses",
        subtitle:
          "Revisit theory, illustrative examples & revision at your pace",
        href: "/services",
        icon: "recorded",
      },
      {
        title: "Offline Classroom Coaching",
        subtitle: "In-person focused learning & structured study discipline",
        href: "/services",
        icon: "classroom",
      },
    ],
  },
] as const;

function TileIcon({ name }: { name: CarouselSlide["tiles"][number]["icon"] }) {
  switch (name) {
    case "atom":
      return <Atom className="h-4.5 w-4.5 text-gold" aria-hidden="true" />;
    case "book":
      return <BookOpen className="h-4.5 w-4.5 text-gold" aria-hidden="true" />;
    case "compass":
      return <Compass className="h-4.5 w-4.5 text-gold" aria-hidden="true" />;
    case "live":
      return <Laptop className="h-4.5 w-4.5 text-gold" aria-hidden="true" />;
    case "recorded":
      return (
        <PlayCircle className="h-4.5 w-4.5 text-gold" aria-hidden="true" />
      );
    case "classroom":
      return <School className="h-4.5 w-4.5 text-gold" aria-hidden="true" />;
  }
}

export function PromoCarouselSection() {
  const [index, setIndex] = useState(0);
  const slide = CAROUSEL_SLIDES[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? CAROUSEL_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === CAROUSEL_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      aria-labelledby="showcase-carousel-heading"
      className="border-b border-navy/10 bg-[#F8FAFC] py-14 sm:py-20"
    >
      <Container>
        {/* Section Header + Carousel Controls */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-[#FFF9EB] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-navy">
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{SITE_CONFIG.name} Highlights</span>
            </div>
            <h2
              id="showcase-carousel-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-4xl"
            >
              Designed for Clear Physics Mastery
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous showcase banner"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next showcase banner"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Animated Banner + Related Tiles */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="space-y-6"
            >
              {/* Designed Light-Theme Promotional Banner */}
              <div className="relative overflow-hidden rounded-3xl border border-gold/45 bg-white p-6 shadow-[0_18px_45px_-22px_rgba(6,30,70,0.18)] sm:p-8 lg:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-[radial-gradient(circle_at_80%_30%,rgba(217,154,24,0.14),transparent_70%)]"
                />

                <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                  <div className="max-w-2xl">
                    <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
                      {slide.eyebrow}
                    </span>
                    <h3 className="mt-2 text-xl font-extrabold tracking-tight text-navy sm:text-3xl">
                      {slide.bannerTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-navy/75 sm:text-base">
                      {slide.bannerSummary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-navy/70">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-gold"
                          aria-hidden="true"
                        />
                        <span>Detailed Theory &amp; Formulae</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-gold"
                          aria-hidden="true"
                        />
                        <span>Level-Wise Practice &amp; PYQs</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
                    <GoldCtaButton href={slide.ctaHref}>
                      {slide.ctaText}
                    </GoldCtaButton>
                  </div>
                </div>
              </div>

              {/* Related Industry Tiles Grid */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {slide.tiles.map((tile, tileIdx) => (
                  <motion.div
                    key={tile.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: tileIdx * 0.06,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      href={tile.href}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-navy/12 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-gold/65 hover:shadow-[0_14px_32px_-16px_rgba(6,30,70,0.2)]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/45 bg-[#FFF9EB]">
                            <TileIcon name={tile.icon} />
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-navy/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                            aria-hidden="true"
                          />
                        </div>

                        <h4 className="mt-4 text-base font-extrabold text-navy transition-colors group-hover:text-navy">
                          {tile.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-navy/70 sm:text-sm">
                          {tile.subtitle}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicator Dots */}
          <div className="mt-6 flex items-center justify-center gap-2.5">
            {CAROUSEL_SLIDES.map((item, idx) => {
              const active = idx === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Go to ${item.eyebrow}`}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-200 ${
                    active ? "w-8 bg-gold" : "w-2.5 bg-navy/20 hover:bg-navy/40"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
