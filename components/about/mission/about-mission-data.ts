export interface CoreValueItem {
  readonly id: string;
  readonly step: string;
  readonly title: string;
  readonly subtitle: string;
  readonly icon:
    | "clarity"
    | "excellence"
    | "discipline"
    | "progress"
    | "teaching"
    | "results";
}

export const MISSION_VISION_CONTENT = {
  eyebrow: "Purpose, Values & Commitment",
  headingLead: "Guided by Clear Principles.",
  headingAccent: "Driven by Student Success.",
  subtext:
    "Every class at PPL Physics is built around conceptual understanding, disciplined practice, and measurable academic growth.",
  vision: {
    badge: "01 · Our Vision",
    tag: "Pan-India Trust",
    title: "Our Vision",
    statement:
      "To establish PPL Physics as a trusted destination for quality Physics education and competitive examination preparation across India.",
    highlights: [
      "Trusted Physics Destination",
      "Quality Education",
      "Pan-India Exam Readiness",
    ],
  },
  mission: {
    badge: "02 · Our Mission",
    tag: "Concept + Discipline",
    title: "Our Mission",
    statement:
      "To make Physics understandable, strengthen conceptual foundations and help students achieve their academic goals through experienced teaching, disciplined learning and expert guidance.",
    highlights: [
      "Understandable Physics",
      "Strong Foundations",
      "Expert Guidance",
    ],
  },
  coreValuesHeader: {
    badge: "03 · Our Core Values",
    title: "Six Pillars That Shape Every Learner",
    subtext:
      "The academic standards students and parents can rely on throughout their NEET and JEE preparation journey.",
  },
  promise: {
    badge: "04 · Our Promise",
    title: "Our Promise to Every Student & Parent",
    statement:
      "At PPL Physics, we aim to help every student understand Physics with confidence, solve challenging problems independently and move closer to their academic goals.",
    outcomes: [
      "Understand Physics with Confidence",
      "Solve Challenging Problems Independently",
      "Move Closer to Academic Goals",
    ],
  },
} as const;

export const CORE_VALUES: readonly CoreValueItem[] = [
  {
    id: "conceptual-clarity",
    step: "01",
    title: "Conceptual Clarity",
    subtitle: "Deep understanding of core principles over rote memorization.",
    icon: "clarity",
  },
  {
    id: "academic-excellence",
    step: "02",
    title: "Academic Excellence",
    subtitle:
      "Rigorous preparation tailored for NEET, JEE Main & JEE Advanced.",
    icon: "excellence",
  },
  {
    id: "consistency-and-discipline",
    step: "03",
    title: "Consistency and Discipline",
    subtitle: "Structured daily practice, testing, and systematic revision.",
    icon: "discipline",
  },
  {
    id: "individual-progress",
    step: "04",
    title: "Individual Progress",
    subtitle: "Focused attention to strengthen weak areas and build speed.",
    icon: "progress",
  },
  {
    id: "quality-teaching",
    step: "05",
    title: "Quality Teaching",
    subtitle: "20+ years of clear, patient, and example-driven mentoring.",
    icon: "teaching",
  },
  {
    id: "commitment-to-results",
    step: "06",
    title: "Commitment to Results",
    subtitle:
      "Exam-oriented problem drills designed to maximize rank potential.",
    icon: "results",
  },
] as const;
