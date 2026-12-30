import Link from "next/link";
import { FileText } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Terms of Service",
  description:
    "Terms of service, classroom conduct, study material usage, and general guidelines for PPL Physics.",
  path: "/terms-of-service",
});

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: "By using this website or enrolling in any coaching program offered by PPL Physics, you agree to these Terms of Service.",
  },
  {
    title: "2. Educational Services & Results Disclaimer",
    body: "PPL Physics provides concept-focused Physics coaching for NEET, JEE Main, and JEE Advanced aspirants. Exam outcomes depend on individual effort, attendance, consistent practice, and exam-day conditions; PPL Physics does not promise specific ranks, scores, or college admissions.",
  },
  {
    title: "3. Student Conduct & Classroom Safety",
    body: "Students in classroom and online batches are expected to maintain respectful, disciplined behavior toward faculty and fellow students. PPL Physics reserves the right to pause or discontinue enrollment in cases of misconduct, harassment, or repeated class disruption.",
  },
  {
    title: "4. Study Material & Intellectual Property",
    body: "All notes, derivations, practice sheets, recorded lessons, website content, and branding belong to PPL Physics / Lakshman Reddy (PPL Sir). Study material is strictly for personal, non-commercial use by enrolled students. Recording, redistributing, reselling, or uploading paid or internal materials without written permission is not allowed.",
  },
  {
    title: "5. Fees, Admissions & Batch Schedules",
    body: "Batch timings, fee structures, and refund or transfer policies are shared directly at the time of admission. PPL Physics may adjust schedules or timings when operationally necessary, with prior notice to students.",
  },
  {
    title: "6. Testimonials & Results Display",
    body: "Student photos, testimonials, or rank highlights are published on the website or official social media channels only with appropriate student or parent consent.",
  },
  {
    title: "7. Limitation of Liability",
    body: "While we aim to keep website details accurate and up to date, PPL Physics makes no warranties regarding uninterrupted site availability or completeness of general informational articles.",
  },
  {
    title: "8. Governing Law",
    body: "These terms are governed by the laws of India, and any disputes arising from the website or coaching services will fall under the jurisdiction of the courts in Namakkal, Tamil Nadu.",
  },
] as const;

export default function TermsOfServicePage() {
  return (
    <main className="bg-slate-50 pb-20 pt-12 sm:pt-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-navy/10 bg-navy p-7 text-white shadow-sm sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Guidelines &amp; Terms</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Terms of Service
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
