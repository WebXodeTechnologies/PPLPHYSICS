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
  { id: "neet-physics", label: "NEET" },
  { id: "jee-main-physics", label: "JEE Main" },
  { id: "jee-advanced-physics", label: "JEE Advanced" },
];

function ProgrammeStructure({ programme }: { programme: CourseProgramme }) {
  if (programme.phases && programme.phases.length > 0) {
    return (
      <div className="grid min-w-0 grid-cols-1 gap-2 xl:grid-cols-2">
        {programme.phases.map((phase) => (
          <div
            key={phase.label}
            className="flex min-w-0 flex-col items-start justify-between gap-1 rounded-xl border border-navy/10 bg-[#FAF7EE] px-3.5 py-2.5 text-xs 2xl:flex-row 2xl:items-center 2xl:gap-3"
          >
            <span className="font-bold leading-snug text-navy">
              {phase.label}
            </span>
            <span className="shrink-0 whitespace-nowrap font-extrabold text-[#8A5E00]">
              {phase.window}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className="flex min-w-0 flex-wrap gap-1.5 sm:gap-2">
      {programme.highlights?.map((item) => (
        <li
          key={item}
          className="inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-full border border-navy/12 bg-[#FAF7EE] px-2.5 py-1 text-xs font-bold text-navy"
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
      className="relative overflow-x-clip border-y border-navy/10 bg-linear-to-b from-white via-[#FFFDF7] to-[#FAF7EE] py-12 sm:py-16 lg:py-20 xl:py-24 [@media(min-width:240rem)]:py-32"
    >
      <Container className="">
        <div className="w-full">
          {/* Header */}
          <div className="flex flex-col items-center justify-between gap-5 text-center lg:flex-row lg:items-end lg:gap-8 lg:text-left">
            <div className="max-w-2xl 2xl:max-w-3xl [@media(min-width:240rem)]:max-w-4xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/70 bg-[#FFF9EB] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-navy [@media(min-width:240rem)]:px-4.5 [@media(min-width:240rem)]:py-1.5 [@media(min-width:240rem)]:text-sm">
                <Calendar
                  className="h-3.5 w-3.5 text-[#8A5E00] [@media(min-width:240rem)]:h-4 [@media(min-width:240rem)]:w-4"
                  aria-hidden="true"
                />
                <span>Batch Schedules &amp; Timelines</span>
              </span>

              <h2
                id="programme-schedule-heading"
                className="mt-3 text-2xl font-black tracking-tight text-navy sm:text-3xl lg:text-4xl 2xl:text-[44px] [@media(min-width:240rem)]:text-6xl"
              >
                Programmes Offered
              </h2>
              <p className="mt-1.5 text-sm font-medium text-navy/80 sm:text-base 2xl:text-lg [@media(min-width:240rem)]:mt-3 [@media(min-width:240rem)]:text-2xl">
                Clear start dates, syllabus windows, and revision phases for
                students and parents.
              </p>
            </div>

            {!hideTabs && (
              <div
                role="tablist"
                aria-label="Filter programmes by exam track"
                className="inline-flex w-full flex-wrap justify-center gap-1.5 rounded-2xl border border-navy/15 bg-white p-1.5 shadow-2xs sm:w-auto [@media(min-width:240rem)]:gap-2.5 [@media(min-width:240rem)]:rounded-3xl [@media(min-width:240rem)]:p-2.5"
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
                      className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors duration-150 sm:text-sm [@media(min-width:240rem)]:rounded-2xl [@media(min-width:240rem)]:px-6 [@media(min-width:240rem)]:py-3.5 [@media(min-width:240rem)]:text-lg ${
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

          {/* Desktop Matrix View (md+) */}
          <div className="mt-8 hidden w-full overflow-hidden rounded-3xl border border-navy/15 bg-white shadow-sm md:block [@media(min-width:240rem)]:mt-12 [@media(min-width:240rem)]:rounded-4xl">
            <div className="grid grid-cols-12 items-center gap-4 border-b border-gold/40 bg-navy px-6 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-gold xl:gap-6 xl:px-8 xl:py-5 [@media(min-width:240rem)]:gap-8 [@media(min-width:240rem)]:px-10 [@media(min-width:240rem)]:py-6 [@media(min-width:240rem)]:text-base">
              <div className="md:col-span-4 xl:col-span-3">Programme</div>
              <div className="md:col-span-2 xl:col-span-2">Duration</div>
              <div className="md:col-span-6 xl:col-span-7">
                Course Structure
              </div>
            </div>

            <div className="divide-y divide-navy/10">
              {visibleProgrammes.map((programme) => (
                <div
                  key={programme.id}
                  className="grid grid-cols-12 items-center gap-4 px-6 py-5 transition-colors hover:bg-[#FFFDF7] xl:gap-6 xl:px-8 xl:py-6 [@media(min-width:240rem)]:gap-8 [@media(min-width:240rem)]:px-10 [@media(min-width:240rem)]:py-8"
                >
                  <div className="min-w-0 md:col-span-4 xl:col-span-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-navy/8 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-navy [@media(min-width:240rem)]:px-3 [@media(min-width:240rem)]:py-1 [@media(min-width:240rem)]:text-xs">
                        {programme.trackLabel}
                      </span>
                      <span className="rounded-full border border-gold/65 bg-[#FFF9EB] px-2.5 py-0.5 text-[10px] font-extrabold text-[#8A5E00] [@media(min-width:240rem)]:px-3 [@media(min-width:240rem)]:py-1 [@media(min-width:240rem)]:text-xs">
                        {programme.audienceBadge}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-black text-navy 2xl:text-lg [@media(min-width:240rem)]:mt-2.5 [@media(min-width:240rem)]:text-2xl">
                      {programme.name}
                    </h3>
                  </div>

                  <div className="min-w-0 md:col-span-2 xl:col-span-2">
                    <p className="text-sm font-black text-navy 2xl:text-[15px] [@media(min-width:240rem)]:text-xl">
                      {programme.duration}
                    </p>
                    {programme.durationNote && (
                      <p className="text-xs font-bold text-[#8A5E00] [@media(min-width:240rem)]:mt-1 [@media(min-width:240rem)]:text-base">
                        {programme.durationNote}
                      </p>
                    )}
                  </div>

                  <div className="min-w-0 md:col-span-6 xl:col-span-7">
                    <ProgrammeStructure programme={programme} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Small Tablet Stacked Cards (< md) */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
            {visibleProgrammes.map((programme) => (
              <article
                key={programme.id}
                className="flex flex-col justify-between rounded-2xl border border-navy/15 bg-white p-5 shadow-2xs"
              >
                <div>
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

                  <div className="mt-2 inline-flex flex-wrap items-center gap-2 rounded-lg bg-[#FAF7EE] px-3 py-1.5 text-xs font-bold text-navy">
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
            <div className="mt-10 rounded-3xl border border-gold/65 bg-linear-to-r from-navy via-[#0A295E] to-navy px-6 py-7 text-center text-white shadow-sm sm:px-10 2xl:py-9 [@media(min-width:240rem)]:mt-14 [@media(min-width:240rem)]:rounded-4xl [@media(min-width:240rem)]:px-16 [@media(min-width:240rem)]:py-12">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-gold [@media(min-width:240rem)]:text-base">
                <Sparkles
                  className="h-3.5 w-3.5 [@media(min-width:240rem)]:h-5 [@media(min-width:240rem)]:w-5"
                  aria-hidden="true"
                />
                <span>{COURSE_MOTTO.heading}</span>
              </div>
              <p className="mt-2 text-lg font-black tracking-tight text-white sm:text-2xl 2xl:text-[28px] [@media(min-width:240rem)]:mt-3 [@media(min-width:240rem)]:text-4xl">
                {COURSE_MOTTO.tagline}
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
