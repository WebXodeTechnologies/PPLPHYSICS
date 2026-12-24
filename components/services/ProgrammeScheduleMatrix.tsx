"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  COURSE_MOTTO,
  COURSE_PROGRAMMES,
  type CourseProgramme,
  type ProgramId,
} from "./services-data";

type TrackFilter = "all" | ProgramId;

const FILTER_TABS: readonly { id: TrackFilter; label: string }[] = [
  { id: "all", label: "All Tracks" },
  { id: "neet-physics", label: "NEET Physics" },
  { id: "jee-main-physics", label: "JEE Main" },
  { id: "jee-advanced-physics", label: "JEE Advanced" },
];

function ProgrammeStructure({ programme }: { programme: CourseProgramme }) {
  if (programme.phases && programme.phases.length > 0) {
    return (
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {programme.phases.map((phase) => (
          <div
            key={phase.label}
            className="flex items-center justify-between gap-2 rounded-xl border border-navy/10 bg-[#FAF7EE] px-3 py-2 text-xs"
          >
            <span className="font-bold text-navy">{phase.label}</span>
            <span className="whitespace-nowrap font-extrabold text-[#8A5E00]">
              {phase.window}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {programme.highlights?.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-1.5 rounded-full border border-navy/12 bg-[#FAF7EE] px-3 py-1 text-xs font-bold text-navy"
        >
          <CheckCircle2
            className="h-3.5 w-3.5 shrink-0 text-[#8A5E00]"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface ProgrammeScheduleMatrixProps {
  /** Pass a specific programId on /courses/[slug] to lock the table to one track */
  trackFilter?: ProgramId;
  /** Hide the filter tabs when locked to a single track */
  hideTabs?: boolean;
  /** Hide the bottom motto strip if rendered elsewhere */
  showMotto?: boolean;
}

export function ProgrammeScheduleMatrix({
  trackFilter,
  hideTabs = false,
  showMotto = true,
}: ProgrammeScheduleMatrixProps) {
  const [selectedTab, setSelectedTab] = useState<TrackFilter>(
    trackFilter ?? "all",
  );

  const activeFilter = trackFilter ?? selectedTab;
  const visibleProgrammes =
    activeFilter === "all"
      ? COURSE_PROGRAMMES
      : COURSE_PROGRAMMES.filter((p) => p.programId === activeFilter);

  return (
    <section
      id="programme-schedule"
      aria-labelledby="programme-schedule-heading"
      className="relative overflow-x-clip border-y border-navy/10 bg-linear-to-b from-white via-[#FFFDF7] to-[#FAF7EE] py-14 sm:py-18 lg:py-22"
    >
      <Container>
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:items-end md:text-left">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/70 bg-[#FFF9EB] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-navy">
                <Calendar
                  className="h-3.5 w-3.5 text-[#8A5E00]"
                  aria-hidden="true"
                />
                <span>Batch Schedules &amp; Timelines</span>
              </span>

              <h2
                id="programme-schedule-heading"
                className="mt-3 text-2xl font-black tracking-tight text-navy sm:text-3xl lg:text-4xl"
              >
                Programmes Offered
              </h2>
              <p className="mt-1.5 text-sm font-medium text-navy/80 sm:text-base">
                Clear start dates, syllabus windows, and revision phases for
                students and parents.
              </p>
            </div>

            {!hideTabs && (
              <div
                role="tablist"
                aria-label="Filter programmes by exam track"
                className="inline-flex w-full flex-wrap justify-center gap-1.5 rounded-2xl border border-navy/15 bg-white p-1.5 shadow-2xs sm:w-auto"
              >
                {FILTER_TABS.map((tab) => {
                  const count =
                    tab.id === "all"
                      ? COURSE_PROGRAMMES.length
                      : COURSE_PROGRAMMES.filter((p) => p.programId === tab.id)
                          .length;
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedTab(tab.id)}
                      className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors duration-150 sm:text-sm ${
                        isActive
                          ? "bg-navy text-white shadow-xs"
                          : "text-navy hover:bg-[#FFF9EB]"
                      }`}
                    >
                      {tab.label}{" "}
                      <span
                        className={isActive ? "text-gold" : "text-[#8A5E00]"}
                      >
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Desktop Table View (md+) */}
          <div className="mt-8 hidden overflow-hidden rounded-3xl border border-navy/15 bg-white shadow-sm md:block">
            <div className="grid grid-cols-12 items-center border-b border-gold/40 bg-navy px-6 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-gold">
              <div className="col-span-4">Programme</div>
              <div className="col-span-2">Duration</div>
              <div className="col-span-5">Course Structure</div>
              <div className="col-span-1 text-right">Action</div>
            </div>

            <div className="divide-y divide-navy/10">
              {visibleProgrammes.map((programme) => (
                <div
                  key={programme.id}
                  className="grid grid-cols-12 items-center gap-4 px-6 py-5 transition-colors hover:bg-[#FFFDF7]"
                >
                  <div className="col-span-4 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-navy/8 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-navy">
                        {programme.trackLabel}
                      </span>
                      <span className="rounded-full border border-gold/65 bg-[#FFF9EB] px-2.5 py-0.5 text-[10px] font-extrabold text-[#8A5E00]">
                        {programme.audienceBadge}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-black text-navy">
                      {programme.name}
                    </h3>
                  </div>

                  <div className="col-span-2 min-w-0">
                    <p className="text-sm font-black text-navy">
                      {programme.duration}
                    </p>
                    {programme.durationNote && (
                      <p className="text-xs font-bold text-[#8A5E00]">
                        {programme.durationNote}
                      </p>
                    )}
                  </div>

                  <div className="col-span-5 min-w-0">
                    <ProgrammeStructure programme={programme} />
                  </div>

                  <div className="col-span-1 flex justify-end">
                    <Link
                      href={programme.enquireHref}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-extrabold text-navy transition-colors hover:bg-[#FFF9EB] hover:text-[#8A5E00]"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Stacked Cards (< md) */}
          <div className="mt-6 space-y-4 md:hidden">
            {visibleProgrammes.map((programme) => (
              <article
                key={programme.id}
                className="rounded-2xl border border-navy/15 bg-white p-5 shadow-2xs"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-navy px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-gold">
                    {programme.trackLabel}
                  </span>
                  <span className="rounded-full border border-gold/65 bg-[#FFF9EB] px-2.5 py-0.5 text-[10px] font-extrabold text-[#8A5E00]">
                    {programme.audienceBadge}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-black text-navy">
                  {programme.name}
                </h3>

                <div className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#FAF7EE] px-3 py-1.5 text-xs font-bold text-navy">
                  <Calendar
                    className="h-3.5 w-3.5 text-[#8A5E00]"
                    aria-hidden="true"
                  />
                  <span>{programme.duration}</span>
                  {programme.durationNote && (
                    <span className="text-[#8A5E00]">
                      ({programme.durationNote})
                    </span>
                  )}
                </div>

                <div className="mt-3.5 border-t border-navy/10 pt-3.5">
                  <ProgrammeStructure programme={programme} />
                </div>

                <Link
                  href={programme.enquireHref}
                  className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#0D3270]"
                >
                  <span>Enquire for This Batch</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-gold"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ))}
          </div>

          {/* Closing Motto Strip */}
          {showMotto && (
            <div className="mt-10 rounded-3xl border border-gold/65 bg-linear-to-r from-navy via-[#0A295E] to-navy px-6 py-7 text-center text-white shadow-sm sm:px-10">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{COURSE_MOTTO.heading}</span>
              </div>
              <p className="mt-2 text-lg font-black tracking-tight text-white sm:text-2xl">
                {COURSE_MOTTO.tagline}
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
