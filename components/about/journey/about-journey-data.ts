import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export interface TeachingEra {
  readonly id: string;
  readonly chapter: string;
  readonly period: string;
  readonly startYear: string;
  readonly endYear: string;
  readonly durationLabel: string;
  readonly institutionOrRegion: string;
  readonly headline: string;
  readonly summary: string;
  readonly focusAreas: readonly string[];
  readonly variant: "navy" | "ivory";
  readonly active?: boolean;
}

export interface PlatformUseCaseTile {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly sublabel: string;
  readonly icon: "neet" | "jee" | "live" | "recorded" | "offline" | "pyq";
}

export const ABOUT_PAGE_PATH = "/about";

export const ABOUT_META = {
  eyebrow: "About PPL Physics · 2007–2026 Legacy",
  headlineLead: "Building Strong Concepts.",
  headlineAccent: "Shaping Future Achievers.",
  paragraphs: [
    "PPL Physics is a specialised Physics coaching initiative dedicated to helping students excel in NEET, JEE Main and JEE Advanced.",
    "With 20 years of teaching experience across Andhra Pradesh, Karnataka and Tamil Nadu, we bring together the academic depth of IIT-JEE preparation and the examination-focused approach of NEET coaching.",
    "Our focus is to develop strong conceptual understanding, analytical thinking and problem-solving confidence through structured teaching and consistent practice.",
  ],
  journeyEyebrow: "Our Teaching Journey",
  journeyHeadline: "Two Decades of Competitive Physics Mastery",
  journeySubtext:
    "From IIT-JEE analytical rigor in AP & Karnataka to high-precision NEET Physics coaching in Tamil Nadu.",
  transitionBadge: "2019 Milestone · Bridging IIT-JEE Depth to NEET Precision",
} as const;

export const PLATFORM_USE_CASE_TILES: readonly PlatformUseCaseTile[] = [
  {
    id: "neet-track",
    value: "NEET",
    label: "Medical Physics",
    sublabel: "NCERT & Speed Mastery",
    icon: "neet",
  },
  {
    id: "jee-track",
    value: "JEE Main & Adv",
    label: "Engineering Track",
    sublabel: "Deep Analytical Rigor",
    icon: "jee",
  },
  {
    id: "online-live",
    value: "Live Classes",
    label: "Online Interactive",
    sublabel: "Real-Time Doubt Clearing",
    icon: "live",
  },
  {
    id: "recorded-courses",
    value: "Recorded Hub",
    label: "24/7 Video Access",
    sublabel: "Flexible Topic Revision",
    icon: "recorded",
  },
  {
    id: "offline-coaching",
    value: "Offline Batch",
    label: "Classroom Coaching",
    sublabel: "Direct Mentor Guidance",
    icon: "offline",
  },
  {
    id: "pyq-drills",
    value: "PYQ & Drills",
    label: "Practice Engine",
    sublabel: "Exam-Level Numericals",
    icon: "pyq",
  },
] as const;

export const TEACHING_ERAS: readonly TeachingEra[] = [
  {
    id: "narayana-iit-jee-2007-2019",
    chapter: "ERA 01",
    period: "2007–2019",
    startYear: "2007",
    endYear: "2019",
    durationLabel: "13 Years",
    institutionOrRegion: "Narayana Educational Institutions · AP & Karnataka",
    headline: "13 Years of IIT-JEE Teaching Experience",
    summary:
      "Worked across Andhra Pradesh and Karnataka, specialising in JEE Main and JEE Advanced Physics. The focus was on building strong fundamentals, analytical thinking and advanced problem-solving skills.",
    focusAreas: [
      "JEE Main & JEE Advanced",
      "Strong Fundamentals",
      "Analytical Thinking",
      "Advanced Problem-Solving",
    ],
    variant: "navy",
  },
  {
    id: "tamil-nadu-neet-2019-2026",
    chapter: "ERA 02",
    period: "2019–2026",
    startYear: "2019",
    endYear: "2026",
    durationLabel: "7 Years",
    institutionOrRegion: "Tamil Nadu · NEET Physics Specialist",
    headline: "7 Years of NEET Physics Teaching Experience",
    summary:
      "Focused on NEET Physics preparation through conceptual clarity, numerical problem-solving, examination-oriented practice and systematic revision.",
    focusAreas: [
      "NEET Physics",
      "Conceptual Clarity",
      "Numerical Problem-Solving",
      "Systematic Revision",
    ],
    variant: "ivory",
    active: true,
  },
] as const;

