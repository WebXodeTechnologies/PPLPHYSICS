import {
  ArrowDownRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  CONTACT_HERO_COPY,
  CONTACT_INFO_ITEMS,
  type ContactInfoItem,
} from "./contact-content";

function InfoIcon({ id }: { id: ContactInfoItem["id"] }) {
  switch (id) {
    case "phone":
      return <Phone className="h-5 w-5" aria-hidden="true" />;
    case "email":
      return <Mail className="h-5 w-5" aria-hidden="true" />;
    case "address":
      return <MapPin className="h-5 w-5" aria-hidden="true" />;
    case "hours":
      return <Clock className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ContactHeroSection() {
  return (
    <section
      aria-labelledby="contact-page-heading"
      className="relative overflow-x-clip  border-navy/10 bg-linear-to-b from-[#FAF7EE] via-[#FFFDF7] to-white py-12 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/80 bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#8A5E00] shadow-2xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CONTACT_HERO_COPY.curiosityBadge}</span>
              </span>

              <h1
                id="contact-page-heading"
                className="mt-4 text-3xl font-black tracking-tight text-navy sm:text-5xl lg:leading-[1.12]"
              >
                {CONTACT_HERO_COPY.headline}{" "}
                <span className="block bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
                  {CONTACT_HERO_COPY.subheadline}
                </span>
              </h1>

              <p className="mt-4 text-sm font-medium leading-relaxed text-navy/85 sm:text-base lg:text-lg">
                {CONTACT_HERO_COPY.description}
              </p>

              <p className="mt-2.5 text-sm font-bold text-navy sm:text-base">
                {CONTACT_HERO_COPY.closingLine}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#send-enquiry"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-extrabold text-gold shadow-sm transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-[#0D3270]"
              >
                <span>Send an Enquiry</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact Information Cards */}
          <div className="mt-10 border-t border-navy/10 pt-8">
            <h2 className="text-lg font-black uppercase tracking-wider text-navy sm:text-xl">
              Contact Information
            </h2>

            <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CONTACT_INFO_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-navy/15 bg-white p-5 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-25 bg-linear-to-r from-navy via-gold to-[#8A5E00] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/60 bg-[#FFF9EB] text-navy transition-colors duration-200 group-hover:bg-navy group-hover:text-gold">
                      <InfoIcon id={item.id} />
                    </div>

                    <dt className="mt-4 text-xs font-extrabold uppercase tracking-wider text-[#8A5E00]">
                      {item.label}
                    </dt>

                    <dd className="mt-1 wrap-break-word text-sm font-extrabold text-navy sm:text-base">
                      {item.id === "address" ? (
                        <address className="not-italic">{item.value}</address>
                      ) : item.href ? (
                        <a
                          href={item.href}
                          className="underline-offset-4 hover:text-[#8A5E00] hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>

                  <p className="mt-3 border-t border-navy/10 pt-2.5 text-xs font-medium text-navy/75">
                    {item.note}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
