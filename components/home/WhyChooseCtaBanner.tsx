import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";

export function WhyChooseCtaBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-gold/45 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] p-6 text-white shadow-[0_22px_52px_-20px_rgba(6,30,70,0.55)] sm:p-8 lg:p-9">
      {/* Subtle Ambient Gold Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(217,154,24,0.22),transparent_70%)]"
      />

      <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="min-w-0 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.taglineUppercase}</span>
          </div>

          <h3 className="mt-3 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Ready to build strong Physics foundations for NEET &amp; JEE?
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-white/80 sm:text-[15px]">
            Explore our specialized coaching programs or connect with{" "}
            {SITE_CONFIG.name} to choose the right learning mode.
          </p>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <GoldCtaButton href="/contact" className="w-full sm:w-auto">
            Enquire Now
          </GoldCtaButton>

          <Button
            href="/services"
            variant="outline-light"
            size="md"
            className="min-h-11 w-full rounded-xl sm:w-auto"
          >
            <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Explore Courses</span>
            <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