export const aboutMetadata: Metadata = {
  title: `About PPL Physics | 20+ Years NEET, JEE Main & JEE Advanced Coaching`,
  description:
    "Discover PPL Physics—20 years of Physics teaching excellence across Andhra Pradesh, Karnataka and Tamil Nadu, combining 13 years of IIT-JEE experience at Narayana with 7 years of dedicated NEET Physics coaching.",
  keywords: [
    "About PPL Physics",
    "NEET Physics coaching",
    "JEE Main Physics coaching",
    "JEE Advanced Physics mentor",
    "Concept-based Physics classes",
    "Physics coaching Andhra Pradesh Karnataka Tamil Nadu",
    "Online and offline Physics coaching for NEET JEE",
  ],
  alternates: {
    canonical: ABOUT_PAGE_PATH,
  },
  openGraph: {
    title: `About PPL Physics | Building Strong Concepts. Shaping Future Achievers.`,
    description:
      "20 years of NEET, JEE Main & JEE Advanced Physics coaching across Andhra Pradesh, Karnataka and Tamil Nadu—bridging IIT-JEE analytical depth with NEET exam precision.",
    url: ABOUT_PAGE_PATH,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `About PPL Physics | 20+ Years NEET & JEE Physics Coaching`,
    description:
      "13 years of IIT-JEE Physics experience in AP & Karnataka + 7 years of NEET Physics coaching in Tamil Nadu.",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
};

export function buildAboutJsonLd(siteUrl: string) {
  const normalizedUrl = siteUrl.replace(/\/$/, "");
  const pageUrl = `${normalizedUrl}${ABOUT_PAGE_PATH}`;
  const orgId = `${normalizedUrl}/#organization`;
  const founderId = `${normalizedUrl}/#founder`;
  const pageId = `${pageUrl}/#aboutpage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": founderId,
        name: "Lakshman Reddy",
        alternateName: "PPL Sir",
        jobTitle: "Founder & Physics Educator",
        image: `${normalizedUrl}/images/founder/img2.webp`,
        worksFor: { "@id": orgId },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "Narayana Educational Institutions",
        },
        award: [
          "Guided student to Tamil Nadu's first-ever 180/180 in NEET Physics (2020)",
          "Multiple 180/180 NEET Physics scores (2020–2026)",
          "Top 100 ranks in JEE Main and JEE Advanced in Andhra Pradesh and Karnataka",
        ],
        knowsAbout: [
          "NEET Physics",
          "JEE Main Physics",
          "JEE Advanced Physics",
          "Mechanics, Electrodynamics & Modern Physics",
        ],
      },
      {
        "@type": "EducationalOrganization",
        "@id": orgId,
        name: SITE_CONFIG.name,
        url: normalizedUrl,
        founder: { "@id": founderId },
        description: ABOUT_META.paragraphs[1],
        areaServed: [
          { "@type": "AdministrativeArea", name: "Andhra Pradesh" },
          { "@type": "AdministrativeArea", name: "Karnataka" },
          { "@type": "AdministrativeArea", name: "Tamil Nadu" },
        ],
        knowsAbout: [
          "NEET Physics Preparation",
          "JEE Main Physics Preparation",
          "JEE Advanced Physics Preparation",
        ],
      },
      {
        "@type": "AboutPage",
        "@id": pageId,
        url: pageUrl,
        name: aboutMetadata.title,
        description: aboutMetadata.description,
        isPartOf: { "@id": `${normalizedUrl}/#website` },
        about: { "@id": orgId },
        mainEntity: { "@id": orgId },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: normalizedUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Us",
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
