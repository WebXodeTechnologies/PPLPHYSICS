import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { FlowReveal, ParallaxColumn } from "@/components/motion/ScrollMotion";
import { IntroductionPillars } from "./IntroductionPillars";

const IntroductionModesPanel = dynamic(
  () =>
    import("./IntroductionModesPanel").then((mod) => ({
      default: mod.IntroductionModesPanel,
    })),
  {
    loading: () => (
      <div
        aria-hidden="true"
        className="min-h-95 rounded-3xl border border-navy/10 bg-white/80"
      />
    ),
  },
);

export function IntroductionSection() {
  return (
    <section
      id="about-ppl-physics"
      aria-labelledby="introduction-heading"
      className="relative overflow-x-clip border-b border-navy/10 bg-linear-to-b from-white via-[#F9FBFE] to-[#F4F7FC] py-16 sm:py-20 lg:py-28"
    >
      {/* Subtle Ambient Light-Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(217,154,24,0.12),transparent_70%)]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: About PPL Physics Editorial + Staggered Pillars */}
          <div className="min-w-0 lg:col-span-7">
            <FlowReveal>
              <span className="inline-block rounded-full border border-gold/55 bg-[#FFF9EB] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy shadow-2xs">
                About {SITE_CONFIG.name}
              </span>

              <h2
                id="introduction-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.14]"
              >
                Welcome to{" "}
                <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
                  {SITE_CONFIG.name}
                </span>
              </h2>

              <div className="mt-4 max-w-2xl space-y-3.5 text-sm leading-relaxed text-black sm:text-base lg:text-[17px]">
                <p>
                  <strong className="font-bold text-navy">
                    {SITE_CONFIG.name}
                  </strong>{" "}
                  is a specialized Physics learning platform dedicated to
                  helping students excel in{" "}
                  <strong className="font-bold text-navy">
                    NEET, JEE Main and JEE Advanced
                  </strong>
                  . Founded by an experienced Physics educator, PPL Physics
                  combines the conceptual depth of IIT-JEE preparation with the
                  examination-oriented expertise of NEET coaching.
                </p>

                <p>
                  Our teaching approach focuses on making complex Physics
                  concepts easier to understand through detailed explanations,
                  systematic problem-solving and consistent practice.
                </p>

                <p className="border-l-4 border-gold pl-3.5 text-sm font-bold text-navy sm:text-base">
                  From Concepts to Ranks – Building Strong Foundations for
                  Success.
                </p>
              </div>
            </FlowReveal>

            <div className="mt-7">
              <IntroductionPillars />
            </div>

            <FlowReveal
              delay={0.18}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/about"
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0D3270]"
              >
                <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Know More About Us</span>
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
            </FlowReveal>
          </div>

          {/* Right 5 Columns: Gentle Scroll Parallax + Lazy-Loaded Modes Panel */}
          <ParallaxColumn offset={16} className="min-w-0 lg:col-span-5">
            <IntroductionModesPanel />
          </ParallaxColumn>
        </div>
      </Container>
    </section>
  );
}
