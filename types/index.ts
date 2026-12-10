export type CourseSlug =
  | "neet-physics"
  | "jee-main-physics"
  | "jee-advanced-physics";

export type LearningModeId =
  | "online-live"
  | "recorded-courses"
  | "offline-classroom";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLinkItem {
  platform: "YouTube" | "Instagram" | "Facebook";
  href: string | null;
  statusLabel: string;
}

export interface ExperienceStat {
  value: string;
  label: string;
  detail?: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "award"
    | "target"
    | "lightbulb"
    | "layers"
    | "book-open"
    | "monitor";
}

export interface CourseProgram {
  id: CourseSlug;
  title: string;
  shortTitle: string;
  subheading: string;
  summary: string;
  homeCtaLabel: string;
  highlights: string[];
  badge: string;
}

export interface LearningMode {
  id: LearningModeId;
  title: string;
  shortDescription: string;
  homeCtaLabel: string;
  features: string[];
  iconName: "video" | "play-circle" | "users";
}

export interface MethodologyStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface PracticeLevel {
  level: string;
  title: string;
  description: string;
  focusTag: string;
}

export interface AchievementHighlight {
  badge: string;
  title: string;
  description: string;
}

export interface TimelinePhase {
  period: string;
  institution: string;
  roleTitle: string;
  description: string;
}

export interface BlogArticleMeta {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  author?: string;
  featuredImage?: string;
  imageAlt?: string;
  category?: string;
  keywords?: string[];
  readingTime?: string;
}

export interface BlogArticle extends BlogArticleMeta {
  content: string;
}

export interface ContactDetails {
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  classroomAddress: string | null;
  workingHours: string | null;
  pendingLabel: string;
}
