import { Suspense } from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { JsonLd } from "@/components/common/JsonLd";
import { PracticeQuestionnaire } from "@/components/practice/PracticeQuestionnaire";

export const metadata: Metadata = {
  title: "Physics Practice Questionnaire | NEET, JEE Main & JEE Advanced",
  description:
    "Practice curated NEET, JEE Main, and JEE Advanced Physics questions with instant feedback and step-by-step first-principles explanations at PPL Physics.",
  alternates: {
    canonical: "/practice",
  },
  openGraph: {
    title: `Physics Practice Questionnaire | ${SITE_CONFIG.name}`,
    description:
      "Test your conceptual clarity and numerical accuracy across NEET, JEE Main, and JEE Advanced Physics problems.",
    url: `${SITE_CONFIG.url}/practice`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
  },
};

export default function PracticePage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Practice",
        item: `${SITE_CONFIG.url}/practice`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <Suspense
        fallback={
          <div className="min-h-[60vh] bg-[#FAF7EE] px-6 py-20 text-center text-sm font-bold text-navy">
            Loading Physics Practice Questionnaire...
          </div>
        }
      >
        <PracticeQuestionnaire />
      </Suspense>
    </>
  );
}
