"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  Flame,
  Layers,
  ListChecks,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import {
  COACHING_PROGRAMS,
  COURSE_MOTTO,
  TEACHING_METHODOLOGY_STAGES,
  type CoachingProgram,
  type ProgramId,
  type StudentCategoryId,
} from "./services-data";
import { ProgrammeScheduleMatrix } from "./ProgrammeScheduleMatrix";
import type { ProgramDeepDive } from "./program-detail-data";

const PROGRAM_ICONS: Record<ProgramId, typeof Flame> = {
  "neet-physics": Flame,
  "jee-main-physics": Atom,
  "jee-advanced-physics": Trophy,
};

interface ProgramDetailViewProps {
  program: Omit<CoachingProgram, "icon">;
  deepDive: ProgramDeepDive;
}

export function ProgramDetailView({
  program,
  deepDive,
}: ProgramDetailViewProps) {
  const [activeStage, setActiveStage] =
    useState<StudentCategoryId>("class-11-12");

  const Icon = PROGRAM_ICONS[program.id] ?? Flame;
  const selectedPlan =
    program.stagePlans.find((s) => s.categoryId === activeStage) ??
    program.stagePlans[0];

  const siblingPrograms = COACHING_PROGRAMS.filter(
    (item) => item.id !== program.id,
  );

  // Guard removed /practice links until a dedicated practice route exists
  const guidanceHref =
    deepDive.practicePrompt.href === "/practice"
      ? `/contact?program=${program.id}&topic=diagnostic`
      : deepDive.practicePrompt.href;

  return (
    <div className="bg-white text-navy">
      {/* SECTION 01: TRACK HERO & EXAM SNAPSHOT */}
      <section
        aria-labelledby="track-hero-heading"
        className="relative overflow-x-clip border-navy/10 bg-linear-to-b from-[#FAF7EE] via-[#FFFDF7] to-white pt-10 pb-16 sm:pt-14 sm:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]"
        />

        <Container className="relative z-10">
          <div className="mx-auto max-w-6xl">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-bold text-navy/75"
            >
              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 rounded-lg border border-navy/15 bg-white px-3 py-1.5 text-navy transition-colors hover:border-gold hover:bg-[#FFF9EB]"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#8A5E00]" />
                <span>All Courses</span>
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#8A5E00]">{program.title}</span>
            </nav>

            {/* Hero Split */}
            <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1 text-xs font-black uppercase tracking-wider text-gold">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Program {program.number}</span>
                  </span>
                  <span className="rounded-full border border-gold/70 bg-white px-3.5 py-1 text-xs font-extrabold text-[#8A5E00]">
                    {deepDive.targetAudienceLabel}
                  </span>
                </div>

                <h1
                  id="track-hero-heading"
                  className="mt-4 text-3xl font-black tracking-tight text-navy sm:text-5xl lg:leading-[1.12]"
                >
                  {program.title}
                </h1>

                <p className="mt-2.5 text-base font-extrabold text-[#8A5E00] sm:text-xl">
                  {program.headline}
                </p>

                <p className="mt-3.5 max-w-2xl text-sm font-medium leading-relaxed text-navy/85 sm:text-base">
                  {program.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <GoldCtaButton href={program.ctaHref}>
                    {program.ctaLabel}
                  </GoldCtaButton>

                  <Link
                    href={guidanceHref}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-navy/20 bg-white px-5 py-2.5 text-xs font-extrabold text-navy transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-gold hover:bg-[#FFF9EB] sm:text-sm"
                  >
                    <ClipboardCheck
                      className="h-4 w-4 text-[#8A5E00]"
                      aria-hidden="true"
                    />
                    <span>Book Diagnostic Session</span>
                  </Link>
                </div>
              </div>

              {/* Right: Exam Blueprint Card */}
              <div className="min-w-0 lg:col-span-5">
                <CornerAccentFrame active tone="gold" className="w-full">
                  <div className="relative overflow-hidden bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] p-6 text-white sm:p-7">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-gold via-[#F6C852] to-gold"
                    />

                    <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3.5">
                      <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-gold">
                        Exam Blueprint
                      </span>
                      <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-[11px] font-bold text-gold">
                        {program.badge}
                      </span>
                    </div>

                    <dl className="mt-4 space-y-3.5 text-xs sm:text-sm">
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                          Conducting Body &amp; Mode
                        </dt>
                        <dd className="mt-0.5 font-extrabold text-white">
                          {deepDive.examOverview.conductingBody}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                          Physics Section Structure
                        </dt>
                        <dd className="mt-0.5 font-extrabold text-gold">
                          {deepDive.examOverview.paperStructure}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                          Marking Scheme
                        </dt>
                        <dd className="mt-0.5 font-bold text-white">
                          {deepDive.examOverview.markingScheme}
                        </dd>
                      </div>

                      <div className="flex items-start gap-2 rounded-xl border border-white/12 bg-white/6 p-3">
                        <Clock
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block text-[11px] font-extrabold uppercase tracking-wider text-gold">
                            Target Exam Pace
                          </span>
                          <span className="font-semibold text-white/95">
                            {deepDive.examOverview.idealTimeTarget}
                          </span>
                        </div>
                      </div>
                    </dl>
                  </div>
                </CornerAccentFrame>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 02: THREE STUDENT STAGE ROADMAPS */}
      <section
        aria-labelledby="stage-roadmap-heading"
        className="border-navy/10 bg-white py-14 sm:py-18"
      >
        <Container>
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#8A5E00]">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  Academic Stage Fit
                </span>
                <h2
                  id="stage-roadmap-heading"
                  className="mt-1.5 text-2xl font-black tracking-tight text-navy sm:text-3xl"
                >
                  How {program.title} Adapts to Your Stage
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Select student category"
                className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-navy/15 bg-[#FAF7EE] p-1.5 sm:w-auto"
              >
                {program.stagePlans.map((stage) => {
                  const isCurrent = stage.categoryId === activeStage;
                  return (
                    <button
                      key={stage.categoryId}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => setActiveStage(stage.categoryId)}
                      className={`flex-1 cursor-pointer rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors duration-150 sm:flex-initial sm:text-sm ${
                        isCurrent
                          ? "bg-navy text-white"
                          : "text-navy hover:bg-white"
                      }`}
                    >
                      {stage.categoryLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {program.stagePlans.map((stage, idx) => {
                const isSelected = stage.categoryId === selectedPlan.categoryId;
                const seqDelay = `${idx * 80}ms`;

                return (
                  <article
                    key={stage.categoryId}
                    onClick={() => setActiveStage(stage.categoryId)}
                    style={{ "--seq-delay": seqDelay } as CSSProperties}
                    className={`group/stage relative cursor-pointer overflow-hidden rounded-2xl border p-6 transition-[border-color,background-color,transform,box-shadow] duration-200 delay-(--seq-delay) hover:-translate-y-1 hover:shadow-md ${
                      isSelected
                        ? "border-gold bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] text-white"
                        : "border-navy/15 bg-[#FAF7EE] text-navy hover:border-gold hover:bg-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-300 ease-out delay-(--seq-delay) ${
                        isSelected
                          ? "scale-x-100 bg-linear-to-r from-gold via-[#F6C852] to-gold"
                          : "scale-x-0 bg-linear-to-r from-navy via-gold to-[#8A5E00] group-hover/stage:scale-x-100"
                      }`}
                    />

                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-lg font-black ${
                          isSelected ? "text-gold" : "text-navy"
                        }`}
                      >
                        {stage.categoryLabel}
                      </h3>
                      {isSelected && (
                        <span className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-black uppercase text-navy">
                          Active View
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-2.5 text-xs font-medium leading-relaxed sm:text-sm ${
                        isSelected ? "text-white/90" : "text-navy/85"
                      }`}
                    >
                      {stage.approach}
                    </p>

                    <div
                      className={`mt-4 border-t pt-3 text-xs font-bold ${
                        isSelected
                          ? "border-white/15 text-gold"
                          : "border-navy/10 text-[#8A5E00]"
                      }`}
                    >
                      Core Deliverable: {stage.deliverable}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 02B: TRACK-SPECIFIC BATCH SCHEDULE */}
      <ProgrammeScheduleMatrix
        trackFilter={program.id}
        hideTabs
        showMotto={false}
      />

      {/* SECTION 03: PROGRAM PILLARS, QUESTION FORMATS & SYLLABUS UNITS */}
      <section
        aria-labelledby="syllabus-pillars-heading"
        className="border-navy/10 bg-[#FAF7EE]/65 py-14 sm:py-18"
      >
        <Container>
          <div className="mx-auto max-w-6xl space-y-10">
            {/* Top Full-Width Pillars Block */}
            <div className="rounded-2xl border border-navy/12 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <FileCheck2
                  className="h-4 w-4 text-[#8A5E00]"
                  aria-hidden="true"
                />
                <h2
                  id="syllabus-pillars-heading"
                  className="text-xl font-black text-navy sm:text-2xl"
                >
                  Program Coverage &amp; Preparation Pillars
                </h2>
              </div>

              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {program.pillars.map((pillar, idx) => (
                  <li
                    key={pillar}
                    style={
                      { "--pillar-delay": `${idx * 40}ms` } as CSSProperties
                    }
                    className="flex items-start gap-2.5 rounded-xl border border-navy/10 bg-[#FAF7EE] px-3.5 py-2.5 text-xs font-bold text-navy transition-[transform,border-color] duration-150 delay-(--pillar-delay) hover:translate-x-0.5 hover:border-gold sm:text-[13px]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8A5E00]"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              {/* Secondary Block Below: Question Formats + Strategic Advantages */}
              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-navy/10 pt-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-gold/65 bg-[#FFFDF7] p-5 lg:col-span-5">
                  <div className="flex items-center gap-2">
                    <ListChecks
                      className="h-4 w-4 text-[#8A5E00]"
                      aria-hidden="true"
                    />
                    <h3 className="text-base font-black text-navy">
                      Question Formats Mastered
                    </h3>
                  </div>

                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {program.questionFormats.map((format) => (
                      <li
                        key={format}
                        className="rounded-xl border border-navy/12 bg-white px-3 py-1.5 text-xs font-extrabold text-navy transition-transform duration-150 hover:-translate-y-0.5 hover:border-gold"
                      >
                        {format}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-7">
                  {deepDive.strategicPillars.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-navy/10 bg-[#FAF7EE] p-4 transition-colors hover:border-gold"
                    >
                      <h3 className="text-xs font-black text-navy sm:text-sm">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium leading-relaxed text-navy/80">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Class 11 & Class 12 Syllabus Units */}
            <div>
              <div className="flex items-center gap-2">
                <BookOpen
                  className="h-4 w-4 text-[#8A5E00]"
                  aria-hidden="true"
                />
                <h3 className="text-xl font-black text-navy sm:text-2xl">
                  Core Syllabus Units Covered
                </h3>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {deepDive.syllabusUnits.map((group) => (
                  <div
                    key={group.classLevel}
                    className="rounded-2xl border border-navy/12 bg-white p-6"
                  >
                    <span className="inline-block rounded-full bg-navy px-3 py-1 text-xs font-black text-gold">
                      {group.classLevel}
                    </span>

                    <ul className="mt-4 space-y-3">
                      {group.units.map((unit) => (
                        <li
                          key={unit.title}
                          className="rounded-xl border border-navy/10 bg-[#FAF7EE] p-3.5 transition-colors hover:border-gold"
                        >
                          <div className="text-sm font-extrabold text-navy">
                            {unit.title}
                          </div>
                          <p className="mt-0.5 text-xs font-medium text-navy/80">
                            {unit.focusNote}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 04: 7-STEP CHAPTER FLOW + PRACTICE & SIBLING TRACKS */}
      <section
        aria-labelledby="track-methodology-heading"
        className="bg-white py-14 sm:py-18"
      >
        <Container>
          <div className="mx-auto max-w-6xl space-y-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#8A5E00]">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Chapter Execution System
              </span>
              <h2
                id="track-methodology-heading"
                className="mt-1.5 text-2xl font-black tracking-tight text-navy sm:text-3xl"
              >
                7-Step Learning Flow Applied to Every Chapter
              </h2>

              <ol className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {TEACHING_METHODOLOGY_STAGES.map((stage, idx) => {
                  const seqDelay = `${idx * 65}ms`;
                  return (
                    <li
                      key={stage.step}
                      style={{ "--seq-delay": seqDelay } as CSSProperties}
                      className="group/step relative overflow-hidden rounded-2xl border border-navy/12 bg-[#FAF7EE] p-4 transition-[transform,border-color,background-color] duration-200 delay-(--seq-delay) hover:-translate-y-0.5 hover:border-gold hover:bg-white"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-25 bg-linear-to-r from-navy via-gold to-[#8A5E00] transition-transform duration-300 ease-out delay-(--seq-delay) group-hover/step:scale-x-100"
                      />
                      <span className="inline-flex h-7 items-center rounded-lg bg-navy px-2 text-xs font-black text-gold">
                        Step {stage.step}
                      </span>
                      <h3 className="mt-2.5 text-sm font-extrabold text-navy">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium leading-relaxed text-navy/80">
                        {stage.description}
                      </p>
                    </li>
                  );
                })}

                <li className="flex flex-col justify-between rounded-2xl border border-gold/75 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] p-4 text-white">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-black uppercase text-navy">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Self-Check
                    </span>
                    <h3 className="mt-2.5 text-sm font-black text-white">
                      {deepDive.practicePrompt.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-white/85">
                      {deepDive.practicePrompt.subtitle}
                    </p>
                  </div>

                  <Link
                    href={guidanceHref}
                    className="mt-4 inline-flex min-h-9 items-center justify-center gap-1.5 rounded-xl bg-gold px-3.5 py-2 text-xs font-extrabold text-navy transition-colors hover:bg-[#E7A922]"
                  >
                    <span>Book Session</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ol>
            </div>

            {/* Motto Banner */}
            <div className="rounded-3xl border border-gold/65 bg-linear-to-r from-navy via-[#0A295E] to-navy px-6 py-6 text-center text-white shadow-sm sm:px-10">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{COURSE_MOTTO.heading}</span>
              </div>
              <p className="mt-1.5 text-lg font-black tracking-tight text-white sm:text-xl">
                {COURSE_MOTTO.tagline}
              </p>
            </div>

            {/* Sibling Tracks Switcher */}
            <div className="border-t border-navy/12 pt-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-black text-navy sm:text-xl">
                  Explore Other Physics Programs
                </h3>
                <Link
                  href="/courses"
                  className="text-xs font-extrabold text-[#8A5E00] hover:underline sm:text-sm"
                >
                  Back to All Courses Overview →
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {siblingPrograms.map((sibling) => (
                  <Link
                    key={sibling.id}
                    href={`/courses/${sibling.id}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-navy/15 bg-[#FAF7EE] p-5 transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-gold hover:bg-[#FFF9EB]"
                  >
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#8A5E00]">
                        {sibling.badge}
                      </span>
                      <h4 className="mt-1 text-lg font-black text-navy">
                        {sibling.title}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-navy/80">
                        {sibling.headline}
                      </p>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold transition-transform duration-150 group-hover:translate-x-0.5">
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
