export type BlogCategory =
  "All" | "NEET Strategy" | "JEE Strategy" | "Concept Notes" | "Parent Guide";

export type BlogCategorySlug = Exclude<BlogCategory, "All">;

export interface BlogSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
  readonly callout?: {
    readonly label: string;
    readonly text: string;
  };
}

export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly category: BlogCategorySlug;
  readonly readTime: string;
  readonly publishedAt: string;
  readonly author: string;
  readonly featured?: boolean;
  readonly relatedProgramHref: string;
  readonly relatedProgramLabel: string;
  readonly sections: readonly BlogSection[];
}

export const BLOG_CATEGORIES: readonly BlogCategory[] = [
  "All",
  "NEET Strategy",
  "JEE Strategy",
  "Concept Notes",
  "Parent Guide",
] as const;

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "how-to-score-160-plus-in-neet-physics",
    title: "How to Score 160+ in NEET Physics Without Guessing",
    excerpt:
      "A practical NCERT-first workflow, error-log habit, and revision cadence for Class 11–12 students and repeaters.",
    category: "NEET Strategy",
    readTime: "6 min read",
    publishedAt: "Dec 18, 2026",
    author: "PPL Physics Academic Desk",
    featured: true,
    relatedProgramHref: "/courses/neet-physics",
    relatedProgramLabel: "Explore NEET Physics",
    sections: [
      {
        heading: "Start With NCERT Boundaries Before Touching Shortcuts",
        paragraphs: [
          "Most lost marks in NEET Physics come from skipping line-level NCERT definitions, graphs, and unit conditions—not from lacking tricks.",
          "Read every worked example with the solution covered first, then map which assumption breaks when a variable changes.",
        ],
        bullets: [
          "Highlight SI unit traps and limiting cases in your formula sheet.",
          "Solve last 10 years of NEET PYQs by chapter after finishing theory.",
        ],
      },
      {
        heading: "Build a Two-Pass Mock Review Habit",
        paragraphs: [
          "Treat mock tests as diagnostics rather than scorecards. Separate silly calculation slips from genuine concept gaps.",
        ],
        callout: {
          label: "Exam Rule",
          text: "Never spend more than 75 seconds on a single MCQ during your first pass; flag and return.",
        },
      },
    ],
  },
  {
    slug: "jee-main-vs-jee-advanced-physics-prep",
    title: "JEE Main vs. JEE Advanced Physics: Shifting Your Problem Mindset",
    excerpt:
      "How to balance speed and multi-concept synthesis across two-year integrated preparation.",
    category: "JEE Strategy",
    readTime: "7 min read",
    publishedAt: "Dec 10, 2026",
    author: "PPL Physics Academic Desk",
    relatedProgramHref: "/courses/jee-advanced-physics",
    relatedProgramLabel: "Explore JEE Advanced Physics",
    sections: [
      {
        heading: "Speed vs. Depth in Mechanics & Electrodynamics",
        paragraphs: [
          "JEE Main rewards broad syllabus coverage and clean numerical execution. JEE Advanced tests whether you can couple two or three principles without relying on memorized templates.",
        ],
        bullets: [
          "Draw free-body and field diagrams before writing equations.",
          "Track constraint relations and symmetry checks on multi-correct items.",
        ],
      },
    ],
  },
  {
    slug: "parent-guide-choosing-integrated-vs-repeater-batch",
    title: "Parents' Guide: Two-Year Integrated vs. One-Year Repeater Batch",
    excerpt:
      "Key questions to ask before locking in a batch timeline for Class 11 entrants, board students, or droppers.",
    category: "Parent Guide",
    readTime: "5 min read",
    publishedAt: "Nov 29, 2026",
    author: "PPL Physics Academic Desk",
    relatedProgramHref: "/courses",
    relatedProgramLabel: "Compare All Programmes",
    sections: [
      {
        heading: "Match the Calendar to Your Child's Foundation",
        paragraphs: [
          "Entering Class 11 students benefit most from a two-year integrated calendar with dedicated Class 11 and Class 12 revision windows.",
          "Repeaters need tighter diagnostic cycles that prioritize high-weightage chapters and negative-marking control.",
        ],
      },
    ],
  },
  {
    slug: "rotational-dynamics-common-sign-mistakes",
    title: "Rotational Dynamics: 5 Sign & Frame Mistakes That Cost Marks",
    excerpt:
      "Quick concept note on torque axes, rolling constraints, and angular momentum conservation.",
    category: "Concept Notes",
    readTime: "4 min read",
    publishedAt: "Nov 15, 2026",
    author: "PPL Physics Academic Desk",
    relatedProgramHref: "/courses/jee-main-physics",
    relatedProgramLabel: "Explore JEE Main Physics",
    sections: [
      {
        heading: "Verify the Reference Point First",
        paragraphs: [
          "Always state whether torque is computed about the center of mass or an instantaneous pivot—and confirm whether that point is accelerating.",
        ],
      },
    ],
  },
] as const;

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(currentSlug: string): readonly BlogPost[] {
  return BLOG_POSTS.filter((post) => post.slug !== currentSlug).slice(0, 2);
}
