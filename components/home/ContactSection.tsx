import { Container } from "@/components/ui/Container";
import { CONTACT_JSON_LD } from "./contact/contact-data";
import { ContactAgendaColumn } from "./contact/ContactAgendaColumn";
import { ContactAmbientLights } from "./contact/ContactAmbientLights";
import { ContactEnquiryForm } from "./contact/ContactEnquiryForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip border-t border-gold/30 py-16 sm:py-22 lg:py-26"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_JSON_LD) }}
      />

      <ContactAmbientLights />

      <Container className="relative z-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <ContactAgendaColumn />
          <ContactEnquiryForm />
        </div>
      </Container>
    </section>
  );
}
