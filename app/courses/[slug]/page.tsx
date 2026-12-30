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
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const deepDive = PROGRAM_DEEP_DIVES[slug];
  const fullTitle = `${deepDive.seoTitle} | ${SITE_CONFIG.name}`;

  return {
    title: deepDive.seoTitle,
    description: deepDive.seoDescription,
    alternates: {
      canonical: `/courses/${slug}`,
    },
    openGraph: {
      title: fullTitle,
      description: deepDive.seoDescription,
      url: `${SITE_CONFIG.url}/courses/${slug}`,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${deepDive.seoTitle} — ${SITE_CONFIG.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: deepDive.seoDescription,
      images: ["/og-image.png"],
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
    detailHref: `/courses/${program.id}`,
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
          name: "Courses",
          item: `${SITE_CONFIG.url}/courses`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: program.title,
          item: `${SITE_CONFIG.url}/courses/${slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: program.title,
      description: deepDive.seoDescription,
      url: `${SITE_CONFIG.url}/courses/${slug}`,
      provider: {
        "@type": "EducationalOrganization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      },
      audience: [
        {
          "@type": "EducationalAudience",
          educationalRole: "Class 11–12 Students",
        },
        {
          "@type": "EducationalAudience",
          educationalRole: "Class 12 Passed-Out Students",
        },
        {
          "@type": "EducationalAudience",
          educationalRole: "Repeaters",
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <ProgramDetailView program={serializableProgram} deepDive={deepDive} />
    </>
  );
}
