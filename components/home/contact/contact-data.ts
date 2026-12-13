import {
  CalendarCheck2,
  Compass,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

export interface ContactFormState {
  fullName: string;
  phone: string;
  targetExam: string;
  learningMode: string;
  message: string;
}

export interface AgendaItem {
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

export const INITIAL_FORM_STATE: ContactFormState = {
  fullName: "",
  phone: "",
  targetExam: "NEET Physics",
  learningMode: "Online Live Teaching",
  message: "",
};

export const EXAM_OPTIONS = [
  "NEET Physics",
  "JEE Main Physics",
  "JEE Advanced Physics",
  "Class 11 / 12 Foundation",
] as const;

export const MODE_OPTIONS = [
  "Online Live Teaching",
  "Online Recorded Video Courses",
  "Offline Classroom Coaching",
] as const;

export const AGENDA_POINTS: readonly AgendaItem[] = [
  {
    title: "1-on-1 Batch & Track Guidance",
    description:
      "Clear recommendations on NEET, JEE Main, or JEE Advanced batches suited to your class and exam timeline.",
    icon: Compass,
  },
  {
    title: "Concept-First Study Roadmap",
    description:
      "See how our 7-step methodology builds fundamentals, formula derivation, and numerical accuracy.",
    icon: GraduationCap,
  },
  {
    title: "Flexible Online & Classroom Options",
    description:
      "Compare live interactive schedules, self-paced recorded courses, and offline classroom coaching.",
    icon: CalendarCheck2,
  },
] as const;

export const CONTACT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "PPL Physics",
  description:
    "Specialized NEET, JEE Main, and JEE Advanced Physics coaching across Andhra Pradesh, Karnataka, and Tamil Nadu with online live, recorded, and offline classroom programs.",
  areaServed: ["Andhra Pradesh", "Karnataka", "Tamil Nadu", "India"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "admissions and academic counselling",
    availableLanguage: ["English", "Telugu", "Kannada", "Tamil"],
  },
};
