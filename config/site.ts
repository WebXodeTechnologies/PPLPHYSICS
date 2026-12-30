import type { ContactDetails } from "@/types";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_CONFIG = {
  name: "PPL Physics",
  legalBrandName: "PPL PHYSICS",
  tagline: "From Concepts to Ranks",
  taglineUppercase: "FROM CONCEPTS TO RANKS",
  founderName: "PPL Sir",
  founderAlias: "Lakshman Reddy",
  developerName: "Webxode Technologies",
  url:
    rawSiteUrl && rawSiteUrl.length > 0
      ? rawSiteUrl.replace(/\/$/, "")
      : "https://pplphysics.com",
  isProductionDomainConfirmed: Boolean(rawSiteUrl && rawSiteUrl.length > 0),
  defaultDescription:
    "Explore PPL Physics for NEET and JEE Physics coaching with concept-focused teaching, online learning and classroom coaching.",
  logoPath: "/images/branding/logobg.png",
  locale: "en_IN",
  language: "en",
  serviceRegions: ["Tamilnadu"],
  socials: {
    youtube: "https://www.youtube.com/@PPLPHYSICS",
    instagram: "https://www.instagram.com/pplphysics/",
    linkedin: null as string | null,
    telegram: null as string | null,
  },
} as const;

export const CONTACT_INFO: ContactDetails = {
  phone: "+91 99123 78646",
  whatsapp: "+91 99123 78646",
  email: "pplphysics@gmail.com",
  classroomAddress: "Nallipalayam, Namakkal - 637003, Tamil Nadu",
  workingHours: null,
  pendingLabel: "To be confirmed by PPL Physics",
};
