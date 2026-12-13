import Link from "next/link";
import { ArrowRight, Quote, Sparkles, Trophy } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import { FOUNDER_MILESTONES_DATA } from "./about-founder-data";

export function MilestonesPhilosophySection() {
  const {
    eyebrow,
    heroScore,
    heroScoreLabel,
    heroRibbon,
    headline,
    leadParagraph,
    continuationParagraph,
    milestonesHeading,
    milestones,
    philosophy,
  } = FOUNDER_MILESTONES_DATA;

  return (
    <section
      id="founder-milestones-philosophy"
      aria-labelledby="historic-milestones-heading"
      className="relative overflow-x-clip border-t border-navy/10 bg-linear-to-b from-white via-[#F8FAFC] to-[#FAF7EE] py-14 sm:py-18 lg:py-22"
    >
      {/* Light Paper Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-6xl">
          {/* 1. HERO SCOREBOARD BANNER (180 / 180 Tamil Nadu Historic Milestone) */}
          <div className="group/hero relative overflow-hidden rounded-3xl border border-gold/70 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] p-6 text-white transition-colors duration-200 hover:border-gold sm:p-8 lg:p-10">
            {/* Sequential Top Border Sweep */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left bg-linear-to-r from-gold via-[#F3C64F] to-gold transition-transform duration-300 ease-out group-hover/hero:scale-x-105"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
              {/* Visual Score Emblem */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-gold/55 bg-white/8 p-6 text-center transition-transform duration-200 ease-out group-hover/hero:-translate-y-0.5 sm:p-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-navy transition-transform duration-200 group-hover/hero:scale-[1.02]">
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                    <span>{heroRibbon}</span>
                  </span>

                  <p className="mt-4 bg-linear-to-r from-white via-[#F6D375] to-gold bg-clip-text text-5xl font-black tracking-tight text-transparent transition-transform duration-200 ease-out group-hover/hero:scale-[1.03] sm:text-6xl">
                    {heroScore}
                  </p>
                  <p className="mt-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-gold sm:text-sm">
                    {heroScoreLabel}
                  </p>
                </div>
              </div>

              {/* Historic Narrative */}
              <div className="min-w-0 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </div>

                <h2
                  id="historic-milestones-heading"
                  className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-[1.18]"
                >
                  {headline}
                </h2>

                <p className="mt-3.5 border-l-4 border-gold pl-4 text-sm font-bold leading-relaxed text-white sm:text-base">
                  {leadParagraph}
                </p>

                <p className="mt-3 text-xs font-medium leading-relaxed text-white/85 sm:text-sm">
                  {continuationParagraph}
                </p>
              </div>
            </div>
          </div>

          {/* 2. THREE VISUAL ACHIEVEMENT CARDS (Sequential Hover & Border Sweep) */}
          <div className="mt-10 sm:mt-12">
            <h3
              id="milestone-cards-heading"
              className="text-center text-xs font-extrabold uppercase tracking-[0.18em] text-[#8A5E00]"
            >
              {milestonesHeading}
            </h3>

            <ol
              aria-labelledby="milestone-cards-heading"
              className="group/grid mt-5 grid grid-cols-1 gap-5 md:grid-cols-3"
            >
              {milestones.map((item, idx) => {
                const seqDelayMs = idx * 90;

                return (
                  <li key={item.id} className="flex min-w-0">
                    <article
                      style={
                        {
                          "--seq-delay": `${seqDelayMs}ms`,
                        } as React.CSSProperties
                      }
                      className="group/card relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-navy/15 bg-white p-6 transition-[transform,border-color] duration-200 ease-out delay-(--seq-delay) hover:-translate-y-1 hover:border-gold"
                    >
                      {/* Sequential Top Accent Border */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-35 bg-linear-to-r from-navy via-gold to-navy transition-transform duration-300 ease-out delay-(--seq-delay) group-hover/card:scale-x-100"
                      />

                      {/* Subtle Bottom Border Accent */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-center scale-x-0 bg-linear-to-r from-transparent via-gold to-transparent transition-transform duration-300 ease-out delay-(--seq-delay) group-hover/card:scale-x-100"
                      />

                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex rounded-full border border-gold/65 bg-[#FFF9EB] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-navy transition-colors duration-200 delay-(--seq-delay) group-hover/card:bg-gold">
                            {item.badge}
                          </span>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#8A5E00]">
                            0{idx + 1} · {item.metricLabel}
                          </span>
                        </div>

                        <p className="mt-4 origin-left text-3xl font-black tracking-tight text-navy transition-transform duration-200 ease-out delay-(--seq-delay) group-hover/card:scale-[1.03] group-hover/card:text-[#0A295E] sm:text-4xl">
                          {item.metric}
                        </p>

                        <h4 className="mt-2 text-base font-extrabold leading-snug text-navy">
                          {item.title}
                        </h4>

                        <p className="mt-2 text-xs font-medium leading-relaxed text-navy/80 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* 3. HIS TEACHING PHILOSOPHY QUOTE & CTA */}
          <div className="group/quote mt-10 rounded-3xl border border-gold/65 bg-linear-to-br from-[#FFFDF7] via-white to-[#FAF7EE] p-6 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-gold sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="min-w-0 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-[#FFF9EB] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.15em] text-navy transition-colors duration-200 group-hover/quote:bg-gold">
                  <Quote
                    className="h-3.5 w-3.5 text-[#8A5E00]"
                    aria-hidden="true"
                  />
                  <span>{philosophy.badge}</span>
                </div>

                <blockquote className="mt-4 border-l-4 border-gold pl-4 transition-colors duration-200 group-hover/quote:border-navy sm:pl-5">
                  <p className="text-sm font-semibold italic leading-relaxed text-navy sm:text-base lg:text-[17px]">
                    &ldquo;{philosophy.quote}&rdquo;
                  </p>
                  <footer className="mt-3">
                    <cite className="not-italic">
                      <span className="block text-sm font-black text-navy">
                        {philosophy.author}
                      </span>
                      <span className="text-xs font-bold text-[#8A5E00]">
                        {philosophy.role}
                      </span>
                    </cite>
                  </footer>
                </blockquote>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
                <GoldCtaButton
                  href="/contact"
                  className="w-full justify-center"
                >
                  Learn Under PPL Sir
                </GoldCtaButton>

                <Link
                  href="/services"
                  className="group/cta inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-navy/25 bg-white px-5 py-3 text-sm font-bold text-navy transition-colors duration-150 hover:border-gold hover:bg-navy hover:text-white"
                >
                  <span>View NEET &amp; JEE Batches</span>
                  <ArrowRight
                    className="h-4 w-4 text-gold transition-transform duration-150 group-hover/cta:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
