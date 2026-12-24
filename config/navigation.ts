import type { NavItem } from "@/types";

export interface CourseDropdownItem {
  id: "neet-physics" | "jee-main-physics" | "jee-advanced-physics";
  label: string;
  badge: string;
  description: string;
  href: string;
}

export interface TopAnnouncementItem {
  id: string;
  tag: string;
  text: string;
  href: string;
}

export const PRIMARY_NAVIGATION: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const COURSES_DROPDOWN_ITEMS: CourseDropdownItem[] = [
  {
    id: "neet-physics",
    label: "NEET",
    badge: "Medical Entrance",
    description:
      "NCERT-aligned conceptual clarity, formula mastery, and speed-accuracy practice.",
    href: "/courses/neet-physics",
  },
  {
    id: "jee-main-physics",
    label: "JEE Main",
    badge: "Engineering Entrance",
    description:
      "Structured problem-solving across mechanics, electromagnetism, and modern physics.",
    href: "/courses/jee-main-physics",
  },
  {
    id: "jee-advanced-physics",
    label: "JEE Advanced",
    badge: "High-Rigour Track",
    description:
      "Multi-concept analytical reasoning, first-principles derivations, and rank-level drills.",
    href: "/courses/jee-advanced-physics",
  },
];

export const TOP_BAR_ANNOUNCEMENTS: TopAnnouncementItem[] = [
  {
    id: "jan-2027-batches",
    tag: "Admissions Open",
    text: "New Physics Batches Starting January 2027 — Limited Small-Group Seats",
    href: "/contact",
  },
  {
    id: "concept-mentorship",
    tag: "Direct Mentorship",
    text: "Learn First-Principles Physics Directly with Lakshman Reddy (PPL Sir)",
    href: "/about",
  },
  {
    id: "practice-system",
    tag: "Structured Prep",
    text: "Concept-to-Rank Module Sheets, Weekly Error Analysis & 1-on-1 Doubt Clinics",
    href: "/courses",
  },
  {
    id: "demo-counselling",
    tag: "2027–28 Aspirants",
    text: "Book an Academic Guidance & Physics Diagnostic Session Today",
    href: "/contact",
  },
];

export const HEADER_CTA = {
  label: "Get Started",
  href: "/contact",
} as const;
