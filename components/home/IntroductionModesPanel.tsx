import Link from "next/link";
import { ArrowUpRight, Laptop, MapPin, PlayCircle, School } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface ModeItem {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
  readonly href: string;
  readonly icon: "live" | "recorded" | "classroom";
}

const COACHING_MODES: readonly ModeItem[] = [
  {
    id: "online-live",
    title: "Online Live Teaching",
    detail:
      "Interactive online sessions, direct faculty guidance and live numerical problem-solving.",
    href: "/services#online-live-teaching",
    icon: "live",
  },
  {
    id: "online-recorded",
    title: "Online Recorded Video Courses",
    detail:
      "Structured, chapter-wise Physics video lectures to learn at your own pace.",
    href: "/services#recorded-video-courses",
    icon: "recorded",
  },
  {
    id: "offline-classroom",
    title: "Offline Classroom Coaching",
    detail:
      "Face-to-face Physics teaching and direct interaction in Nallipalayam, Namakkal.",
    href: "/services#offline-classroom",
    icon: "classroom",
  },
] as const;

function ModeIcon({ name }: { name: ModeItem["icon"] }) {
  switch (name) {
    case "live":
      return <Laptop className="h-4 w-4 text-gold" aria-hidden="true" />;
    case "recorded":
      return <PlayCircle className="h-4 w-4 text-gold" aria-hidden="true" />;
    case "classroom":
      return <School className="h-4 w-4 text-gold" aria-hidden="true" />;
  }
}

export function IntroductionModesPanel() {
  const regions = SITE_CONFIG.serviceRegions.join(" • ");

  return (
    <aside
      aria-label="PPL Physics learning modes"
      className="min-w-0 rounded-3xl border border-navy/15 bg-white p-6 shadow-[0_18px_45px_-22px_rgba(6,30,70,0.2)] sm:p-7"
    >
      <div className="border-b border-navy/10 pb-4">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold">
          Flexible Learning Options
        </p>
        <h3 className="mt-1 text-xl font-extrabold tracking-tight text-navy">
          How Students Learn With PPL Sir
        </h3>
      </div>

      <ul className="mt-5 space-y-3">
        {COACHING_MODES.map((mode) => (
          <li key={mode.id}>
            <Link
              href={mode.href}
              className="group flex cursor-pointer items-start justify-between gap-3 rounded-2xl border border-navy/10 bg-[#F9FAFC] p-4 transition-all duration-200 hover:border-gold/65 hover:bg-[#FFFDF8]"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/45 bg-white">
                  <ModeIcon name={mode.icon} />
                </span>
                <div className="min-w-0">
                  <span className="block text-sm font-extrabold text-navy transition-colors group-hover:text-navy">
                    {mode.title}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-navy/70">
                    {mode.detail}
                  </span>
                </div>
              </div>

              <ArrowUpRight
                className="mt-0.5 h-4 w-4 shrink-0 text-navy/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-gold/35 bg-[#FFF9EB] px-4 py-3 text-xs font-semibold text-navy">
        <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
        <span className="min-w-0 truncate">Serving {regions}</span>
      </div>
    </aside>
  );
}
