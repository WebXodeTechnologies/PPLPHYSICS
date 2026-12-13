import { Compass, Globe, Target } from "lucide-react";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import { MISSION_VISION_CONTENT } from "./about-mission-data";

export function VisionMissionCards() {
  const { vision, mission } = MISSION_VISION_CONTENT;

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
      {/* LEFT CARD: Our Vision (Crisp White & Gold Rim) */}
      <div className="flex h-full min-w-0 lg:col-span-6">
        <CornerAccentFrame active tone="dual" className="flex h-full w-full">
          <article className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-navy/15 bg-white p-6 shadow-[0_16px_38px_-18px_rgba(6,30,70,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/80 sm:p-7 lg:p-8">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-navy via-gold to-navy"
            />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/65 bg-[#FFF9EB] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-navy">
                  <Globe
                    className="h-3.5 w-3.5 text-[#9A6B00]"
                    aria-hidden="true"
                  />
                  <span>{vision.badge}</span>
                </span>

                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6B00]">
                  {vision.tag}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/55 bg-[#FFFDF7] text-navy">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-2xl font-black tracking-tight text-navy sm:text-[26px]">
                  {vision.title}
                </h3>
              </div>

              <p className="mt-4 border-l-4 border-gold pl-4 text-sm font-semibold leading-relaxed text-navy/90 sm:text-base lg:text-[17px]">
                {vision.statement}
              </p>
            </div>

            <ul
              aria-label="Vision highlights"
              className="mt-6 flex flex-wrap gap-2 border-t border-navy/10 pt-4"
            >
              {vision.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-navy/12 bg-[#FAF7EE] px-3 py-1.5 text-xs font-bold text-navy"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </CornerAccentFrame>
      </div>

      {/* RIGHT CARD: Our Mission (Deep Navy Signature Card) */}
      <div className="flex h-full min-w-0 lg:col-span-6">
        <article className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-gold/70 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] p-6 text-white shadow-[0_20px_48px_-18px_rgba(6,30,70,0.48)] transition-all duration-200 hover:-translate-y-0.5 sm:p-7 lg:p-8">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-gold via-[#F3C64F] to-gold"
          />

          {/* Subtle Radial Gold Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(217,154,24,0.22),transparent_70%)]"
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-navy">
                <Target className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{mission.badge}</span>
              </span>

              <span className="text-[11px] font-extrabold uppercase tracking-wider text-gold">
                {mission.tag}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/45 bg-white/10 text-gold">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-2xl font-black tracking-tight text-white sm:text-[26px]">
                {mission.title}
              </h3>
            </div>

            <p className="mt-4 border-l-4 border-gold pl-4 text-sm font-medium leading-relaxed text-white/90 sm:text-base lg:text-[17px]">
              {mission.statement}
            </p>
          </div>

          <ul
            aria-label="Mission highlights"
            className="relative z-10 mt-6 flex flex-wrap gap-2 border-t border-white/15 pt-4"
          >
            {mission.highlights.map((item) => (
              <li
                key={item}
                className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold text-white/95"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}
