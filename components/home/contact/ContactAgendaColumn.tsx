import Link from "next/link";
import { ArrowUpRight, MapPin, PhoneCall, Sparkles } from "lucide-react";
import { CONTACT_INFO } from "@/config/site";
import { AGENDA_POINTS } from "./contact-data";

const FACULTY_DESK_DISPLAY_PHONE = "+91 99123 78646";
const FACULTY_DESK_TEL_HREF = "tel:+919912378646";

export function ContactAgendaColumn() {
  const rawPhone = CONTACT_INFO.phone?.trim() ?? "";
  const normalizedPhone = rawPhone.replace(/[^\d+]/g, "");
  const phoneHref = normalizedPhone
    ? `tel:${normalizedPhone.startsWith("+") ? normalizedPhone : `+91${normalizedPhone}`}`
    : FACULTY_DESK_TEL_HREF;

  return (
    <div className="flex flex-col justify-between lg:col-span-5">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-white px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-black">
          <Sparkles className="h-3.5 w-3.5 text-[#8A5E00]" aria-hidden="true" />
          Admissions &amp; Academic Enquiry
        </span>

        <h2
          id="contact-heading"
          className="mt-4 text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-[38px] lg:leading-[1.15]"
        >
          Begin Your
          <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent ml-1 mr-1">
            Physics Mastery
          </span>
          Journey Today.
        </h2>

        <p className="mt-3 text-sm font-medium leading-relaxed text-black/85 sm:text-base">
          Connect with PPL Physics for personalized academic guidance backed by
          20+ years of NEET &amp; JEE coaching experience across AP, Karnataka,
          and Tamil Nadu.
        </p>

        <ul className="mt-6 space-y-4 border-l-2 border-gold/65 pl-4 sm:pl-5">
          {AGENDA_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="relative">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gold/60 bg-[#FFF9EB] text-navy">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-black sm:text-[15px]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium leading-relaxed text-black/80 sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Integrated Action Strip */}
      <div className="mt-7 border-t border-black/10 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-black/80">
          <span>Mon – Sat · 9:00 AM to 8:00 PM IST</span>
          <span className="inline-flex items-center gap-1 text-[#8A5E00]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            AP · KA · TN · Online
          </span>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-3">
          <a
            href={phoneHref}
            aria-label={`Call Faculty Desk at ${rawPhone || FACULTY_DESK_DISPLAY_PHONE}`}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-xs font-extrabold text-white transition-colors duration-150 hover:bg-[#0D3270] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-sm"
          >
            <PhoneCall className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Call Faculty Desk</span>
          </a>

          <Link
            href="/courses"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-gold/75 bg-white px-4 py-2.5 text-xs font-extrabold text-black transition-colors duration-150 hover:bg-[#FFF9EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:flex-initial sm:text-sm"
          >
            <span>Explore Courses</span>
            <ArrowUpRight className="h-4 w-4 text-navy" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
