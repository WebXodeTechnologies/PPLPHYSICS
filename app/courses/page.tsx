import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { JsonLd } from "@/components/common/JsonLd";
import { buildServicesJsonLd } from "@/components/services/services-data";
import { ServicesHeroAndCategories } from "@/components/services/ServicesHeroAndCategories";
import { ProgramsAndMethodologySection } from "@/components/services/ProgramsAndMethodologySection";
import { ProgrammeScheduleMatrix } from "@/components/services/ProgrammeScheduleMatrix";

const COURSES_TITLE =
  "NEET & JEE Physics Courses in Namakkal — Class 11, 12 & Repeaters";
const COURSES_DESCRIPTION =
  "Specialised NEET, JEE Main, and JEE Advanced Physics coaching programs in Namakkal for Class 11, Class 12, and repeater students, with a structured 7-step methodology.";

export const metadata: Metadata = {
  title: COURSES_TITLE,
  description: COURSES_DESCRIPTION,
  alternates: {
    canonical: "/courses",
  },
  openGraph: {
    title: `${COURSES_TITLE} | ${SITE_CONFIG.name}`,
    description: COURSES_DESCRIPTION,
    url: `${SITE_CONFIG.url}/courses`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NEET & JEE Physics Courses in Namakkal — PPL Physics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COURSES_TITLE} | ${SITE_CONFIG.name}`,
    description: COURSES_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function CoursesPage() {
  return (
    <div className="bg-white text-navy">
      <JsonLd data={buildServicesJsonLd(SITE_CONFIG.url)} />
      <ServicesHeroAndCategories />
      <ProgrammeScheduleMatrix />
      <ProgramsAndMethodologySection />
    </div>
  );
}
