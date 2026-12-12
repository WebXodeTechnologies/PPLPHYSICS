import {
  BookOpen,
  Compass,
  FileCheck2,
  FunctionSquare,
  Layers,
  Lightbulb,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";

export type MethodologyVisualKind =
  | "concepts"
  | "theory"
  | "formulae"
  | "illustrative"
  | "practice"
  | "pyqs"
  | "revision";

export interface MethodologyStep {
  readonly step: string;
  readonly title: string;
  readonly tag: string;
  readonly visualKind: MethodologyVisualKind;
  readonly caption: string;
  readonly summary: string;
  readonly studentGain: string;
  readonly icon: LucideIcon;
}

export const METHODOLOGY_STEPS: readonly MethodologyStep[] = [
  {
    step: "01",
    title: "Fundamental Concepts",
    tag: "Intuition First",
    visualKind: "concepts",
    caption: "Vector & field intuition before equations",
    summary:
      "Every chapter begins with real-world physical intuition and clear definitions before any equation appears on the board.",
    studentGain: "Grasp why a phenomenon happens instead of guessing rules.",
    icon: Lightbulb,
  },
  {
    step: "02",
    title: "Detailed Theory",
    tag: "Complete Depth",
    visualKind: "theory",
    caption: "NCERT + exam nuances mapped cleanly",
    summary:
      "Structured, step-by-step explanations covering NCERT fundamentals alongside deeper NEET and JEE conceptual nuances.",
    studentGain: "Zero blind spots when question conditions shift.",
    icon: BookOpen,
  },
  {
    step: "03",
    title: "Important Formulae",
    tag: "Derived, Not Crammed",
    visualKind: "formulae",
    caption: "Logical derivation & validity limits",
    summary:
      "Key equations are derived logically from core laws so you know exact validity limits and how variables relate.",
    studentGain: "Recall formulas naturally and spot flawed shortcuts fast.",
    icon: FunctionSquare,
  },
  {
    step: "04",
    title: "Illustrative Problems",
    tag: "Guided Breakdown",
    visualKind: "illustrative",
    caption: "Diagram → Law → Equation → Solution",
    summary:
      "Faculty-led worked examples showing how to read a problem, draw diagrams, choose principles, and calculate cleanly.",
    studentGain: "A repeatable blueprint to start tough numericals calmly.",
    icon: Compass,
  },
  {
    step: "05",
    title: "Level-wise Question Practice",
    tag: "Graded Progression",
    visualKind: "practice",
    caption: "Level 1 Basics → Level 2 Core → Level 3 Rankers",
    summary:
      "Graded problem sets moving smoothly from single-concept warmups to multi-concept NEET and JEE challenges.",
    studentGain: "Steady climb in numerical speed, accuracy, and stamina.",
    icon: Layers,
  },
  {
    step: "06",
    title: "Previous Year Questions",
    tag: "Real Exam Pattern",
    visualKind: "pyqs",
    caption: "NEET, JEE Main & Advanced PYQ calibration",
    summary:
      "Focused practice on authentic NEET, JEE Main, and JEE Advanced PYQs to master exam language and time management.",
    studentGain: "Confidence with real exam phrasing, traps, and pacing.",
    icon: FileCheck2,
  },
  {
    step: "07",
    title: "Chapter-wise Revision",
    tag: "Lasting Retention",
    visualKind: "revision",
    caption: "Concept loops & cumulative recall",
    summary:
      "Structured chapter summaries, formula maps, and cumulative revision tests to keep earlier topics sharp until exam day.",
    studentGain: "Long-term memory retention across the full syllabus.",
    icon: RefreshCw,
  },
] as const;

export const METHODOLOGY_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "PPL Physics 7-Step Teaching Methodology for NEET and JEE",
  description:
    "At PPL Physics, strong conceptual understanding is the foundation of competitive examination success through a systematic 7-step teaching approach.",
  step: METHODOLOGY_STEPS.map((item, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: item.title,
    text: item.summary,
  })),
};
