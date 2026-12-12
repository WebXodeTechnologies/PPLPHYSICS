import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, BookOpen, CheckCircle2, Quote } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { FlowReveal } from "@/components/motion/ScrollMotion";

const AboutFounderVisual = dynamic(
  () =>
    import("./AboutFounderVisual").then((mod) => ({
      default: mod.AboutFounderVisual,
    })),
  {
    loading: () => (
      <div
        aria-hidden="true"
        className="mx-auto aspect-4/5 w-full max-w-md rounded-3xl border border-navy/12 bg-[#F4F7FC] lg:max-w-none"
      />
    ),
  },
);

const FOUNDER_HIGHLIGHTS = [
  "13 years of JEE Main & JEE Advanced Physics coaching at Narayana Educational Institutions across Andhra Pradesh and Karnataka.",
  "7 years of dedicated NEET Physics mentorship in Tamil Nadu, guiding multiple students to 180/180 perfect scores.",
  "Unites IIT-JEE analytical depth with NEET exam accuracy, structured problem sets, and disciplined revision.",
] as const;

export function AboutFounderSection() {
  const founderDisplay = `${SITE_CONFIG.founderName} (${SITE_CONFIG.founderAlias})`;

  return (
    <section
      id="about-ppl-physics"
      aria-labelledby="about-founder-heading"
      className="relative overflow-x-clip border-b border-navy/12 bg-white py-16 sm:py-22 lg:py-28"
    >
      {/* Subtle Ambient Gold & Navy Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(217,154,24,0.12),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(6,30,70,0.06),transparent_70%)]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 5 Columns: Studio Portrait & Floating Credentials */}
          <div className="min-w-0 lg:col-span-5">
            <AboutFounderVisual />
          </div>

          {/* Right 7 Columns: About PPL Physics & Founder Story */}
          <div className="min-w-0 lg:col-span-7">
            <FlowReveal>
              <span className="inline-block rounded-full border border-gold/65 bg-[#FFF9EB] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-black shadow-2xs">
                About {SITE_CONFIG.name} &amp; Founder
              </span>

              <h2
                id="about-founder-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-[42px] lg:leading-[1.14]"
              >
                Welcome to {SITE_CONFIG.name}.{" "}
                <span className="block bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
                  Guided by {founderDisplay}.
                </span>
              </h2>

              <p className="mt-4 text-sm font-medium leading-relaxed text-black sm:text-base lg:text-[17px]">
                <strong>{SITE_CONFIG.name}</strong> is a specialized Physics
                learning platform built to help students master{" "}
                <strong>NEET, JEE Main and JEE Advanced</strong>. Founded by{" "}
                <strong>{SITE_CONFIG.founderName}</strong>, it pairs the
                conceptual depth of IIT-JEE preparation with the exam precision
                of NEET coaching.
              </p>

              {/* Founder Teaching Philosophy Quote Card */}
              <blockquote className="mt-5 rounded-2xl border border-gold/50 bg-linear-to-r from-[#FFFDF7] to-[#FFF8E7] p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <Quote
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold italic leading-relaxed text-black sm:text-sm">
                    &ldquo;Physics becomes simple when concepts are understood
                    correctly. My goal is not just to show how to solve a
                    problem, but to help students see why and how the physics
                    works.&rdquo;
                  </p>
                </div>
              </blockquote>

              {/* Concise Founder Journey Points */}
              <ul
                aria-label="Founder teaching background"
                className="mt-6 space-y-3"
              >
                {FOUNDER_HIGHLIGHTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-black sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-12px_rgba(6,30,70,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0D3270]"
                >
                  <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Know More</span>
                  <ArrowRight
                    className="h-4 w-4 text-gold"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-black/25 bg-white px-5 py-3 text-sm font-bold text-black transition-colors hover:border-gold hover:text-gold"
                >
                  <span>Enquire Now</span>
                </Link>
              </div>
            </FlowReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
