"use client";

import { Container } from "@/components/ui/Container";
import { WorldDotMapAnimation } from "./WorldDotMapAnimation";
import { ContactEnquiryForm } from "../home/contact/ContactEnquiryForm";

export function ContactEnquirySection() {
  return (
    <section
      id="send-enquiry"
      aria-labelledby="send-enquiry-heading"
      className="relative overflow-x-clip bg-white py-12 sm:py-16 lg:py-22"
    >
      <Container>
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
            {/* LEFT COLUMN: Animated Connecting-Dots World Map */}
            <div className="flex min-w-0 flex-col lg:col-span-5">
              <div className="h-full w-full overflow-hidden rounded-3xl border border-navy/12 bg-linear-to-b from-[#FAF7EE] via-[#FFFDF7] to-white shadow-sm">
                <WorldDotMapAnimation />
              </div>
            </div>

            {/* RIGHT COLUMN: Reusable Send Us an Enquiry Form */}
            <div className="flex min-w-0 flex-col lg:col-span-7">
              <div className="h-full w-full min-w-0">
                <ContactEnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
