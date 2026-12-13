import type { LucideIcon } from "lucide-react";
import {
  Atom,
  BookOpenCheck,
  Compass,
  FileSpreadsheet,
  Flame,
  GraduationCap,
  Layers,
  ListChecks,
  Repeat,
  Target,
  Trophy,
} from "lucide-react";

export type StudentCategoryId = "class-11-12" | "class-12-passed" | "repeaters";

export type ProgramId =
  "neet-physics" | "jee-main-physics" | "jee-advanced-physics";

export interface StudentCategoryProfile {
  readonly id: StudentCategoryId;
  readonly number: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly badge: string;
  readonly tagline: string;
  readonly idealFor: string;
  readonly studyPacing: string;
  readonly keyRequirements: readonly string[];
  readonly recommendedTracks: readonly {
    readonly programId: ProgramId;
    readonly title: string;
    readonly note: string;
  }[];
  readonly icon: LucideIcon;
}

export interface ProgramStagePlan {
  readonly categoryId: StudentCategoryId;
  readonly categoryLabel: string;
  readonly approach: string;
  readonly deliverable: string;
}

export interface CoachingProgram {
  readonly id: ProgramId;
  readonly number: string;
  readonly badge: string;
  readonly examTag: string;
  readonly title: string;
  readonly headline: string;
  readonly description: string;
  readonly variant: "white" | "navy";
  readonly examSnapshot: {
    readonly pattern: string;
    readonly coreSkill: string;
    readonly mathLevel: string;
  };
  readonly pillars: readonly string[];
  readonly questionFormats: readonly string[];
  readonly stagePlans: readonly ProgramStagePlan[];
  readonly detailHref: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly icon: LucideIcon;
}

