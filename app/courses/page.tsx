import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { JsonLd } from "@/components/common/JsonLd";
import { buildServicesJsonLd } from "@/components/services/services-data";
import { ServicesHeroAndCategories } from "@/components/services/ServicesHeroAndCategories";
import { ProgramsAndMethodologySection } from "@/components/services/ProgramsAndMethodologySection";
import { ProgrammeScheduleMatrix } from "@/components/services/ProgrammeScheduleMatrix";

export const metadata: Metadata = {
  title: "Physics Coaching Programs | NEET, JEE Main & JEE Advanced",
  description:
    "Specialised NEET, JEE Main, and JEE Advanced Physics coaching programs at PPL Physics for Class 11–12 students, 12 passed-out students, and repeaters.",
  alternates: {
    canonical: "/courses",
  },
  openGraph: {
    title: `Physics Coaching Programs | ${SITE_CONFIG.name}`,
    description:
      "Structured NEET, JEE Main, and JEE Advanced Physics preparation with systematic 7-step methodology for Class 11–12, 12 passed-out students, and repeaters.",
    url: `${SITE_CONFIG.url}/courses`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
  },
};

export default function CoursesPage() {
  return (
    <div className="bg-white text-navy">
      <JsonLd data={buildServicesJsonLd(SITE_CONFIG.url)} />
      <ServicesHeroAndCategories />
      {/* <ProgrammeScheduleMatrix /> */}
      {/* <ProgramsAndMethodologySection /> */}
    </div>
  );
}
