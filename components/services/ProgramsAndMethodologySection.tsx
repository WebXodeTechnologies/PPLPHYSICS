"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  Layers,
  ListChecks,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import {
  COACHING_PROGRAMS,
  STUDENT_CATEGORIES,
  TEACHING_METHODOLOGY_STAGES,
  type CoachingProgram,
  type StudentCategoryId,
} from "./services-data";

type StageFilter = "all" | StudentCategoryId;

function ProgramOverviewCard({ program }: { program: CoachingProgram }) {
  const [stageLens, setStageLens] = useState<StageFilter>("all");
  const isNavy = program.variant === "navy";
  const Icon = program.icon;

  const visiblePlans =
    stageLens === "all"
      ? program.stagePlans
      : program.stagePlans.filter((plan) => plan.categoryId === stageLens);

  return (
    <article
      id={program.id}
      aria-labelledby={`program-heading-${program.id}`}
      className="group/prog scroll-mt-28"
    >
      <CornerAccentFrame
        active={isNavy}
        tone={isNavy ? "gold" : "dual"}
        className="w-full"
      >
        <div
          className={`relative overflow-hidden p-5 transition-[box-shadow,border-color] duration-200 hover:shadow-lg sm:p-8 lg:p-10 ${
            isNavy
              ? "bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] text-white"
              : "bg-white text-navy"
          }`}
        >
          {/* Sequential Top Accent Sweep */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-300 ease-out ${
              isNavy
                ? "scale-x-50 bg-linear-to-r from-gold via-[#F6C852] to-gold group-hover/prog:scale-x-100"
                : "scale-x-0 bg-linear-to-r from-navy via-gold to-[#8A5E00] group-hover/prog:scale-x-100"
            }`}
          />

          {/* 1. Top Header Row */}
          <div className="flex flex-col justify-between gap-5 border-b border-current/12 pb-6 xl:flex-row xl:items-center">
            <div className="flex items-start gap-4">
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-200 group-hover/prog:scale-105 ${
                  isNavy
                    ? "border-gold/65 bg-white/10 text-gold"
                    : "border-gold/70 bg-[#FFF9EB] text-navy group-hover/prog:bg-navy group-hover/prog:text-gold"
                }`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex h-6 items-center rounded-full px-2.5 text-xs font-black ${
                      isNavy ? "bg-gold text-navy" : "bg-navy text-white"
                    }`}
                  >
                    Program {program.number}
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${
                      isNavy
                        ? "border border-gold/45 bg-white/10 text-gold"
                        : "border border-gold/65 bg-[#FFF9EB] text-[#8A5E00]"
                    }`}
                  >
                    {program.badge}
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      isNavy ? "text-white/75" : "text-navy/70"
                    }`}
                  >
                    {program.examTag}
                  </span>
                </div>

                <h3
                  id={`program-heading-${program.id}`}
                  className={`mt-2 text-2xl font-black tracking-tight sm:text-3xl ${
                    isNavy ? "text-white" : "text-navy"
                  }`}
                >
                  {program.title}
                </h3>

                <p
                  className={`mt-1 text-sm font-extrabold sm:text-base ${
                    isNavy ? "text-gold" : "text-[#8A5E00]"
                  }`}
                >
                  {program.headline}
                </p>
              </div>
            </div>

            {/* Dual CTA: Dedicated Slug Page + Quick Enquire */}
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={program.detailHref}
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-extrabold tracking-wide transition-[background-color,transform] duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-sm ${
                  isNavy
                    ? "bg-gold text-navy hover:bg-[#E7A922]"
                    : "bg-navy text-white hover:bg-[#0D3270]"
                }`}
              >
                <span>View Full {program.title} Track</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={program.ctaHref}
                className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-extrabold tracking-wide transition-[background-color,border-color,transform] duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-sm ${
                  isNavy
                    ? "border-gold/60 bg-white/10 text-white hover:bg-white/15"
                    : "border-navy/20 bg-[#FAF7EE] text-navy hover:border-gold hover:bg-[#FFF9EB]"
                }`}
              >
                <span>{program.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 2. Exam Snapshot Strip */}
          <dl
            className={`mt-5 grid grid-cols-1 gap-3 rounded-2xl border p-4 text-xs sm:grid-cols-3 ${
              isNavy
                ? "border-white/12 bg-white/6"
                : "border-navy/10 bg-[#FAF7EE]"
            }`}
          >
            <div className="min-w-0">
              <dt
                className={`font-extrabold uppercase tracking-wider ${
                  isNavy ? "text-gold" : "text-[#8A5E00]"
                }`}
              >
                Exam Pattern
              </dt>
              <dd
                className={`mt-0.5 font-bold ${
                  isNavy ? "text-white" : "text-navy"
                }`}
              >
                {program.examSnapshot.pattern}
              </dd>
            </div>
            <div className="min-w-0">
              <dt
                className={`font-extrabold uppercase tracking-wider ${
                  isNavy ? "text-gold" : "text-[#8A5E00]"
                }`}
              >
                Core Requirement
              </dt>
              <dd
                className={`mt-0.5 font-bold ${
                  isNavy ? "text-white" : "text-navy"
                }`}
              >
                {program.examSnapshot.coreSkill}
              </dd>
            </div>
            <div className="min-w-0">
              <dt
                className={`font-extrabold uppercase tracking-wider ${
                  isNavy ? "text-gold" : "text-[#8A5E00]"
                }`}
              >
                Mathematical Depth
              </dt>
              <dd
                className={`mt-0.5 font-bold ${
                  isNavy ? "text-white" : "text-navy"
                }`}
              >
                {program.examSnapshot.mathLevel}
              </dd>
            </div>
          </dl>

          {/* 3. Primary Block: Program Description & "What This Program Covers" */}
          <div className="mt-6">
            <p
              className={`max-w-3xl text-sm font-medium leading-relaxed sm:text-[15px] ${
                isNavy ? "text-white/90" : "text-navy/85"
              }`}
            >
              {program.description}
            </p>

            <h4
              className={`mt-5 text-xs font-extrabold uppercase tracking-[0.15em] ${
                isNavy ? "text-gold" : "text-[#8A5E00]"
              }`}
            >
              What This Program Covers
            </h4>

            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {program.pillars.map((pillar, pIdx) => (
                <li
                  key={pillar}
                  style={
                    { "--pillar-delay": `${pIdx * 40}ms` } as CSSProperties
                  }
                  className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-[transform,border-color] duration-150 delay-(--pillar-delay) hover:translate-x-0.5 sm:text-[13px] ${
                    isNavy
                      ? "border-white/12 bg-white/6 text-white hover:border-gold/65"
                      : "border-navy/10 bg-[#FAF7EE] text-navy hover:border-gold"
                  }`}
                >
                  <Check
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isNavy ? "text-gold" : "text-[#8A5E00]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Secondary Div Below: Question Formats + Batch Focus by Student Stage */}
          <div className="mt-6 grid grid-cols-1 gap-5 border-t border-current/12 pt-6 lg:grid-cols-12">
            <div
              className={`rounded-2xl border p-5 lg:col-span-5 ${
                isNavy
                  ? "border-gold/45 bg-white/6"
                  : "border-gold/60 bg-[#FFFDF7]"
              }`}
            >
              <div className="flex items-center gap-2">
                <ListChecks
                  className={`h-4 w-4 ${
                    isNavy ? "text-gold" : "text-[#8A5E00]"
                  }`}
                  aria-hidden="true"
                />
                <h4
                  className={`text-xs font-extrabold uppercase tracking-[0.15em] ${
                    isNavy ? "text-gold" : "text-navy"
                  }`}
                >
                  Exam Question Formats Mastered
                </h4>
              </div>

              <ul className="mt-3.5 flex flex-wrap gap-2">
                {program.questionFormats.map((format) => (
                  <li
                    key={format}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-transform duration-150 hover:-translate-y-0.5 ${
                      isNavy
                        ? "bg-white/12 text-white"
                        : "border border-navy/12 bg-white text-navy hover:border-gold"
                    }`}
                  >
                    {format}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`rounded-2xl border p-5 lg:col-span-7 ${
                isNavy
                  ? "border-white/15 bg-white/6"
                  : "border-navy/12 bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Layers
                    className={`h-4 w-4 ${
                      isNavy ? "text-gold" : "text-[#8A5E00]"
                    }`}
                    aria-hidden="true"
                  />
                  <h4
                    className={`text-xs font-extrabold uppercase tracking-[0.15em] ${
                      isNavy ? "text-gold" : "text-navy"
                    }`}
                  >
                    Batch Focus by Student Stage
                  </h4>
                </div>

                {/* Stage Lens Filter Pills */}
                <div
                  role="group"
                  aria-label={`Filter ${program.title} stage plans`}
                  className="flex flex-wrap gap-1"
                >
                  <button
                    type="button"
                    onClick={() => setStageLens("all")}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-[10px] font-black uppercase transition-colors ${
                      stageLens === "all"
                        ? isNavy
                          ? "bg-gold text-navy"
                          : "bg-navy text-white"
                        : isNavy
                          ? "bg-white/10 text-white/80 hover:bg-white/20"
                          : "bg-[#FAF7EE] text-navy/80 hover:bg-[#FFF9EB]"
                    }`}
                  >
                    All
                  </button>
                  {STUDENT_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setStageLens(cat.id)}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-[10px] font-black transition-colors ${
                        stageLens === cat.id
                          ? isNavy
                            ? "bg-gold text-navy"
                            : "bg-navy text-white"
                          : isNavy
                            ? "bg-white/10 text-white/80 hover:bg-white/20"
                            : "bg-[#FAF7EE] text-navy/80 hover:bg-[#FFF9EB]"
                      }`}
                    >
                      {cat.shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              <ul className="mt-3.5 grid grid-cols-1 gap-2.5 md:grid-cols-3">
                {visiblePlans.map((stage) => (
                  <li
                    key={stage.categoryId}
                    className={`flex flex-col justify-between rounded-xl border p-3 text-xs transition-[border-color,transform] duration-150 hover:-translate-y-0.5 ${
                      isNavy
                        ? "border-white/10 bg-white/5 hover:border-gold/55"
                        : "border-navy/10 bg-[#FAF7EE] hover:border-gold"
                    }`}
                  >
                    <div>
                      <span
                        className={`block font-black ${
                          isNavy ? "text-gold" : "text-navy"
                        }`}
                      >
                        {stage.categoryLabel}
                      </span>
                      <p
                        className={`mt-1 leading-relaxed ${
                          isNavy ? "text-white/90" : "text-navy/85"
                        }`}
                      >
                        {stage.approach}
                      </p>
                    </div>
                    <p
                      className={`mt-2 border-t pt-2 text-[11px] font-bold ${
                        isNavy
                          ? "border-white/10 text-gold/90"
                          : "border-navy/10 text-[#8A5E00]"
                      }`}
                    >
                      Focus: {stage.deliverable}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CornerAccentFrame>
    </article>
  );
}

export function ProgramsAndMethodologySection() {
  return (
    <>
      {/* SECTION 02: CORE PHYSICS COACHING PROGRAMS */}
      <section
        aria-labelledby="core-programs-heading"
        className="relative overflow-x-clip border-navy/10 bg-white py-14 sm:py-18 lg:py-22"
      >
        <Container>
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-[#FFF9EB] px-4 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-navy">
                <Sparkles
                  className="h-3.5 w-3.5 text-[#8A5E00]"
                  aria-hidden="true"
                />
                Exam-Specific Tracks
              </span>

              <h2
                id="core-programs-heading"
                className="mt-3 text-3xl font-black tracking-tight text-navy sm:text-4xl"
              >
                Three Focused Physics Tracks
              </h2>

              <p className="mt-2.5 text-sm font-medium leading-relaxed text-navy/80 sm:text-base">
                Explore each dedicated track page for chapter weightage, exam
                requirements, and batch roadmaps.
              </p>
            </div>

            <div className="mt-10 space-y-8 sm:mt-12 sm:space-y-10">
              {COACHING_PROGRAMS.map((program) => (
                <ProgramOverviewCard key={program.id} program={program} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 03: OUR 7-STEP TEACHING METHODOLOGY */}
      <section
        id="teaching-methodology"
        aria-labelledby="services-methodology-heading"
        className="relative overflow-x-clip bg-linear-to-b from-[#FAF7EE] via-[#FFFDF7] to-white py-14 sm:py-18 lg:py-22"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]"
        />

        <Container className="relative z-10">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-navy">
                Our Teaching Methodology
              </span>

              <h2
                id="services-methodology-heading"
                className="mt-3 text-3xl font-black tracking-tight text-navy sm:text-4xl"
              >
                Systematic 7-Step Chapter Mastery
              </h2>

              <p className="mt-2.5 text-sm font-medium leading-relaxed text-navy/85 sm:text-base">
                Every chapter is approached through a systematic learning
                process that builds intuitive understanding before exam-level
                speed.
              </p>
            </div>

            <ol
              aria-labelledby="services-methodology-heading"
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {TEACHING_METHODOLOGY_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const seqDelay = `${idx * 70}ms`;

                return (
                  <li key={stage.step} className="flex min-w-0">
                    <article
                      style={{ "--seq-delay": seqDelay } as CSSProperties}
                      className="group/step relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-navy/15 bg-white p-5 transition-[transform,border-color,box-shadow] duration-200 ease-out delay-(--seq-delay) hover:-translate-y-1 hover:border-gold hover:shadow-md"
                    >
                      {/* Sequential Top Border Sweep */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-25 bg-linear-to-r from-navy via-gold to-[#8A5E00] transition-transform duration-300 ease-out delay-(--seq-delay) group-hover/step:scale-x-100"
                      />

                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-navy px-2.5 text-xs font-black text-gold">
                            {stage.step}
                          </span>

                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold/60 bg-[#FFF9EB] text-navy transition-colors duration-200 group-hover/step:bg-navy group-hover/step:text-gold">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>

                        <h3 className="mt-4 text-base font-extrabold text-navy">
                          {stage.title}
                        </h3>

                        <p className="mt-1.5 text-xs font-medium leading-relaxed text-navy/80 sm:text-[13px]">
                          {stage.description}
                        </p>
                      </div>
                    </article>
                  </li>
                );
              })}

              {/* 8th Grid Slot: Academic Guidance & Diagnostic CTA Card */}
              <li className="flex min-w-0">
                <div className="group/quiz relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-gold/80 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] p-5 text-white transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-50 bg-linear-to-r from-gold via-[#F6C852] to-gold transition-transform duration-300 ease-out group-hover/quiz:scale-x-100"
                  />

                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-navy">
                      <ClipboardCheck className="h-3 w-3" aria-hidden="true" />
                      1:1 Guidance
                    </span>
                    <h3 className="mt-3 text-lg font-black leading-snug text-white">
                      Book a Physics Diagnostic Session
                    </h3>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-white/85">
                      Connect with PPL Physics to assess your current
                      preparation level and choose the right NEET or JEE batch.
                    </p>
                  </div>

                  <Link
                    href="/contact?topic=diagnostic"
                    className="mt-5 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-gold px-4 py-2 text-xs font-extrabold text-navy transition-colors duration-150 hover:bg-[#E7A922]"
                  >
                    <span>Book Diagnostic Session</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            </ol>
          </div>
        </Container>
      </section>
    </>
  );
}