export interface MethodologyStage {
  readonly step: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

export const STUDENT_CATEGORIES: readonly StudentCategoryProfile[] = [
  {
    id: "class-11-12",
    number: "01",
    label: "Class 11–12 Students",
    shortLabel: "11–12 Students",
    badge: "School + Entrance Sync",
    tagline: "Build concepts from first principles alongside school & boards.",
    idealFor:
      "Students currently in Class 11 or Class 12 who want strong fundamentals without falling behind school schedules.",
    studyPacing:
      "Chapter-by-chapter progression from basic laws and NCERT theory to entrance-level numericals.",
    keyRequirements: [
      "Solid foundation from fundamental concepts & derivations",
      "Synchronized NCERT & board clarity with NEET / JEE problem sets",
      "Consistent weekly practice sheets and chapter-wise revision",
    ],
    recommendedTracks: [
      {
        programId: "neet-physics",
        title: "NEET Physics (11–12)",
        note: "NCERT theory + speed-accuracy numericals",
      },
      {
        programId: "jee-main-physics",
        title: "JEE Main Physics (11–12)",
        note: "Formula application + MCQ & numerical drills",
      },
      {
        programId: "jee-advanced-physics",
        title: "JEE Advanced Physics (11–12)",
        note: "Deep multi-concept reasoning built progressively",
      },
    ],
    icon: GraduationCap,
  },
  {
    id: "class-12-passed",
    number: "02",
    label: "12 Passed-Out Students",
    shortLabel: "12 Passed-Out",
    badge: "Dedicated Full-Year Prep",
    tagline:
      "Focused entrance preparation with complete Class 11 & 12 syllabus coverage.",
    idealFor:
      "Students who have completed Class 12 board exams and are dedicating a focused year to NEET, JEE Main, or JEE Advanced.",
    studyPacing:
      "Structured full-syllabus coverage combining rapid Class 11 & 12 consolidation with daily exam-level problem-solving.",
    keyRequirements: [
      "Complete Class 11 & 12 syllabus covered systematically in one flow",
      "Daily numerical drills, PYQ mastery, and timed test discipline",
      "Converting conceptual clarity into high-scoring exam speed",
    ],
    recommendedTracks: [
      {
        programId: "neet-physics",
        title: "NEET Physics Full-Syllabus",
        note: "Complete NCERT mastery + NEET numericals",
      },
      {
        programId: "jee-main-physics",
        title: "JEE Main Full-Syllabus",
        note: "Full syllabus + numerical technique sharpening",
      },
      {
        programId: "jee-advanced-physics",
        title: "JEE Advanced Target",
        note: "Multi-concept problems + Advanced formats",
      },
    ],
    icon: Target,
  },
  {
    id: "repeaters",
    number: "03",
    label: "Repeaters (Score & Rank Booster)",
    shortLabel: "Repeaters",
    badge: "Precision Rank Improvement",
    tagline:
      "Strengthen weak chapters, reduce negative errors, and elevate your rank.",
    idealFor:
      "Aspirants who have appeared for NEET or JEE earlier and want targeted improvement in accuracy, speed, and tough problem-solving.",
    studyPacing:
      "Diagnostic strengthening of weak topics, high-yield formula & PYQ drills, and intensive exam-temperament practice.",
    keyRequirements: [
      "Targeted repair of conceptual blind spots and low-scoring chapters",
      "Reducing calculation & negative-marking errors under time pressure",
      "Multi-concept, assertion-reason & matrix-match mastery",
    ],
    recommendedTracks: [
      {
        programId: "neet-physics",
        title: "NEET Physics Score Booster",
        note: "High accuracy & minimal avoidable errors",
      },
      {
        programId: "jee-main-physics",
        title: "JEE Main Percentile Booster",
        note: "High-speed MCQ & numerical accuracy",
      },
      {
        programId: "jee-advanced-physics",
        title: "JEE Advanced Rank Booster",
        note: "Beyond formulas: multi-concept & non-routine drills",
      },
    ],
    icon: Repeat,
  },
] as const;

export const COACHING_PROGRAMS: readonly CoachingProgram[] = [
  {
    id: "neet-physics",
    number: "01",
    badge: "Medical Entrance",
    examTag: "NEET UG Physics · 45 MCQs (180 Marks)",
    title: "NEET Physics",
    headline: "Build Accuracy. Improve Problem-Solving. Achieve Excellence.",
    description:
      "Develop conceptual clarity and learn to solve NEET-level Physics questions accurately and efficiently.",
    variant: "white",
    examSnapshot: {
      pattern: "45 Compulsory MCQs · 180 Marks (+4 / -1)",
      coreSkill: "NCERT clarity + ~1 min/question speed-accuracy",
      mathLevel: "Algebra, trigonometry, graphs & basic calculus",
    },
    pillars: [
      "Complete Physics syllabus coverage",
      "Detailed concept explanations",
      "NCERT-oriented preparation",
      "Important formulae and applications",
      "NEET-level numerical problems",
      "Previous Year Questions (PYQs)",
      "Chapter-wise practice and revision",
    ],
    questionFormats: [
      "NCERT Line & Graph-Based Questions",
      "Direct & Two-Step Numericals",
      "Assertion & Reason",
      "Statement-Based MCQs",
    ],
    stagePlans: [
      {
        categoryId: "class-11-12",
        categoryLabel: "Class 11–12",
        approach:
          "Builds NCERT concepts and core numerical confidence alongside Class 11 & 12 school studies.",
        deliverable:
          "Chapter-wise NCERT drills + foundation-to-NEET worksheets",
      },
      {
        categoryId: "class-12-passed",
        categoryLabel: "12 Passed-Out",
        approach:
          "Covers the entire Class 11 & 12 NEET Physics syllabus systematically with daily timed numerical practice.",
        deliverable: "Full-syllabus NCERT + NEET PYQ mastery",
      },
      {
        categoryId: "repeaters",
        categoryLabel: "Repeaters",
        approach:
          "Targets weak chapters, speed bottlenecks, and negative-marking patterns to push scores toward peak potential.",
        deliverable: "Error-log diagnostics + high-accuracy mock drills",
      },
    ],
    detailHref: "/services/neet-physics",
    ctaLabel: "Enquire for NEET Physics",
    ctaHref: "/contact?program=neet-physics",
    icon: Flame,
  },
  {
    id: "jee-main-physics",
    number: "02",
    badge: "Engineering Entrance",
    examTag: "NTA JEE Main Physics · CBT Format",
    title: "JEE Main Physics",
    headline: "Develop Speed, Accuracy and Conceptual Strength.",
    description:
      "Build strong fundamentals and improve numerical problem-solving techniques for JEE Main.",
    variant: "navy",
    examSnapshot: {
      pattern: "Single-Choice MCQs + Numerical Value Questions (+4 / -1)",
      coreSkill: "Broad syllabus command + fast calculation execution",
      mathLevel: "Vectors, algebra, graphs & standard calculus",
    },
    pillars: [
      "Complete syllabus coverage",
      "Concept-based problem-solving",
      "Important numerical techniques",
      "Multiple-choice question practice",
      "Previous Year Questions",
      "Chapter-wise practice",
      "Examination-oriented revision",
    ],
    questionFormats: [
      "Single-Choice Conceptual MCQs",
      "Integer / Numerical Value Questions",
      "Formula-Synthesis Problems",
      "Recent NTA Shift PYQ Drills",
    ],
    stagePlans: [
      {
        categoryId: "class-11-12",
        categoryLabel: "Class 11–12",
        approach:
          "Connects Class 11 & 12 theory directly to JEE Main MCQ and numerical-value problem patterns.",
        deliverable: "Progressive level-wise sheets + chapter tests",
      },
      {
        categoryId: "class-12-passed",
        categoryLabel: "12 Passed-Out",
        approach:
          "Unifies Class 11 & 12 syllabus with high-speed calculation techniques and NTA shift-wise PYQs.",
        deliverable: "Complete syllabus coverage + timed CBT practice",
      },
      {
        categoryId: "repeaters",
        categoryLabel: "Repeaters",
        approach:
          "Sharpens question selection, calculation speed, and tricky mechanics & electrodynamics accuracy.",
        deliverable: "High-yield revision modules + rank-improvement tests",
      },
    ],
    detailHref: "/services/jee-main-physics",
    ctaLabel: "Enquire for JEE Main Physics",
    ctaHref: "/contact?program=jee-main-physics",
    icon: Atom,
  },
  {
    id: "jee-advanced-physics",
    number: "03",
    badge: "High-Rigour IIT Track",
    examTag: "IIT-JEE Advanced Physics · Paper 1 & 2",
    title: "JEE Advanced Physics",
    headline: "Go Beyond Formulas. Develop Deeper Physics Understanding.",
    description:
      "Develop the analytical ability required to solve challenging and multi-concept problems.",
    variant: "white",
    examSnapshot: {
      pattern: "Paper 1 & Paper 2 · Multi-Format Analytical CBT",
      coreSkill: "First-principles derivations + multi-chapter synthesis",
      mathLevel:
        "Deep calculus, 3D vectors, differential equations & error analysis",
    },
    pillars: [
      "In-depth conceptual understanding",
      "Advanced numerical applications",
      "Multi-concept problems",
      "Multiple-correct questions",
      "Assertion and reasoning questions",
      "Matrix-match questions",
      "Statement-based questions",
      "Advanced problem-solving techniques",
    ],
    questionFormats: [
      "Multi-Concept Analytical Problems",
      "One or More Than One Correct",
      "Matrix-Match & Paragraph Sets",
      "Assertion-Reason & Statement Questions",
    ],
    stagePlans: [
      {
        categoryId: "class-11-12",
        categoryLabel: "Class 11–12",
        approach:
          "Trains first-principles derivations and free-body/field visualization before introducing Advanced multi-concept sets.",
        deliverable: "Illustrative derivations + Advanced graded problems",
      },
      {
        categoryId: "class-12-passed",
        categoryLabel: "12 Passed-Out",
        approach:
          "Bridges JEE Main speed with deep multi-chapter synthesis across Mechanics, Electrodynamics, Optics & Modern Physics.",
        deliverable: "Full Advanced pattern drills + IIT-JEE PYQ analysis",
      },
      {
        categoryId: "repeaters",
        categoryLabel: "Repeaters",
        approach:
          "Focuses on non-routine problems, multiple-correct elimination rigor, and deep analytical stamina.",
        deliverable: "Multi-concept rank-booster sets + Advanced test reviews",
      },
    ],
    detailHref: "/services/jee-advanced-physics",
    ctaLabel: "Enquire for JEE Advanced Physics",
    ctaHref: "/contact?program=jee-advanced-physics",
    icon: Trophy,
  },
] as const;

export const TEACHING_METHODOLOGY_STAGES: readonly MethodologyStage[] = [
  {
    step: "01",
    title: "Fundamental Concepts",
    description:
      "Clear intuition of physical laws and core principles before touching any shortcut formula.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Detailed Theory",
    description:
      "Structured derivations, boundary conditions, and visual diagrams for complete clarity.",
    icon: BookOpenCheck,
  },
  {
    step: "03",
    title: "Important Formulae",
    description:
      "Organized formula frameworks showing exact applicability, units, and limiting cases.",
    icon: FileSpreadsheet,
  },
  {
    step: "04",
    title: "Illustrative Problems",
    description:
      "Guided step-by-step worked examples demonstrating how to break down unfamiliar questions.",
    icon: Layers,
  },
  {
    step: "05",
    title: "Level-wise Question Practice",
    description:
      "Graded problem sets moving smoothly from foundational drills to exam-standard complexity.",
    icon: ListChecks,
  },
  {
    step: "06",
    title: "Previous Year Questions",
    description:
      "Systematic NEET, JEE Main, and JEE Advanced PYQ solving to master real exam patterns.",
    icon: Target,
  },
  {
    step: "07",
    title: "Chapter-wise Revision",
    description:
      "Concise recap cycles and targeted error review so concepts stay sharp until exam day.",
    icon: Repeat,
  },
] as const;

export function buildServicesJsonLd(siteUrl: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${siteUrl}/services`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "PPL Physics Coaching Programs",
      description:
        "Specialised Physics preparation programs for NEET, JEE Main, and JEE Advanced tailored for Class 11–12 students, 12 passed-out students, and repeaters.",
      itemListElement: COACHING_PROGRAMS.map((program, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Course",
          name: program.title,
          description: `${program.headline} ${program.description}`,
          url: `${siteUrl}${program.detailHref}`,
          provider: {
            "@type": "EducationalOrganization",
            name: "PPL Physics",
            url: siteUrl,
          },
          audience: {
            "@type": "EducationalAudience",
            educationalRole:
              "Class 11–12 Students, Class 12 Passed-Out Students, and Repeaters",
          },
        },
      })),
    },
  ];
}
