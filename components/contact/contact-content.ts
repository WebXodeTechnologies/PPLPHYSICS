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
  curiosityBadge: "Start Your Journey",
  headline: "From Concepts to Ranks.",
  subheadline: "Connect with Us Now!",
  description:
    "Explore structured Physics coaching for NEET, JEE Main, and JEE Advanced designed for clarity, speed, and exam confidence.",
  closingLine: "One conversation can put your preparation on the right track.",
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
    label: "Support & Timings",
    value: "Flexible Batch Hours",
    note: "Contact us for NEET & JEE schedules",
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
