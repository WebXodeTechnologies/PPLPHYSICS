"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import {
  ABOUT_META,
  TEACHING_ERAS,
  type TeachingEra,
} from "./about-journey-data";

function EraCard({ era }: { era: TeachingEra }) {
  const isNavy = era.variant === "navy";
  const Icon = isNavy ? Award : GraduationCap;

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 sm:p-5.5 ${
        isNavy
          ? "border-gold/65 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] text-white shadow-[0_18px_40px_-16px_rgba(6,30,70,0.48)]"
          : "border-navy/15 bg-white text-navy shadow-[0_12px_30px_-16px_rgba(6,30,70,0.16)] hover:border-gold/80"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 ${
          isNavy
            ? "bg-linear-to-r from-gold via-[#F3C64F] to-gold"
            : "bg-linear-to-r from-navy via-gold to-navy opacity-75"
        }`}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-black tracking-wider ${
              isNavy
                ? "bg-gold text-navy"
                : "border border-gold/65 bg-[#FFF9EB] text-navy"
            }`}
          >
            <time dateTime={era.startYear}>{era.startYear}</time>
            <span aria-hidden="true">–</span>
            <time dateTime={era.endYear}>{era.endYear}</time>
          </span>

          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
              isNavy ? "bg-white/12 text-gold" : "bg-navy/8 text-navy"
            }`}
          >
            {era.durationLabel}
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-bold ${
            isNavy ? "text-gold" : "text-[#9A6B00]"
          }`}
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{era.institutionOrRegion}</span>
        </span>
      </div>

      <div className="mt-3.5 flex items-start gap-3">
        <span
          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${
            isNavy
              ? "border-gold/45 bg-white/10 text-gold"
              : "border-gold/55 bg-[#FFFDF7] text-navy"
          }`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>

        <div className="min-w-0">
          <h3
            className={`text-base font-extrabold leading-snug tracking-tight sm:text-lg ${
              isNavy ? "text-white" : "text-navy"
            }`}
          >
            {era.headline}
          </h3>
          <p
            className={`mt-1.5 text-xs font-medium leading-relaxed sm:text-sm ${
              isNavy ? "text-white/85" : "text-navy/80"
            }`}
          >
            {era.summary}
          </p>
        </div>
      </div>

      <ul
        aria-label={`${era.headline} key areas`}
        className="mt-3.5 flex flex-wrap gap-1.5 border-t border-current/10 pt-3"
      >
        {era.focusAreas.map((area) => (
          <li
            key={area}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              isNavy
                ? "bg-white/10 text-white/95"
                : "border border-navy/12 bg-[#FAF7EE] text-navy"
            }`}
          >
            {area}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function TeachingJourneyLedger() {
  const prefersReducedMotion = useReducedMotion();
  const [firstEra, secondEra] = TEACHING_ERAS;

  return (
    <div className="flex h-full min-w-0 lg:col-span-6">
      <CornerAccentFrame active tone="dual" className="flex h-full w-full">
        <div className="flex h-full w-full flex-col justify-between rounded-3xl border border-navy/12 bg-[#FFFDF7]/95 p-5 shadow-[0_20px_48px_-20px_rgba(6,30,70,0.22)] sm:p-6.5">
          <div className="border-b border-navy/10 pb-3.5">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#9A6B00]">
              {ABOUT_META.journeyEyebrow}
            </span>
            <h2
              id="teaching-journey-heading"
              className="mt-1 text-xl font-extrabold tracking-tight text-navy sm:text-2xl"
            >
              {ABOUT_META.journeyHeadline}
            </h2>
            <p className="mt-1 text-xs font-medium text-navy/75 sm:text-sm">
              {ABOUT_META.journeySubtext}
            </p>
          </div>

          <ol
            aria-labelledby="teaching-journey-heading"
            className="mt-4 flex flex-1 flex-col justify-between gap-3"
          >
            <motion.li
              initial={prefersReducedMotion ? false : { y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, delay: 0.06, ease: "easeOut" }}
            >
              <EraCard era={firstEra} />
            </motion.li>

            {/* Balanced Gold Signal Bridge */}
            <li aria-hidden="true" className="flex items-center gap-2.5 py-0.5">
              <div className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-gold/35">
                <motion.span
                  animate={
                    prefersReducedMotion ? undefined : { x: ["-100%", "200%"] }
                  }
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-transparent via-gold to-transparent"
                />
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/75 bg-white px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-navy shadow-2xs">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {ABOUT_META.transitionBadge}
              </span>

              <div className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-gold/35">
                <motion.span
                  animate={
                    prefersReducedMotion ? undefined : { x: ["-100%", "200%"] }
                  }
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-transparent via-gold to-transparent"
                />
              </div>
            </li>

            <motion.li
              initial={prefersReducedMotion ? false : { y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, delay: 0.14, ease: "easeOut" }}
            >
              <EraCard era={secondEra} />
            </motion.li>
          </ol>
        </div>
      </CornerAccentFrame>
    </div>
  );
}
