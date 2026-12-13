import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import { MISSION_VISION_CONTENT } from "./about-mission-data";

export function OurPromiseBanner() {
  const { promise } = MISSION_VISION_CONTENT;

  return (
    <div className="mt-12 sm:mt-14">
      <div className="relative overflow-hidden rounded-3xl border border-gold/65 bg-linear-to-br from-[#FFFDF7] via-white to-[#FAF7EE] p-6 shadow-[0_18px_44px_-20px_rgba(6,30,70,0.22)] sm:p-8 lg:p-9">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-navy via-gold to-navy"
        />

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-8">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/65 bg-[#FFF9EB] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.15em] text-navy">
              <ShieldCheck
                className="h-3.5 w-3.5 text-[#9A6B00]"
                aria-hidden="true"
              />
              <span>{promise.badge}</span>
            </div>

            <h3 className="mt-3 text-xl font-black tracking-tight text-navy sm:text-2xl lg:text-[26px]">
              {promise.title}
            </h3>

            <p className="mt-2.5 border-l-4 border-gold pl-4 text-sm font-semibold leading-relaxed text-navy/90 sm:text-base">
              {promise.statement}
            </p>

            <ul
              aria-label="Student outcomes promised by PPL Physics"
              className="mt-4 flex flex-wrap gap-2.5"
            >
              {promise.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-navy/12 bg-white px-3 py-1.5 text-xs font-bold text-navy shadow-2xs"
                >
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
            <GoldCtaButton href="/contact" className="w-full justify-center">
              Start Your Physics Journey
            </GoldCtaButton>

            <Link
              href="/services"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-navy/25 bg-white px-5 py-3 text-sm font-bold text-navy transition-colors hover:border-gold hover:bg-navy hover:text-white"
            >
              <span>Explore Courses</span>
              <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
