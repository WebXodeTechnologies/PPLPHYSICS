"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CalendarClock,
  Check,
  HelpCircle,
  PlayCircle,
  Radio,
  Sparkles,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";

type ModeId = "online-live" | "online-recorded" | "offline-classroom";

interface LearningMode {
  readonly id: ModeId;
  readonly number: string;
  readonly badge: string;
  readonly title: string;
  readonly bestFor: string;
  readonly description: string;
  readonly ctaLabel: string;
  readonly href: string;
  readonly popular?: boolean;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly courseMode: "online" | "onsite";
  readonly quickFacts: {
    readonly schedule: string;
    readonly doubts: string;
    readonly access: string;
  };
  readonly benefits: readonly string[];
  readonly icon: LucideIcon;
}

const LEARNING_MODES: readonly LearningMode[] = [
  {
    id: "online-live",
    number: "01",
    badge: "Interactive · From Home",
    title: "Online Live Teaching",
    bestFor:
      "Students who want scheduled classes & real-time guidance from home",
    description:
      "Learn Physics through interactive online sessions, direct faculty guidance and live numerical problem-solving from the comfort of your home.",
    ctaLabel: "Enquire About Live Classes",
    href: "/enquire?mode=online-live",
    popular: true,
    imageSrc: "/images/gif/1.jpg",
    imageAlt:
      "Interactive Online Live Physics Teaching session for NEET and JEE students",
    courseMode: "online",
    quickFacts: {
      schedule: "Fixed live batch timings",
      doubts: "Ask questions live in class",
      access: "Pan-India from home",
    },
    benefits: [
      "Two-way interactive Physics classes with real-time doubt clearing",
      "Step-by-step live numerical solving for NEET & JEE problems",
      "Consistent weekly routine with regular tests and faculty feedback",
    ],
    icon: Radio,
  },
  {
    id: "online-recorded",
    number: "02",
    badge: "Self-Paced · Anytime",
    title: "Online Recorded Video Courses",
    bestFor: "Students balancing school, revision, or flexible study hours",
    description:
      "Learn at your own pace with structured, chapter-wise Physics video lectures. Revisit lessons and strengthen your understanding whenever required.",
    ctaLabel: "Explore Recorded Courses",
    href: "/courses#recorded",
    imageSrc: "/images/gif/2.jpg",
    imageAlt:
      "Chapter-wise Online Recorded Physics Video Courses for NEET and JEE revision",
    courseMode: "online",
    quickFacts: {
      schedule: "Study anytime, 24/7",
      doubts: "Pause, rewind & revise topics",
      access: "Chapter-wise structured library",
    },
    benefits: [
      "Complete Class 11 & 12 syllabus organized chapter by chapter",
      "Replay tough derivations and numerical examples as often as needed",
      "Ideal for quick exam revision and strengthening weak topics",
    ],
    icon: PlayCircle,
  },
  {
    id: "offline-classroom",
    number: "03",
    badge: "In-Person · Focused",
    title: "Offline Classroom Coaching",
    bestFor: "Students who learn best with face-to-face mentoring & peer focus",
    description:
      "Experience face-to-face Physics teaching, detailed explanations, direct interaction and a focused classroom learning environment.",
    ctaLabel: "Explore Classroom Coaching",
    href: "/classroom-coaching",
    imageSrc: "/images/gif/3.jpg",
    imageAlt:
      "Focused Offline Classroom Physics Coaching with direct faculty mentoring",
    courseMode: "onsite",
    quickFacts: {
      schedule: "Structured in-person sessions",
      doubts: "Direct 1-on-1 faculty interaction",
      access: "Distraction-free classroom",
    },
    benefits: [
      "Detailed board-work explanations and face-to-face concept building",
      "Immediate personal attention on your problem-solving approach",
      "Disciplined, exam-focused classroom environment with regular tests",
    ],
    icon: Building2,
  },
] as const;

const LEARNING_MODES_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "PPL Physics Learning Formats",
  description:
    "Flexible NEET and JEE Physics coaching formats: Online Live Teaching, Online Recorded Video Courses, and Offline Classroom Coaching.",
  itemListElement: LEARNING_MODES.map((mode, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    item: {
      "@type": "CourseInstance",
      name: mode.title,
      description: mode.description,
      courseMode: mode.courseMode,
      provider: {
        "@type": "EducationalOrganization",
        name: "PPL Physics",
      },
    },
  })),
};

function QuickFactItem({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <Icon className="h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
      <div>
        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#8A5E00]">
          {label}
        </span>
        <span className="font-bold text-black">{value}</span>
      </div>
    </div>
  );
}

