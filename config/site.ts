import type { ContactDetails } from "@/types";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_CONFIG = {
  name: "PPL Physics",
  legalBrandName: "PPL PHYSICS",
  tagline: "From Concepts to Ranks",
  taglineUppercase: "FROM CONCEPTS TO RANKS",
  founderName: "Lakshman Reddy",
  founderAlias: "PPL Sir",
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
  serviceRegions: ["Andhra Pradesh", "Karnataka", "Tamil Nadu"],
} as const;

export const CONTACT_INFO: ContactDetails = {
  phone: null,
  whatsapp: null,
  email: null,
  classroomAddress: null,
  workingHours: null,
  pendingLabel: "To be confirmed by PPL Physics",
};
