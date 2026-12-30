import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CONTACT_INFO, SITE_CONFIG } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How PPL Physics collects, uses, and protects student and parent enquiry information.",
  path: "/privacy-policy",
});

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you submit an enquiry, call, WhatsApp message, or admission request, we may collect basic details such as the student or parent name, phone number, email address, current class, and target exam (NEET, JEE Main, or JEE Advanced). We also use standard website analytics (Google Analytics / Google Tag Manager) to understand site traffic and improve user experience.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your details solely to respond to course enquiries, schedule guidance calls, share batch updates, and improve our website. We do not sell, rent, or trade student or parent contact information to third parties.",
  },
  {
    title: "3. Enquiries & Communications",
    body: "Messages submitted through our website contact form are sent securely to our official admissions desk. By submitting your phone number or email, you agree that PPL Physics may contact you regarding your enquiry.",
  },
  {
    title: "4. Third-Party Links & Social Platforms",
    body: "Our website links to external platforms such as YouTube, Instagram, and WhatsApp. These platforms follow their own privacy policies, and PPL Physics is not responsible for their data practices.",
  },
  {
    title: "5. Student Privacy & Parental Consent",
    body: "Because many NEET and JEE aspirants are under 18, we encourage parents or legal guardians to be involved when submitting personal details or enrolling in classes. If a parent or guardian believes a child's details were submitted without consent, they may contact us for prompt removal.",
  },
  {
    title: "6. Data Security & Retention",
    body: "We take reasonable technical and administrative steps to protect submitted details and retain them only as long as needed to respond to enquiries, manage admissions, or meet applicable requirements.",
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-slate-50 pb-20 pt-12 sm:pt-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-navy/10 bg-navy p-7 text-white shadow-sm sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Privacy &amp; Safety</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-white/75">
              Effective Date: December 2026 &bull; {SITE_CONFIG.name}
            </p>
          </div>

          <div className="mt-8 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            {SECTIONS.map((section) => (
              <section key={section.title} className="space-y-2">
                <h2 className="text-lg font-bold text-navy">{section.title}</h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  {section.body}
                </p>
              </section>
            ))}

            <section className="space-y-3 rounded-2xl border border-gold/30 bg-amber-50/50 p-5">
              <h2 className="text-base font-bold text-navy">
                7. Contact for Privacy Requests
              </h2>
              <p className="text-sm text-slate-600">
                To update or request deletion of your contact information, reach
                out to the {SITE_CONFIG.name} admissions desk:
              </p>
              <div className="space-y-2 text-sm text-slate-700">
                {CONTACT_INFO.email && (
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-navy" aria-hidden="true" />
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-medium text-navy hover:underline"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </p>
                )}
                {CONTACT_INFO.phone && (
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-navy" aria-hidden="true" />
                    <a
                      href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-navy hover:underline"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </p>
                )}
                {CONTACT_INFO.classroomAddress && (
                  <p className="flex items-start gap-2">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                      aria-hidden="true"
                    />
                    <span>{CONTACT_INFO.classroomAddress}</span>
                  </p>
                )}
              </div>
            </section>

            <div className="pt-2 text-sm">
              <Link
                href="/"
                className="font-semibold text-navy underline-offset-4 hover:underline"
              >
                &larr; Back to Home
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
