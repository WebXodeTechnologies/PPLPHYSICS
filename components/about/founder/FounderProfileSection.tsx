import Image from "next/image";
import {
  Award,
  GraduationCap,
  MapPin,
  MonitorPlay,
  UserCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import {
  FOUNDER_PROFILE_DATA,
  type FounderExperienceTrack,
} from "./about-founder-data";

function ExperienceCard({ track }: { track: FounderExperienceTrack }) {
  const isNavy = track.variant === "navy";
  const Icon = isNavy ? Award : GraduationCap;

  return (
    <article
      className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-colors duration-150 sm:p-6 ${
        isNavy
          ? "border-gold/70 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] text-white"
          : "border-navy/15 bg-white text-navy hover:border-gold/80"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-black tracking-wide ${
              isNavy
                ? "bg-gold text-navy"
                : "border border-gold/70 bg-[#FFF9EB] text-navy"
            }`}
          >
            {track.duration} · {track.period}
          </span>

          <span
            className={`inline-flex items-center gap-1 text-[11px] font-extrabold ${
              isNavy ? "text-gold" : "text-[#8A5E00]"
            }`}
          >
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{track.region}</span>
          </span>
        </div>

        <div className="mt-4 flex items-start gap-3">
          <span
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
              isNavy
                ? "border-gold/50 bg-white/10 text-gold"
                : "border-gold/60 bg-[#FFFDF7] text-navy"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>

          <h4
            className={`text-base font-extrabold leading-snug tracking-tight sm:text-lg ${
              isNavy ? "text-white" : "text-navy"
            }`}
          >
            {track.title}
          </h4>
        </div>

        <p
          className={`mt-2.5 text-xs font-medium leading-relaxed sm:text-sm ${
            isNavy ? "text-white/90" : "text-navy/85"
          }`}
        >
          {track.description}
        </p>
      </div>

      <ul
        aria-label={`${track.title} focus areas`}
        className="mt-4 flex flex-wrap gap-1.5 border-t border-current/12 pt-3.5"
      >
        {track.tags.map((tag) => (
          <li
            key={tag}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              isNavy
                ? "bg-white/12 text-white"
                : "border border-navy/12 bg-[#FAF7EE] text-navy"
            }`}
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function FounderProfileSection() {
  const {
    image,
    eyebrow,
    sectionBadge,
    name,
    alias,
    role,
    tagline,
    bioParagraphs,
    quickStats,
    experienceHeading,
    experienceTracks,
    digitalPedagogy,
  } = FOUNDER_PROFILE_DATA;

  return (
    <section
      id="meet-the-founder"
      aria-labelledby="founder-profile-heading"
      className="relative overflow-x-clip border-t border-navy/10 bg-linear-to-b from-[#FAF7EE] via-[#FFFDF7] to-white py-14 sm:py-18 lg:py-22"
    >
      {/* Subtle Light Paper Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.04] bg-size-[28px_28px]"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-6xl">
          {/* Top Section Bar */}
          <div className="mb-8 flex flex-col gap-3 border-b border-navy/12 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/75 bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-navy">
              <UserCheck
                className="h-3.5 w-3.5 text-[#8A5E00]"
                aria-hidden="true"
              />
              <span>{sectionBadge}</span>
            </div>

            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#8A5E00]">
              {eyebrow}
            </p>
          </div>

          {/* Upper Row: Portrait & Bio + Digital Pedagogy */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* LEFT COLUMN: Compact Portrait Card + Aligned Stats */}
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
              <CornerAccentFrame active tone="dual" className="w-full">
                <figure className="m-0 overflow-hidden rounded-3xl border border-navy/15 bg-white p-3 sm:p-3.5">
                  <div className="relative aspect-[4/4.2] max-h-107.5 w-full overflow-hidden rounded-2xl bg-navy">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      decoding="async"
                      loading="eager"
                      sizes="(max-width: 1024px) 92vw, 420px"
                      className="h-full w-full object-cover object-top"
                    />

                    <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#061E46] via-[#061E46]/90 to-transparent px-5 pt-12 pb-4 text-white">
                      <span className="inline-block rounded-full bg-gold px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-navy">
                        20+ Years Experience
                      </span>
                      <p className="mt-1.5 text-xl font-black tracking-tight text-white sm:text-2xl">
                        {name}{" "}
                        <span className="text-base font-bold text-gold">
                          ({alias})
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-white/90 sm:text-sm">
                        {role}
                      </p>
                    </figcaption>
                  </div>
                </figure>
              </CornerAccentFrame>

              {/* 3 Quick Credential Tiles */}
              <ul
                aria-label="Founder career summary"
                className="grid grid-cols-3 gap-3"
              >
                {quickStats.map((stat) => (
                  <li
                    key={stat.label}
                    className="rounded-2xl border border-navy/15 bg-white px-3 py-3 text-center transition-colors duration-150 hover:border-gold/80"
                  >
                    <p className="text-base font-black tracking-tight text-navy sm:text-lg">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-bold text-[#8A5E00]">
                      {stat.label}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Compact Regional Reach Note */}
              <div className="rounded-2xl border border-navy/12 bg-white px-4 py-3.5 text-xs font-medium leading-relaxed text-navy/80">
                <span className="font-extrabold text-navy">
                  Regional Teaching Reach:{" "}
                </span>
                Andhra Pradesh, Karnataka &amp; Tamil Nadu — bridging IIT-JEE
                analytical depth with NEET Physics precision.
              </div>
            </div>

            {/* RIGHT COLUMN: Biography & Digital Pedagogy */}
            <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
              <div>
                <h2
                  id="founder-profile-heading"
                  className="text-3xl font-black tracking-tight text-navy sm:text-4xl lg:text-[38px] lg:leading-[1.15]"
                >
                  <span>{name} – </span>
                  <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
                    {role}
                  </span>
                </h2>

                <p className="mt-2 text-base font-extrabold text-[#8A5E00] sm:text-lg">
                  {tagline}
                </p>
              </div>

              <div className="space-y-3.5 rounded-2xl border border-navy/15 bg-white p-5 sm:p-6">
                {bioParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm font-medium leading-relaxed text-navy/85 sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Experience Beyond the Classroom */}
              <div className="rounded-2xl border border-gold/70 bg-linear-to-r from-[#FFFDF7] via-[#FFF9EB] to-white p-5 sm:p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                      <MonitorPlay className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#8A5E00]">
                        {digitalPedagogy.badge}
                      </p>
                      <p className="mt-1 text-xs font-medium leading-relaxed text-navy/85 sm:text-sm">
                        {digitalPedagogy.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-4 border-t border-gold/35 pt-3 md:flex-col md:items-end md:justify-center md:border-t-0 md:border-l md:pt-0 md:pl-5">
                    <div className="md:text-right">
                      <p className="text-lg font-black leading-none text-navy">
                        {digitalPedagogy.selectionStat}
                      </p>
                      <p className="mt-1 text-[11px] font-bold text-[#8A5E00]">
                        {digitalPedagogy.selectionLabel}
                      </p>
                    </div>
                    <div className="md:text-right">
                      <p className="text-lg font-black leading-none text-navy">
                        {digitalPedagogy.lectureStat}
                      </p>
                      <p className="mt-1 text-[11px] font-bold text-[#8A5E00]">
                        {digitalPedagogy.lectureLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lower Full-Width Block: Dedicated Professional Experience Grid */}
          <div className="mt-10 border-t border-navy/12 pt-8">
            <h3
              id="founder-experience-heading"
              className="text-xs font-extrabold uppercase tracking-[0.16em] text-navy/80"
            >
              {experienceHeading}
            </h3>
            <ul
              aria-labelledby="founder-experience-heading"
              className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              {experienceTracks.map((track) => (
                <li key={track.id} className="flex min-w-0">
                  <ExperienceCard track={track} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
