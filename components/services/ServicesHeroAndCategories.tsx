"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Radio,
  Sparkles,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import {
  COACHING_PROGRAMS,
  STUDENT_CATEGORIES,
  type StudentCategoryId,
} from "./services-data";

export function ServicesHeroAndCategories() {
  const [selectedCategory, setSelectedCategory] =
    useState<StudentCategoryId>("class-11-12");

  const activeCategory =
    STUDENT_CATEGORIES.find((cat) => cat.id === selectedCategory) ??
    STUDENT_CATEGORIES[0];

  return (
    <section
      aria-labelledby="services-hero-heading"
      className="relative overflow-x-clip border-navy/10 bg-linear-to-b from-[#FAF7EE] via-[#FFFDF7] to-white pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-18 lg:pb-22"
    >
      {/* Subtle Light Paper Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-6xl">
          {/* Hero Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/80 bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-navy shadow-2xs">
              <Sparkles
                className="h-3.5 w-3.5 text-[#8A5E00]"
                aria-hidden="true"
              />
              <span>Our Physics Coaching Programs</span>
            </span>

            <h1
              id="services-hero-heading"
              className="mt-5 text-3xl font-black tracking-tight text-navy sm:text-5xl lg:text-[52px] lg:leading-[1.12]"
            >
              Specialised Physics Preparation
              <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent ml-1">
                NEET and IIT-JEE
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm font-medium leading-relaxed text-navy/85 sm:text-base lg:text-lg">
              PPL Physics offers focused coaching programs for students
              preparing for NEET, JEE Main and JEE Advanced. Our approach
              combines conceptual understanding, systematic syllabus coverage
              and problem solving.
            </p>

            {/* Quick Track Jump Pills with Sequential Sweep */}
            <nav
              aria-label="Dedicated Physics program pages"
              className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            >
              {COACHING_PROGRAMS.map((program, idx) => {
                const navDelay = `${idx * 70}ms`;
                return (
                  <Link
                    key={program.id}
                    href={program.detailHref}
                    style={{ "--seq-delay": navDelay } as CSSProperties}
                    className="group/pill relative inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-extrabold text-navy transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out delay-(--seq-delay) hover:-translate-y-0.5 hover:border-gold hover:bg-[#FFF9EB] hover:shadow-sm sm:text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2.5px] origin-left scale-x-0 bg-linear-to-r from-navy via-gold to-[#8A5E00] transition-transform duration-300 ease-out group-hover/pill:scale-x-100"
                    />
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-navy px-1.5 text-[10px] font-black text-gold">
                      {program.number}
                    </span>
                    <span>{program.title}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#8A5E00] transition-transform duration-200 group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* 3 Student Categories Classifier */}
          <div className="mt-12 border-t border-navy/12 pt-10 sm:mt-14 sm:pt-12">
            <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#8A5E00]">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  Tailored for Three Student Stages
                </span>
                <h2 className="mt-1 text-2xl font-black tracking-tight text-navy sm:text-3xl">
                  Choose Your Academic Stage
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Select student academic category"
                className="inline-flex w-full flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-navy/15 bg-white p-1.5 shadow-2xs sm:w-auto"
              >
                {STUDENT_CATEGORIES.map((category) => {
                  const isSelected = category.id === selectedCategory;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex-1 cursor-pointer rounded-xl px-3.5 py-2.5 text-xs font-extrabold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:flex-initial sm:px-4 sm:py-2 sm:text-sm ${
                        isSelected
                          ? "bg-navy text-white shadow-xs"
                          : "text-navy hover:bg-[#FFF9EB]"
                      }`}
                    >
                      {category.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 Category Cards Grid with Sequential Top & Side Border Animations */}
            <ul
              aria-label="Student coaching categories"
              className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {STUDENT_CATEGORIES.map((category, idx) => {
                const isSelected = category.id === selectedCategory;
                const Icon = category.icon;
                const seqDelay = `${idx * 85}ms`;

                return (
                  <li key={category.id} className="flex min-w-0">
                    <CornerAccentFrame
                      active={isSelected}
                      tone={isSelected ? "gold" : "dual"}
                      className="flex w-full"
                    >
                      <article
                        style={{ "--seq-delay": seqDelay } as CSSProperties}
                        className={`group/cat relative flex h-full w-full flex-col justify-between overflow-hidden p-5 transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out delay-(--seq-delay) hover:-translate-y-1 hover:shadow-md sm:p-6 ${
                          isSelected
                            ? "bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] text-white"
                            : "bg-white text-navy hover:border-gold"
                        }`}
                      >
                        {/* Sequential Top Border Sweep */}
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-300 ease-out delay-(--seq-delay) ${
                            isSelected
                              ? "scale-x-100 bg-linear-to-r from-gold via-[#F5C249] to-gold"
                              : "scale-x-0 bg-linear-to-r from-navy via-gold to-[#8A5E00] group-hover/cat:scale-x-100"
                          }`}
                        />

                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-[transform,background-color,color] duration-200 group-hover/cat:scale-105 ${
                                isSelected
                                  ? "border-gold/65 bg-white/12 text-gold"
                                  : "border-gold/65 bg-[#FFF9EB] text-navy group-hover/cat:bg-navy group-hover/cat:text-gold"
                              }`}
                            >
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>

                            <span
                              className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider ${
                                isSelected
                                  ? "bg-gold text-navy"
                                  : "border border-gold/60 bg-[#FFFDF7] text-[#8A5E00]"
                              }`}
                            >
                              {category.number} · {category.badge}
                            </span>
                          </div>

                          <h3
                            className={`mt-4 text-xl font-black tracking-tight ${
                              isSelected ? "text-white" : "text-navy"
                            }`}
                          >
                            {category.label}
                          </h3>

                          <p
                            className={`mt-1 text-xs font-extrabold ${
                              isSelected ? "text-gold" : "text-[#8A5E00]"
                            }`}
                          >
                            {category.tagline}
                          </p>

                          <p
                            className={`mt-3 text-xs font-medium leading-relaxed sm:text-sm ${
                              isSelected ? "text-white/90" : "text-navy/85"
                            }`}
                          >
                            {category.idealFor}
                          </p>

                          <ul className="mt-4 space-y-2 border-t border-current/12 pt-3.5 text-xs font-medium sm:text-[13px]">
                            {category.keyRequirements.map((point, pIdx) => (
                              <li
                                key={point}
                                style={
                                  {
                                    "--item-delay": `${pIdx * 45}ms`,
                                  } as CSSProperties
                                }
                                className="flex items-start gap-2 transition-transform duration-150 delay-(--item-delay) group-hover/cat:translate-x-0.5"
                              >
                                <CheckCircle2
                                  className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                    isSelected ? "text-gold" : "text-[#8A5E00]"
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-5 pt-2">
                          <button
                            type="button"
                            onClick={() => setSelectedCategory(category.id)}
                            className={`inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                              isSelected
                                ? "bg-gold text-navy hover:bg-[#E7A922]"
                                : "border border-navy/20 bg-[#FAF7EE] text-navy hover:border-gold hover:bg-navy hover:text-white"
                            }`}
                          >
                            <span>
                              {isSelected
                                ? "Selected Academic Stage"
                                : `Select ${category.shortLabel}`}
                            </span>
                          </button>
                        </div>
                      </article>
                    </CornerAccentFrame>
                  </li>
                );
              })}
            </ul>

            {/* Live Stage Guidance Strip */}
            <div className="relative mt-6 overflow-hidden rounded-3xl border border-gold/65 bg-linear-to-br from-white via-[#FFFDF7] to-[#FAF7EE] p-5 shadow-[0_12px_32px_-12px_rgba(6,30,70,0.12)] sm:p-7">
              {/* Top Accent Bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-navy via-gold to-[#8A5E00]"
              />

              {/* Header Row: Active Stage + CTA */}
              <div className="flex flex-col gap-4 border-b border-navy/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-[#FFF9EB] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8A5E00]">
                    <Radio
                      className="h-3.5 w-3.5 text-[#8A5E00]"
                      aria-hidden="true"
                    />
                    <span>Active Stage Guide</span>
                  </div>

                  <p className="mt-4 max-w-2xl text-xs font-medium leading-relaxed text-navy/80 sm:text-sm">
                    <strong className="font-extrabold text-navy">
                      Study Pacing:{" "}
                    </strong>
                    {activeCategory.studyPacing}
                  </p>
                </div>

                <div className="shrink-0">
                  <GoldCtaButton href="/contact" className="w-full sm:w-auto">
                    Book Counselling
                  </GoldCtaButton>
                </div>
              </div>

              {/* Recommended Tracks Grid */}
              <div className="mt-5">
                <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.15em] text-navy/65">
                  Recommended Tracks for This Stage
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {activeCategory.recommendedTracks.map((track) => (
                    <Link
                      key={track.programId}
                      href={`/courses/${track.programId}`}
                      className="group/rec flex flex-col justify-between rounded-2xl border border-navy/12 bg-white p-4 transition-[border-color,background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-[#FFF9EB] hover:shadow-sm"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-extrabold leading-snug text-navy">
                            {track.title}
                          </span>
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FAF7EE] text-[#8A5E00] transition-colors duration-200 group-hover/rec:bg-navy group-hover/rec:text-gold">
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/rec:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        {track.note && (
                          <p className="mt-1.5 text-xs font-medium leading-relaxed text-navy/75">
                            {track.note}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
