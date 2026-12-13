"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Atom,
  BookCheck,
  Compass,
  PlayCircle,
  Radio,
  School,
  Stethoscope,
} from "lucide-react";
import {
  ABOUT_META,
  PLATFORM_USE_CASE_TILES,
  type PlatformUseCaseTile,
} from "./about-journey-data";

function TileIcon({ kind }: { kind: PlatformUseCaseTile["icon"] }) {
  const iconClass = "h-4 w-4 text-navy";
  switch (kind) {
    case "neet":
      return <Stethoscope className={iconClass} aria-hidden="true" />;
    case "jee":
      return <Atom className={iconClass} aria-hidden="true" />;
    case "live":
      return <Radio className={iconClass} aria-hidden="true" />;
    case "recorded":
      return <PlayCircle className={iconClass} aria-hidden="true" />;
    case "offline":
      return <School className={iconClass} aria-hidden="true" />;
    case "pyq":
      return <BookCheck className={iconClass} aria-hidden="true" />;
  }
}

export function AboutNarrativeColumn() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex h-full min-w-0 flex-col justify-between lg:col-span-6">
      <div>
        <motion.div
          initial={prefersReducedMotion ? false : { y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-gold/75 bg-white px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy shadow-2xs"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
          </span>
          <Compass className="h-3.5 w-3.5 text-[#9A6B00]" aria-hidden="true" />
          <span>{ABOUT_META.eyebrow}</span>
        </motion.div>

        <h1
          id="about-ppl-heading"
          className="mt-4 text-3xl font-black tracking-tight text-navy sm:text-4xl lg:text-[44px] lg:leading-[1.12]"
        >
          <span className="block">{ABOUT_META.headlineLead}</span>
          <span className="mt-1 block bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
            {ABOUT_META.headlineAccent}
          </span>
        </h1>

        <motion.div
          initial={prefersReducedMotion ? false : { y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.4, delay: 0.05, ease: "easeOut" }}
          className="mt-5 rounded-2xl border border-navy/12 bg-white/95 p-5 shadow-[0_14px_34px_-18px_rgba(6,30,70,0.2)] sm:p-6"
        >
          <div className="space-y-3.5 border-l-4 border-gold pl-4 sm:pl-5">
            {ABOUT_META.paragraphs.map((text, idx) => (
              <p
                key={text}
                className={
                  idx === 0
                    ? "text-sm font-bold leading-relaxed text-navy sm:text-base lg:text-[16.5px]"
                    : "text-sm font-medium leading-relaxed text-navy/85"
                }
              >
                {text}
              </p>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 6 Unique Website Use-Case Tiles */}
      <ul
        aria-label="PPL Physics platform capabilities and exam tracks"
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5"
      >
        {PLATFORM_USE_CASE_TILES.map((tile, idx) => (
          <motion.li
            key={tile.id}
            initial={prefersReducedMotion ? false : { y: 10 }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.35,
              delay: 0.08 + idx * 0.04,
              ease: "easeOut",
            }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-navy/12 bg-white p-3.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/80 sm:p-4"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-navy via-gold to-navy transition-transform duration-300 group-hover:scale-x-100"
            />

            <div className="flex items-center justify-between gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gold/55 bg-[#FFF9EB]">
                <TileIcon kind={tile.icon} />
              </span>
              <span
                aria-hidden="true"
                className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A6B00]"
              >
                0{idx + 1}
              </span>
            </div>

            <div className="mt-3">
              <p className="truncate text-sm font-black tracking-tight text-navy sm:text-[15px]">
                {tile.value}
              </p>
              <p className="mt-0.5 truncate text-xs font-bold text-navy/85">
                {tile.label}
              </p>
              <p className="mt-1 truncate text-[11px] font-semibold text-[#9A6B00]">
                {tile.sublabel}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
