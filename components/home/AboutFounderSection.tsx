import dynamic from "next/dynamic";
import { CheckCircle2, Quote } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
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

const FOUNDER_METRICS = [
  { value: "13+ Yrs", label: "JEE Main & Adv" },
  { value: "7+ Yrs", label: "NEET Mentorship" },
  { value: "180/180", label: "Top NEET Scores" },
] as const;

const FOUNDER_HIGHLIGHTS = [
  "13 years of JEE Main & JEE Advanced coaching at Narayana Educational Institutions across Andhra Pradesh and Karnataka.",
  "7 years of dedicated NEET mentorship in Tamil Nadu, guiding multiple students to 180/180 perfect scores.",
  "Unites IIT-JEE analytical depth with NEET exam accuracy, structured problem sets, and disciplined revision.",
] as const;

export function AboutFounderSection() {
  const founderDisplay = `${SITE_CONFIG.founderName} (${SITE_CONFIG.founderAlias})`;

  return (
    <section
      id="about-ppl-physics"
      aria-labelledby="about-founder-heading"
      className="relative overflow-x-clip border-b border-navy/10 bg-linear-to-b from-white via-[#FCFBF7] to-white py-16 sm:py-22 lg:py-28"
    >
      {/* Subtle Ambient Gold & Navy Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(217,154,24,0.14),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(6,30,70,0.08),transparent_70%)]"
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
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-[#FFF9EB] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy shadow-2xs">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-gold"
                  aria-hidden="true"
                />
                About {SITE_CONFIG.name} &amp; Founder
              </span>

              <h2
                id="about-founder-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.14]"
              >
                Welcome to {SITE_CONFIG.name}.{" "}
                <span className="mt-1 block bg-linear-to-r from-navy via-[#123D88] to-[#9A6B00] bg-clip-text text-transparent">
                  Guided by {founderDisplay}.
                </span>
              </h2>

              <p className="mt-4 text-sm font-medium leading-relaxed text-navy/85 sm:text-base lg:text-[17px]">
                <strong className="font-bold text-navy">
                  {SITE_CONFIG.name}
                </strong>{" "}
                is a specialized Physics learning platform built to help
                students master{" "}
                <strong className="font-bold text-navy">
                  NEET, JEE Main and JEE Advanced
                </strong>
                . Founded by{" "}
                <strong className="font-bold text-navy">
                  {SITE_CONFIG.founderName}
                </strong>
                , it pairs the conceptual depth of IIT-JEE preparation with the
                exam precision of NEET coaching.
              </p>

              {/* Compact Credential Strip */}
              <dl className="mt-5 grid grid-cols-3 gap-3">
                {FOUNDER_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-navy/10 bg-white px-3.5 py-3 shadow-2xs"
                  >
                    <dt className="text-[11px] font-semibold text-navy/70">
                      {metric.label}
                    </dt>
                    <dd className="mt-0.5 text-lg font-black tracking-tight text-navy sm:text-xl">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Founder Teaching Philosophy Quote Card */}
              <blockquote className="mt-5 rounded-2xl border border-gold/45 border-l-4 border-l-gold bg-linear-to-r from-[#FFFDF7] to-[#FFF8E7] p-4 shadow-2xs sm:p-5">
                <div className="flex items-start gap-3">
                  <Quote
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6B00]"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold italic leading-relaxed text-navy/90 sm:text-sm">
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
                    className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-navy/85 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B00]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Uniform CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <GoldCtaButton href="/contact">Enquire Now</GoldCtaButton>
                <GoldCtaButton href="/about" variant="outline">
                  Know More
                </GoldCtaButton>
              </div>
            </FlowReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
