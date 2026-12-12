import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import { TypewriterPhrase } from "./TypewriterPhrase";
import { HeroBackgroundVideo } from "./HeroBackgroundVideo";

const HeroPosterCarousel = dynamic(
  () =>
    import("./HeroPosterCarousel").then((mod) => ({
      default: mod.HeroPosterCarousel,
    })),
  {
    loading: () => (
      <div aria-hidden="true" className="min-w-0 lg:col-span-5">
        <div className="mx-auto min-h-107.5 w-full max-w-md rounded-3xl border border-gold/40 bg-white/90 sm:max-w-xl md:max-w-2xl lg:max-w-none" />
      </div>
    ),
  },
);

const EXAM_TRACKS = [
  "NEET Physics",
  "JEE Main Physics",
  "JEE Advanced Physics",
] as const;

const HERO_TYPEWRITER_PHRASES = [
  "From Concepts to Ranks.",
  "Solve With Clarity.",
  "Master Every Concept.",
  "Build Rank Confidence.",
] as const;

export function HeroSection() {
  const founderCredit = `${SITE_CONFIG.founderName} (${SITE_CONFIG.founderAlias})`;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip border-b border-navy/15 bg-white py-12 sm:py-18 lg:py-24"
    >
      <HeroBackgroundVideo src="/videos/samplevideo1.mp4" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Server-Rendered Branding, Value Proposition & CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/70 bg-white/95 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-navy shadow-2xs backdrop-blur-xs sm:px-4 sm:text-xs">
              <Sparkles
                className="h-3.5 w-3.5 shrink-0 text-gold"
                aria-hidden="true"
              />
              <span className="truncate">{SITE_CONFIG.taglineUppercase}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 text-3xl font-black tracking-tight text-navy sm:text-5xl lg:text-[56px] lg:leading-[1.1]"
            >
              <span className="block">See the Physics.</span>
              <TypewriterPhrase
                phrases={HERO_TYPEWRITER_PHRASES}
                className="mt-1 block min-h-[1.15em]"
              />
            </h1>

            <div className="mt-6 max-w-2xl rounded-2xl border border-navy/12 bg-white/92 p-4 shadow-[0_12px_32px_-16px_rgba(6,30,70,0.22)] backdrop-blur-sm sm:p-5">
              <div className="border-l-4 border-gold pl-3.5 sm:pl-4">
                <p className="text-sm font-medium leading-relaxed text-navy/85 sm:text-base lg:text-[17px]">
                  Concept-focused{" "}
                  <strong className="font-bold text-navy">
                    NEET, JEE Main, and JEE Advanced
                  </strong>{" "}
                  Physics coaching led by{" "}
                  <strong className="font-bold text-navy">
                    {founderCredit}
                  </strong>{" "}
                  at{" "}
                  <strong className="font-bold text-navy">
                    {SITE_CONFIG.name}
                  </strong>{" "}
                  built on clear theory, illustrative examples, and structured
                  problem practice.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <GoldCtaButton href="/contact" className="w-full sm:w-auto">
                Start Your Enquiry
              </GoldCtaButton>

              <Link
                href="/services"
                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-navy/25 bg-white/95 px-6 py-3 text-sm font-bold text-navy shadow-2xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-navy hover:text-white sm:w-auto"
              >
                <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Explore Courses</span>
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
            </div>

            <ul
              aria-label="Supported examinations"
              className="mt-7 flex flex-wrap gap-2 sm:gap-2.5"
            >
              {EXAM_TRACKS.map((exam) => (
                <li
                  key={exam}
                  className="inline-flex items-center gap-2 rounded-xl border border-navy/15 bg-white/95 px-3 py-2 text-xs font-bold text-navy shadow-2xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold sm:px-3.5 sm:text-sm"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{exam}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT COLUMN: Lazy-Loaded 4-Slide Poster Carousel */}
          <HeroPosterCarousel />
        </div>
      </Container>
    </section>
  );
}
