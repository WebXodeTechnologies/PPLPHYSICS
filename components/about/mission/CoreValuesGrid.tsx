import {
  Award,
  CalendarCheck,
  GraduationCap,
  Lightbulb,
  TrendingUp,
  Trophy,
} from "lucide-react";
import {
  CORE_VALUES,
  MISSION_VISION_CONTENT,
  type CoreValueItem,
} from "./about-mission-data";

function ValueIcon({ kind }: { kind: CoreValueItem["icon"] }) {
  const iconClass = "h-5 w-5 text-navy";
  switch (kind) {
    case "clarity":
      return <Lightbulb className={iconClass} aria-hidden="true" />;
    case "excellence":
      return <Award className={iconClass} aria-hidden="true" />;
    case "discipline":
      return <CalendarCheck className={iconClass} aria-hidden="true" />;
    case "progress":
      return <TrendingUp className={iconClass} aria-hidden="true" />;
    case "teaching":
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case "results":
      return <Trophy className={iconClass} aria-hidden="true" />;
  }
}

export function CoreValuesGrid() {
  const { coreValuesHeader } = MISSION_VISION_CONTENT;

  return (
    <div className="mt-12 sm:mt-14">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full border border-gold/65 bg-[#FFF9EB] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy">
          {coreValuesHeader.badge}
        </span>
        <h3
          id="core-values-heading"
          className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
        >
          {coreValuesHeader.title}
        </h3>
        <p className="mt-2 text-sm font-medium leading-relaxed text-navy/80 sm:text-[15px]">
          {coreValuesHeader.subtext}
        </p>
      </div>

      <ol
        aria-labelledby="core-values-heading"
        className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
      >
        {CORE_VALUES.map((item) => (
          <li key={item.id} className="flex min-w-0">
            <article className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-navy/12 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/80 hover:shadow-[0_14px_32px_-16px_rgba(6,30,70,0.2)] sm:p-5.5">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-navy via-gold to-navy transition-transform duration-300 group-hover:scale-x-100"
              />

              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/55 bg-[#FFF9EB] transition-transform duration-200 group-hover:scale-105">
                  <ValueIcon kind={item.icon} />
                </span>

                <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-navy px-2.5 text-xs font-extrabold tracking-wider text-white transition-colors duration-200 group-hover:bg-gold group-hover:text-navy">
                  {item.step}
                </span>
              </div>

              <div className="mt-4">
                <h4 className="text-base font-extrabold tracking-tight text-navy sm:text-[17px]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs font-medium leading-relaxed text-navy/80 sm:text-sm">
                  {item.subtitle}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
