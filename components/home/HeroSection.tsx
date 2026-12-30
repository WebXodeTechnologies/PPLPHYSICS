import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import { TypewriterPhrase } from "./TypewriterPhrase";
import { HeroBackgroundVideo } from "./HeroBackgroundVideo";

const EXAM_TRACKS = ["NEET ", "JEE Main ", "JEE Advanced "] as const;

const HERO_TYPEWRITER_PHRASES = [
  "From Concepts to Ranks.",
  "Bringing Dreams to Reality.",
  "Solve With Clarity.",
  "Master Every Concept.",
  "Build Rank Confidence.",
] as const;

export function HeroSection() {
  const founderCredit = `${SITE_CONFIG.founderName} (${SITE_CONFIG.founderAlias})`;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[88svh] w-full items-center overflow-x-clip bg-navy py-20 text-white sm:py-28 lg:py-36"
    >
      {/* Full-Bleed Background Video */}
      <HeroBackgroundVideo src="/videos/samplevideo1.mp4" />

      {/* Editorial Navy Scrim for Contrast & Video Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#031026]/94 via-[#061E46]/58 to-[#031026]/90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,30,70,0.22)_0%,rgba(3,16,38,0.82)_100%)]"
      />

      {/* Centered Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          {/* Eyebrow Pill */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/65 bg-navy/40 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-sm backdrop-blur-sm sm:px-5 sm:text-sm">
            <Sparkles
              className="h-4 w-4 shrink-0 text-gold"
              aria-hidden="true"
            />
            <span className="truncate">{SITE_CONFIG.taglineUppercase}</span>
          </div>

          {/* Centered White Display Headline */}
          <h1
            id="hero-heading"
            className="mt-7 text-4xl font-black tracking-tight text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.55)] sm:mt-8 sm:text-6xl sm:leading-[1.08] lg:text-7xl lg:leading-[1.05]"
          >
            <span className="block text-white">Understand Physics.</span>
            <TypewriterPhrase
              phrases={HERO_TYPEWRITER_PHRASES}
              className="mt-2 block min-h-[1.15em] text-white"
            />
          </h1>

          {/* Glassy Value Proposition Card */}
          <div className="mt-9 w-full max-w-4xl rounded-3xl border border-white/20 bg-navy/55 px-6 py-5 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] backdrop-blur-md sm:mt-10 sm:px-10 sm:py-7">
            <p className="text-base font-medium leading-relaxed text-white sm:text-xl sm:leading-relaxed">
              Concept-focused
              <strong className="font-extrabold text-white ml-1 mr-1">
                NEET, JEE Main, and JEE Advanced
              </strong>
              Coaching led by
              <strong className="font-extrabold text-white ml-1 mr-1">
                {founderCredit}
              </strong>
              at
              <strong className="font-extrabold text-white ml-1">
                {SITE_CONFIG.name}
              </strong>
              <span className="text-white/90 ml-1">
                built on clear theory, illustrative examples, and structured
                problem practice.
              </span>
            </p>
          </div>

          {/* Centered Primary & Secondary CTAs */}
          <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:mt-11 sm:flex-row sm:gap-5">
            <GoldCtaButton
              href="/contact"
              className="min-h-13 w-full px-8 py-3.5 text-base shadow-lg sm:w-auto"
            >
              Start Your Enquiry
            </GoldCtaButton>

            <Link
              href="/courses"
              className="inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-white/50 bg-white/15 px-8 py-3.5 text-sm font-extrabold text-white shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-navy sm:w-auto sm:text-base"
            >
              <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Explore Courses</span>
              <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </Link>
          </div>

          {/* Exam Track Pills */}
          <ul
            aria-label="Supported examinations"
            className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12 cursor-pointer"
          >
            {EXAM_TRACKS.map((exam) => (
              <li
                key={exam}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-navy/65 px-4 py-2.5 text-xs font-bold text-white shadow-xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold sm:px-5 sm:text-sm"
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
      </div>
    </section>
  );
}
