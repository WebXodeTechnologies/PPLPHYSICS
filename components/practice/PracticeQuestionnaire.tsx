"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import {
  PRACTICE_QUESTIONS,
  PRACTICE_TRACK_TABS,
  type PracticeTrackFilter,
} from "./practice-data";

function parseInitialTrack(param: string | null): PracticeTrackFilter {
  if (
    param === "neet-physics" ||
    param === "jee-main-physics" ||
    param === "jee-advanced-physics"
  ) {
    return param;
  }
  return "all";
}

export function PracticeQuestionnaire() {
  const searchParams = useSearchParams();
  const [selectedTrack, setSelectedTrack] = useState<PracticeTrackFilter>(() =>
    parseInitialTrack(searchParams.get("exam")),
  );
  const [answers, setAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>(
    {},
  );

  const visibleQuestions =
    selectedTrack === "all"
      ? PRACTICE_QUESTIONS
      : PRACTICE_QUESTIONS.filter((q) => q.exam === selectedTrack);

  const attemptedCount = visibleQuestions.filter((q) => answers[q.id]).length;
  const correctCount = visibleQuestions.filter(
    (q) => answers[q.id] === q.correctOption,
  ).length;
  const accuracy =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  const handleSelectOption = (
    questionId: string,
    optionId: "A" | "B" | "C" | "D",
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <div className="bg-white text-navy">
      {/* HERO + FILTER + LIVE SCOREBOARD */}
      <section
        aria-labelledby="practice-hero-heading"
        className="relative overflow-x-clip border-b border-navy/10 bg-linear-to-b from-[#FAF7EE] via-[#FFFDF7] to-white pt-10 pb-14 sm:pt-14 sm:pb-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]"
        />

        <Container className="relative z-10">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/80 bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-navy shadow-2xs">
                <ClipboardCheck
                  className="h-3.5 w-3.5 text-[#8A5E00]"
                  aria-hidden="true"
                />
                <span>Physics Diagnostic &amp; Practice</span>
              </span>

              <h1
                id="practice-hero-heading"
                className="mt-4 text-3xl font-black tracking-tight text-navy sm:text-5xl lg:leading-[1.12]"
              >
                Test Your{" "}
                <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
                  First-Principles Physics
                </span>
              </h1>

              <p className="mx-auto mt-3.5 max-w-2xl text-sm font-medium leading-relaxed text-navy/85 sm:text-base">
                Attempt curated NEET, JEE Main, and JEE Advanced Physics
                questions. Select an option to unlock instant step-by-step
                concept explanations.
              </p>
            </div>

            {/* Track Selector + Live Score Bar */}
            <div className="mt-9 flex flex-col justify-between gap-4 rounded-2xl border border-navy/15 bg-white p-4 shadow-2xs sm:p-5 lg:flex-row lg:items-center">
              <div
                role="tablist"
                aria-label="Filter practice questions by exam track"
                className="flex flex-wrap gap-1.5"
              >
                {PRACTICE_TRACK_TABS.map((tab) => {
                  const active = selectedTrack === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTrack(tab.id)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors duration-150 sm:text-sm ${
                        active
                          ? "bg-navy text-white"
                          : "bg-[#FAF7EE] text-navy hover:bg-[#FFF9EB]"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                          active
                            ? "bg-gold text-navy"
                            : "border border-gold/60 bg-white text-[#8A5E00]"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Live Score Counter */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-3 lg:justify-end lg:border-t-0 lg:pt-0">
                <div className="flex items-center gap-4 text-xs sm:text-sm">
                  <div>
                    <span className="font-bold text-navy/70">Attempted: </span>
                    <span className="font-black text-navy">
                      {attemptedCount}/{visibleQuestions.length}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-navy/70">Correct: </span>
                    <span className="font-black text-emerald-700">
                      {correctCount}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-navy/70">Accuracy: </span>
                    <span className="font-black text-[#8A5E00]">
                      {accuracy}%
                    </span>
                  </div>
                </div>

                {attemptedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-navy/20 bg-[#FAF7EE] px-3 py-1.5 text-xs font-extrabold text-navy transition-colors hover:border-gold hover:bg-[#FFF9EB]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-[#8A5E00]" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* QUESTIONS LIST */}
      <section
        aria-label="Physics practice questions"
        className="py-12 sm:py-16"
      >
        <Container>
          <div className="mx-auto max-w-4xl space-y-6">
            {visibleQuestions.map((item, idx) => {
              const chosen = answers[item.id];
              const isAnswered = Boolean(chosen);
              const isCorrect = chosen === item.correctOption;
              const seqDelay = `${(idx % 4) * 60}ms`;

              return (
                <article
                  key={item.id}
                  style={{ "--seq-delay": seqDelay } as CSSProperties}
                  className="group/q relative overflow-hidden rounded-2xl border border-navy/15 bg-white p-5 shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-gold hover:shadow-md sm:p-7"
                >
                  {/* Sequential Top Sweep */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-20 bg-linear-to-r from-navy via-gold to-[#8A5E00] transition-transform duration-300 ease-out delay-(--seq-delay) group-hover/q:scale-x-100"
                  />

                  {/* Metadata Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-navy px-2.5 py-1 text-xs font-black text-gold">
                        Q{idx + 1}
                      </span>
                      <span className="rounded-full border border-gold/65 bg-[#FFF9EB] px-3 py-0.5 text-xs font-extrabold text-[#8A5E00]">
                        {item.examLabel}
                      </span>
                      <span className="text-xs font-bold text-navy/75">
                        {item.topic}
                      </span>
                    </div>

                    <span className="rounded-full border border-navy/15 bg-[#FAF7EE] px-2.5 py-0.5 text-[11px] font-extrabold text-navy">
                      {item.difficulty}
                    </span>
                  </div>

                  {/* Question Stem */}
                  <h2 className="mt-4 text-base font-extrabold leading-relaxed text-navy sm:text-lg">
                    {item.question}
                  </h2>

                  {/* 4 Options Grid */}
                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {item.options.map((opt) => {
                      const isThisChosen = chosen === opt.id;
                      const isThisCorrect = item.correctOption === opt.id;

                      let optionStyle =
                        "border-navy/15 bg-[#FAF7EE] text-navy hover:border-gold hover:bg-[#FFF9EB]";

                      if (isAnswered) {
                        if (isThisCorrect) {
                          optionStyle =
                            "border-emerald-600 bg-emerald-50 text-emerald-950";
                        } else if (isThisChosen) {
                          optionStyle =
                            "border-rose-600 bg-rose-50 text-rose-950";
                        } else {
                          optionStyle = "border-navy/10 bg-white text-navy/65";
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectOption(item.id, opt.id)}
                          aria-pressed={isThisChosen}
                          className={`flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-xs font-bold transition-colors duration-150 sm:text-sm ${optionStyle}`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                                isAnswered && isThisCorrect
                                  ? "bg-emerald-600 text-white"
                                  : isAnswered && isThisChosen
                                    ? "bg-rose-600 text-white"
                                    : "bg-navy text-gold"
                              }`}
                            >
                              {opt.id}
                            </span>
                            <span>{opt.text}</span>
                          </div>

                          {isAnswered && isThisCorrect && (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-emerald-600"
                              aria-hidden="true"
                            />
                          )}
                          {isAnswered && isThisChosen && !isThisCorrect && (
                            <XCircle
                              className="h-4 w-4 shrink-0 text-rose-600"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Step-by-Step Solution Box (Revealed on Answer) */}
                  {isAnswered ? (
                    <div
                      className={`mt-5 rounded-2xl border p-4 sm:p-5 ${
                        isCorrect
                          ? "border-emerald-300 bg-emerald-50/70"
                          : "border-amber-300 bg-[#FFFDF7]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider ${
                            isCorrect ? "text-emerald-800" : "text-[#8A5E00]"
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="h-4 w-4" />
                              <span>Correct Answer ({item.correctOption})</span>
                            </>
                          ) : (
                            <>
                              <HelpCircle className="h-4 w-4" />
                              <span>
                                Correct Answer: Option {item.correctOption}
                              </span>
                            </>
                          )}
                        </span>

                        <span className="rounded-md bg-navy px-2.5 py-0.5 text-[11px] font-bold text-gold">
                          {item.conceptTag}
                        </span>
                      </div>

                      <p className="mt-2.5 text-xs font-medium leading-relaxed text-navy/90 sm:text-sm">
                        <strong className="font-extrabold text-navy">
                          Step-by-Step Explanation:{" "}
                        </strong>
                        {item.explanation}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-4 text-xs font-semibold text-navy/60">
                      Select an option above to check your answer and view the
                      first-principles solution.
                    </p>
                  )}
                </article>
              );
            })}

            {/* Bottom Guidance & Coaching Bridge */}
            <CornerAccentFrame active tone="gold" className="w-full">
              <div className="bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] p-6 text-white sm:p-8">
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[11px] font-black uppercase tracking-wider text-navy">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      Want Personalised Doubt &amp; Error Analysis?
                    </span>
                    <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                      Master Every Physics Chapter with Lakshman Reddy (PPL Sir)
                    </h2>
                    <p className="mt-1.5 max-w-2xl text-xs font-medium leading-relaxed text-white/85 sm:text-sm">
                      Explore structured coaching tracks for Class 11–12
                      students, 12 passed-out aspirants, and repeaters—or book a
                      diagnostic counselling session.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <GoldCtaButton href="/contact">
                      Book Guidance Session
                    </GoldCtaButton>

                    <Link
                      href="/services"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-gold/60 bg-white/10 px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-white/15 sm:text-sm"
                    >
                      <BookOpen className="h-4 w-4 text-gold" />
                      <span>Explore Tracks</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </CornerAccentFrame>
          </div>
        </Container>
      </section>
    </div>
  );
}
