export type InterestedCourse = "NEET" | "JEE Main" | "JEE Advanced";
export type LearningMode = "Online" | "Offline";

export interface ContactInfoItem {
  readonly id: "phone" | "email" | "address" | "hours";
  readonly label: string;
  readonly value: string;
  readonly note: string;
  readonly href?: string;
}

export const CONTACT_HERO_COPY = {
  curiosityBadge: "Just a Curiosity",
  headline: "Are You Ready to Crack Your Career?",
  subheadline: "Why Wait? Connect with Us Now.",
  description:
    "Looking for expert Physics coaching for NEET, JEE Main, or JEE Advanced? Connect with PPL Physics to explore our courses, first-principles teaching methods, and online or offline learning options.",
  closingLine:
    "We're here to help you choose the right learning program for your academic goals.",
} as const;

export const CONTACT_INFO_ITEMS: readonly ContactInfoItem[] = [
  {
    id: "phone",
    label: "Phone / WhatsApp",
    value: "+91 99123 78646",
    note: "Direct calls & instant WhatsApp guidance",
    href: "tel:+919912378646",
  },
  {
    id: "email",
    label: "Email",
    value: "pplphysics@gmail.com",
    note: "Admissions & academic queries",
    href: "mailto:pplphysics@gmail.com",
  },
  {
    id: "address",
    label: "Classroom Address",
    value: "Nallipalayam, Namakkal – 637003",
    note: "Offline classroom & counselling centre",
  },
  {
    id: "hours",
    label: "Working Hours",
    value: "Mon – Sat · 9:00 AM – 8:00 PM",
    note: "Student & parent support desk",
  },
] as const;

export const INTERESTED_COURSES: readonly InterestedCourse[] = [
  "NEET",
  "JEE Main",
  "JEE Advanced",
] as const;

export const LEARNING_MODES: readonly LearningMode[] = [
  "Online",
  "Offline",
] as const;
