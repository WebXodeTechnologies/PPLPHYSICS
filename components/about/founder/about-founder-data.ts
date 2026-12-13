export interface FounderExperienceTrack {
  readonly id: string;
  readonly period: string;
  readonly duration: string;
  readonly title: string;
  readonly organization: string;
  readonly region: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly variant: "navy" | "ivory";
}

export interface FounderMilestoneCard {
  readonly id: string;
  readonly badge: string;
  readonly metric: string;
  readonly metricLabel: string;
  readonly title: string;
  readonly description: string;
}

export const FOUNDER_PROFILE_DATA = {
  image: {
    src: "/images/founder/img2.webp",
    alt: "Lakshman Reddy (PPL Sir), Founder and Senior Physics Educator at PPL Physics",
    width: 800,
    height: 1000,
  },
  eyebrow: "PPL Physics – From Concepts to Ranks",
  sectionBadge: "Meet the Founder",
  name: "Lakshman Reddy",
  alias: "PPL Sir",
  role: "Founder & Physics Educator",
  tagline:
    "20 Years of Teaching Experience. A Passion for Making Physics Understandable.",
  bioParagraphs: [
    "Lakshman Reddy is an experienced Physics educator with two decades of experience in competitive examination coaching. His teaching journey spans Andhra Pradesh, Karnataka and Tamil Nadu, helping students prepare for some of India's most challenging medical and engineering entrance examinations.",
    "With 13 years of experience at Narayana Educational Institutions, specialising in IIT-JEE coaching, followed by 7 years of NEET Physics coaching in Tamil Nadu, he brings a strong understanding of both JEE and NEET preparation.",
  ],
  quickStats: [
    { value: "13 Yrs", label: "Narayana IIT-JEE" },
    { value: "7 Yrs", label: "TN NEET Physics" },
    { value: "~300 Hrs", label: "Recorded Lectures" },
  ],
  experienceHeading: "Professional Experience",
  experienceTracks: [
    {
      id: "narayana-iit-jee",
      period: "2007 – 2019",
      duration: "13 Years",
      title: "13 Years – Narayana Educational Institutions",
      organization: "Narayana Educational Institutions",
      region: "Andhra Pradesh & Karnataka",
      description:
        "Specialised in IIT-JEE Main and Advanced Physics, focusing on conceptual foundations, advanced numerical problem-solving and analytical thinking.",
      tags: [
        "IIT-JEE Main & Advanced",
        "Conceptual Foundations",
        "Analytical Thinking",
      ],
      variant: "navy",
    },
    {
      id: "neet-tamil-nadu",
      period: "2019 – 2026",
      duration: "7 Years",
      title: "7 Years – NEET Physics Coaching",
      organization: "NEET Physics Specialist",
      region: "Tamil Nadu",
      description:
        "Focused on NEET preparation through detailed concept explanations, NCERT-oriented learning, numerical practice and previous year questions.",
      tags: [
        "NCERT-Oriented Learning",
        "Numerical Practice",
        "Previous Year Questions",
      ],
      variant: "ivory",
    },
  ] as readonly FounderExperienceTrack[],
  digitalPedagogy: {
    badge: "Experience Beyond the Classroom",
    selectionStat: "1 of 25",
    selectionLabel: "Selected Physics Educators (2020)",
    lectureStat: "~300",
    lectureLabel: "One-Hour Recorded Physics Lectures",
    description:
      "During the 2020 pandemic, Lakshman Reddy was selected from a group of 25 Physics teachers to create recorded lectures for digital learning. He went on to produce approximately 300 one-hour Physics lectures, shaping his structured approach to online Physics education.",
  },
} as const;

export const FOUNDER_MILESTONES_DATA = {
  eyebrow: "A Historic Milestone in NEET Physics",
  heroScore: "180 / 180",
  heroScoreLabel: "Perfect Score in NEET Physics",
  heroRibbon: "First-Ever 180/180 in Tamil Nadu History",
  headline:
    "From the First Historic 180/180 in Tamil Nadu to Multiple Perfect Scores",
  leadParagraph:
    "Under the guidance of Lakshman Reddy (PPL Sir), a student achieved a perfect score of 180/180 in NEET Physics in 2020 — marking the first-ever 180/180 in NEET Physics in the history of Tamil Nadu.",
  continuationParagraph:
    "This was not just a one-time achievement. Continuing this legacy of excellence, Lakshman Reddy has guided multiple students to perfect scores of 180/180 in NEET Physics in subsequent years, including NEET 2026. These remarkable results reflect a consistent commitment to conceptual clarity, systematic preparation, rigorous problem-solving and dedicated teaching.",
  milestonesHeading: "A Milestone in NEET Physics & JEE Excellence",
  milestones: [
    {
      id: "tn-first-180-2020",
      badge: "2020 · Historic First",
      metric: "180/180",
      metricLabel: "Tamil Nadu Record",
      title: "First-Ever NEET Physics 180/180 in Tamil Nadu",
      description:
        "Guided a student to achieve Tamil Nadu's first-ever NEET Physics perfect score of 180/180.",
    },
    {
      id: "jee-top-100",
      badge: "JEE Excellence",
      metric: "Top 100",
      metricLabel: "All-India Ranks",
      title: "JEE Main & JEE Advanced Rankers",
      description:
        "Guided students who achieved Top 100 ranks in JEE Main and JEE Advanced in Andhra Pradesh and Karnataka.",
    },
    {
      id: "sustained-180-legacy-2026",
      badge: "2020 – 2026",
      metric: "Multiple 180s",
      metricLabel: "Sustained Legacy",
      title: "Consistent Perfect Scores Through NEET 2026",
      description:
        "Continued success with multiple students achieving perfect scores of 180/180 in NEET Physics, including NEET 2026.",
    },
  ] as readonly FounderMilestoneCard[],
  philosophy: {
    badge: "Founder's Words",
    quote:
      "Physics becomes simple when concepts are understood correctly. My objective is not merely to teach students how to solve a problem, but to help them understand why and how the solution works. Strong concepts, systematic practice and consistent effort are the foundations of success.",
    author: "Lakshman Reddy",
    role: "Founder, PPL Physics",
  },
} as const;
