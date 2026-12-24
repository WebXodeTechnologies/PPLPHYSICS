import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";
import { JsonLd } from "@/components/common/JsonLd";
import { COACHING_PROGRAMS } from "@/components/services/services-data";
import {
  PROGRAM_DEEP_DIVES,
  isValidProgramSlug,
} from "@/components/services/program-detail-data";
import { ProgramDetailView } from "@/components/services/ProgramDetailView";

interface ProgramPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COACHING_PROGRAMS.map((program) => ({
    slug: program.id,
  }));
}

export async function generateMetadata({
  params,
}: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!isValidProgramSlug(slug)) {
    return {
      title: "Program Not Found",
    };
  }

  const deepDive = PROGRAM_DEEP_DIVES[slug];

  return {
    title: deepDive.seoTitle,
    description: deepDive.seoDescription,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: `${deepDive.seoTitle} | ${SITE_CONFIG.name}`,
      description: deepDive.seoDescription,
      url: `${SITE_CONFIG.url}/services/${slug}`,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website",
    },
  };
}

export default async function ProgramDetailPage({ params }: ProgramPageProps) {
  const { slug } = await params;

  if (!isValidProgramSlug(slug)) {
    notFound();
  }

  const program = COACHING_PROGRAMS.find((item) => item.id === slug);
  const deepDive = PROGRAM_DEEP_DIVES[slug];

  if (!program || !deepDive) {
    notFound();
  }

  const serializableProgram = {
    id: program.id,
    number: program.number,
    badge: program.badge,
    examTag: program.examTag,
    title: program.title,
    headline: program.headline,
    description: program.description,
    variant: program.variant,
    examSnapshot: program.examSnapshot,
    pillars: program.pillars,
    questionFormats: program.questionFormats,
    stagePlans: program.stagePlans,
    detailHref: program.detailHref,
    ctaLabel: program.ctaLabel,
    ctaHref: program.ctaHref,
  };

  const structuredData = [
    {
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
          name: "Services",
          item: `${SITE_CONFIG.url}/services`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: program.title,
          item: `${SITE_CONFIG.url}/services/${slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: program.title,
      description: deepDive.seoDescription,
      url: `${SITE_CONFIG.url}/services/${slug}`,
      provider: {
        "@type": "EducationalOrganization",
        name: "PPL Physics",
        url: SITE_CONFIG.url,
      },
      audience: {
        "@type": "EducationalAudience",
        educationalRole:
          "Class 11–12 Students, Class 12 Passed-Out Students, and Repeaters",
      },
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <ProgramDetailView program={serializableProgram} deepDive={deepDive} />
    </>
  );
}