export function LearningModesSection() {
  const [selectedId, setSelectedId] = useState<ModeId>("online-live");
  const [failedImages, setFailedImages] = useState<
    Partial<Record<ModeId, boolean>>
  >({});

  const activeMode =
    LEARNING_MODES.find((mode) => mode.id === selectedId) ?? LEARNING_MODES[0];

  return (
    <section
      id="learning-formats"
      aria-labelledby="learning-modes-heading"
      className="relative overflow-x-clip border-b border-black/12 py-16 sm:py-22 lg:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(LEARNING_MODES_JSON_LD),
        }}
      />

      {/* Light Paper Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.04] bg-size-[28px_28px]"
      />

      <Container className="relative z-10">
        {/* Header & Format Switcher */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-white px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-black">
            <CalendarClock
              className="h-3.5 w-3.5 text-[#8A5E00]"
              aria-hidden="true"
            />
            Flexible Learning Modes
          </span>

          <h2
            id="learning-modes-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            Learn Physics{" "}
            <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
              Your Way
            </span>
          </h2>

          <p className="mt-3 text-sm font-medium leading-relaxed text-black sm:text-base lg:text-[17px]">
            Choose a learning format that suits your schedule and preparation
            needs.
          </p>

          <div
            role="tablist"
            aria-label="Compare Physics learning formats"
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-black/12 bg-white p-1.5"
          >
            {LEARNING_MODES.map((mode) => {
              const isSelected = selectedId === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(mode.id)}
                  className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-4 sm:text-sm ${
                    isSelected
                      ? "bg-navy text-white"
                      : "text-black hover:bg-[#FFF9EB]"
                  }`}
                >
                  {mode.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Format Summary Strip */}
        <div className="mx-auto mt-7 max-w-4xl rounded-2xl border border-gold/55 bg-white px-4 py-3.5 sm:px-6">
          <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3 sm:gap-4 sm:text-sm">
            <QuickFactItem
              icon={CalendarClock}
              label="Schedule"
              value={activeMode.quickFacts.schedule}
            />
            <QuickFactItem
              icon={HelpCircle}
              label="Doubt & Revision"
              value={activeMode.quickFacts.doubts}
            />
            <QuickFactItem
              icon={UserCheck}
              label="Environment"
              value={activeMode.quickFacts.access}
            />
          </div>
        </div>

        {/* Format Cards */}
        <ul
          aria-label="Available Physics learning formats"
          className="mx-auto mt-9 grid max-w-6xl grid-cols-1 gap-7 sm:mt-11 sm:gap-8 lg:grid-cols-3 lg:items-stretch lg:gap-7"
        >
          {LEARNING_MODES.map((mode) => {
            const isDark = selectedId === mode.id;
            const showFallback = Boolean(failedImages[mode.id]);
            const Icon = mode.icon;

            return (
              <li
                key={mode.id}
                className="flex transition-transform duration-150 ease-out hover:-translate-y-0.5"
              >
                <CornerAccentFrame
                  active={isDark}
                  tone={isDark ? "gold" : "dual"}
                  className="flex w-full"
                >
                  <article
                    aria-labelledby={`mode-title-${mode.id}`}
                    className={`group relative flex h-full w-full flex-col p-6 transition-colors duration-150 sm:p-7 ${
                      isDark
                        ? "bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] text-white"
                        : "bg-white text-black"
                    }`}
                  >
                    {/* Header Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
                            isDark
                              ? "border-gold/60 bg-white/10"
                              : "border-gold/65 bg-[#FFF9EB]"
                          }`}
                        >
                          <Icon
                            className={`h-5 w-5 ${
                              isDark ? "text-gold" : "text-navy"
                            }`}
                            aria-hidden="true"
                          />
                        </span>

                        <span
                          className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2.5 text-xs font-black ${
                            isDark ? "bg-gold text-black" : "bg-navy text-white"
                          }`}
                        >
                          {mode.number}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedId(mode.id)}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider transition-colors ${
                          mode.popular
                            ? isDark
                              ? "bg-gold text-black"
                              : "border border-gold/65 bg-[#FFF9EB] text-black hover:bg-gold"
                            : isDark
                              ? "border border-gold/45 bg-white/10 text-gold"
                              : "border border-gold/50 bg-[#FFFDF7] text-black hover:bg-[#FFF9EB]"
                        }`}
                      >
                        {mode.popular && (
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                        )}
                        {mode.popular ? "Live Interactive" : mode.badge}
                      </button>
                    </div>

                    {/* Visual Frame */}
                    <div
                      className={`relative mt-5 aspect-16/10 w-full overflow-hidden rounded-2xl border ${
                        isDark
                          ? "border-gold/40 bg-white/5"
                          : "border-black/10 bg-[#FAF7EE]"
                      }`}
                    >
                      {showFallback ? (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
                          <Icon
                            className={`h-5 w-5 ${
                              isDark ? "text-gold" : "text-navy"
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={`text-xs font-bold ${
                              isDark ? "text-gold" : "text-navy"
                            }`}
                          >
                            {mode.title}
                          </span>
                        </div>
                      ) : (
                        <Image
                          src={mode.imageSrc}
                          alt={mode.imageAlt}
                          fill
                          decoding="async"
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [mode.id]: true,
                            }))
                          }
                          className="object-cover"
                        />
                      )}
                    </div>

                    {/* Title, Fit & Summary */}
                    <h3
                      id={`mode-title-${mode.id}`}
                      className={`mt-5 text-xl font-extrabold tracking-tight sm:text-2xl ${
                        isDark ? "text-white" : "text-black"
                      }`}
                    >
                      {mode.title}
                    </h3>

                    <p
                      className={`mt-1.5 text-xs font-bold leading-snug ${
                        isDark ? "text-gold" : "text-[#8A5E00]"
                      }`}
                    >
                      {mode.bestFor}
                    </p>

                    <p
                      className={`mt-3 text-sm font-medium leading-relaxed ${
                        isDark ? "text-white/90" : "text-black"
                      }`}
                    >
                      {mode.description}
                    </p>

                    {/* Benefits */}
                    <ul
                      className={`mt-5 space-y-2.5 text-sm font-medium ${
                        isDark ? "text-white/90" : "text-black"
                      }`}
                    >
                      {mode.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isDark ? "text-gold" : "text-navy"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <div className="mt-auto pt-6">
                      <Link
                        href={mode.href}
                        className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                          isDark
                            ? "bg-gold text-black hover:bg-[#E7A922]"
                            : "bg-navy text-white hover:bg-[#0D3270]"
                        }`}
                      >
                        <span>{mode.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </CornerAccentFrame>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
