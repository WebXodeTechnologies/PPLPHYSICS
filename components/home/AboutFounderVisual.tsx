"use client";

import Image from "next/image";
import { Award, CheckCircle2, GraduationCap } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ParallaxColumn } from "@/components/motion/ScrollMotion";

export function AboutFounderVisual() {
  const founderDisplay = `${SITE_CONFIG.founderName} (${SITE_CONFIG.founderAlias})`;

  return (
    <ParallaxColumn
      offset={14}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      {/* Decorative Offset Gold & Navy Backdrop Frame */}
      <div
        aria-hidden="true"
        className="absolute -bottom-4 -right-4 top-4 left-4 rounded-3xl border border-gold/45 bg-linear-to-br from-[#FFF8E6] via-white to-[#EEF3FB]"
      />

      {/* Main Portrait Card */}
      <div className="relative overflow-hidden rounded-3xl border border-navy/15 bg-navy shadow-[0_24px_60px_-20px_rgba(6,30,70,0.34)]">
        <div className="relative aspect-4/5 w-full overflow-hidden">
          <Image
            src="/images/founder/img1.webp"
            alt={`${founderDisplay} – Founder and Physics Mentor at ${SITE_CONFIG.name}`}
            width={640}
            height={800}
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 500px"
            className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
          />

          {/* Subtle Bottom Navy Gradient for Crisp Overlay Legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-[#061E46]/95 via-[#061E46]/55 to-transparent"
          />

          {/* Founder Nameplate Inside Bottom of Portrait */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-navy/85 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.15em] text-gold backdrop-blur-xs">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Founder &amp; Physics Mentor</span>
            </div>

            <p className="mt-2 text-lg font-extrabold tracking-tight text-white sm:text-xl">
              {SITE_CONFIG.founderName}
            </p>
            <p className="text-xs font-semibold text-white/85">
              {SITE_CONFIG.founderAlias} • 20 Years of Teaching Experience
            </p>
          </div>
        </div>
      </div>

      {/* Floating Top-Left Experience Pill (Black Text on Crisp Light Card) */}
      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-gold/60 bg-white/95 p-3.5 shadow-[0_14px_34px_-16px_rgba(6,30,70,0.28)] backdrop-blur-xs sm:absolute sm:-left-6 sm:top-6 sm:mt-0 sm:max-w-60">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/50 bg-[#FFF9EB]">
          <Award className="h-5 w-5 text-gold" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-extrabold text-black">
            180/180 NEET Physics
          </p>
          <p className="mt-0.5 text-[11px] font-medium leading-snug text-black">
            Mentor behind Tamil Nadu&apos;s 2020 perfect score milestone
          </p>
        </div>
      </div>

      {/* Floating Bottom-Right Track Record Strip */}
      <div className="mt-3 flex items-center gap-2.5 rounded-2xl border border-navy/15 bg-navy px-4 py-3 text-white shadow-lg sm:absolute sm:-bottom-5 sm:-right-3 sm:mt-0">
        <CheckCircle2
          className="h-4 w-4 shrink-0 text-gold"
          aria-hidden="true"
        />
        <span className="text-xs font-bold tracking-wide">
          13 Yrs Narayana IIT-JEE • 7 Yrs NEET
        </span>
      </div>
    </ParallaxColumn>
  );
}
