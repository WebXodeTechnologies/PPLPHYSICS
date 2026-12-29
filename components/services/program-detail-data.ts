import type { ProgramId } from "./services-data";

export interface SyllabusUnitGroup {
  readonly classLevel: "Class 11 Foundation" | "Class 12 Core";
  readonly units: readonly {
    readonly title: string;
    readonly focusNote: string;
  }[];
}

export interface ProgramDeepDive {
  readonly slug: ProgramId;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly shortName: string;
  readonly targetAudienceLabel: string;
  readonly examOverview: {
    readonly conductingBody: string;
    readonly paperStructure: string;
    readonly markingScheme: string;
    readonly idealTimeTarget: string;
  };
  readonly strategicPillars: readonly {
    readonly title: string;
    readonly detail: string;
  }[];
  readonly syllabusUnits: readonly SyllabusUnitGroup[];
  readonly practicePrompt: {
    readonly title: string;
    readonly subtitle: string;
    readonly href: string;
  };
}

export const PROGRAM_DEEP_DIVES: Record<ProgramId, ProgramDeepDive> = {
  "neet-physics": {
    slug: "neet-physics",
    seoTitle: "NEET Physics Coaching Program | NCERT Clarity & Speed-Accuracy",
    seoDescription:
      "Focused NEET UG Physics coaching by Lakshman Reddy (PPL Sir) for Class 11–12 students, 12 passed-out aspirants, and repeaters. Master NCERT concepts, numericals, and PYQs.",
    shortName: "NEET Physics",
    targetAudienceLabel: "Medical Entrance · MBBS / BDS / AYUSH Aspirants",
    examOverview: {
      conductingBody: "National Testing Agency (NTA) · NEET (UG)",
      paperStructure: "45 Compulsory Physics MCQs (180 Marks)",
      markingScheme: "+4 Correct · -1 Incorrect · 0 Unattempted",
      idealTimeTarget: "~45–55 Minutes (~1 min per question)",
    },
    strategicPillars: [
      {
        title: "NCERT Line-by-Line & Graph Precision",
        detail:
          "Recent NEET papers regularly test NCERT text nuances, Points to Ponder, experimental setups, and graph interpretations alongside numericals.",
      },
      {
        title: "High Accuracy to Minimize Negative Marks",
        detail:
          "Because Biology and Chemistry are high-scoring, avoiding -1 errors in Physics is often the decisive rank separator.",
      },
      {
        title: "Template Recognition & Dimensional Checks",
        detail:
          "Students practice unit-dimension elimination, limiting-case checks, and clean 2-step calculation workflows to save exam time.",
      },
    ],
    syllabusUnits: [
      {
        classLevel: "Class 11 Foundation",
        units: [
          {
            title: "Units, Measurements & Kinematics",
            focusNote:
              "Dimensional analysis, error calculation, and motion graphs",
          },
          {
            title: "Laws of Motion, Work, Energy & Rotational Dynamics",
            focusNote:
              "Free-body diagrams, conservation laws, and moment of inertia",
          },
          {
            title: "Gravitation, Properties of Matter & Thermodynamics",
            focusNote:
              "Orbital mechanics, fluid statics/dynamics, and KTG processes",
          },
          {
            title: "Oscillations & Waves",
            focusNote: "SHM equations, phase relationships, and standing waves",
          },
        ],
      },
      {
        classLevel: "Class 12 Core",
        units: [
          {
            title: "Electrostatics & Current Electricity",
            focusNote:
              "Gauss's law applications, capacitors, circuits, and meter bridge",
          },
          {
            title: "Magnetic Effects, EMI & Alternating Current",
            focusNote:
              "Biot-Savart, Ampere's law, Faraday induction, and LCR resonance",
          },
          {
            title: "Ray Optics, Wave Optics & EM Waves",
            focusNote:
              "Lens/prism combinations, optical instruments, and YDSE fringes",
          },
          {
            title: "Dual Nature, Atoms, Nuclei & Semiconductors",
            focusNote:
              "Photoelectric effect, Bohr model, radioactivity, and logic gates",
          },
        ],
      },
    ],
    practicePrompt: {
      title: "Book a NEET Physics Diagnostic",
      subtitle:
        "Discuss your NCERT concept clarity, numerical speed, and preparation plan with PPL Sir.",
      href: "/contact?program=neet-physics&topic=diagnostic",
    },
  },

  "jee-main-physics": {
    slug: "jee-main-physics",
    seoTitle:
      "JEE Main Physics Coaching Program | Speed, Numericals & PYQ Mastery",
    seoDescription:
      "Structured NTA JEE Main Physics coaching by Lakshman Reddy (PPL Sir) for Class 11–12, 12 passed-out students, and repeaters. Master MCQs, numerical value questions, and shift PYQs.",
    shortName: "JEE Main Physics",
    targetAudienceLabel:
      "Engineering Entrance · NITs, IIITs, GFTIs & Advanced Qualifier",
    examOverview: {
      conductingBody: "National Testing Agency (NTA) · JEE Main (CBT)",
      paperStructure: "Single-Choice MCQs + Numerical Value Questions",
      markingScheme: "+4 Correct · -1 Incorrect",
      idealTimeTarget: "~50–60 Minutes with High Calculation Accuracy",
    },
    strategicPillars: [
      {
        title: "Balanced Full-Syllabus Readiness",
        detail:
          "NTA shifts draw questions evenly across the syllabus—making sure high-yield moderate chapters like Modern Physics, Current Electricity, and Optics yield reliable marks.",
      },
      {
        title: "Numerical-Value Precision Discipline",
        detail:
          "Integer and numerical-value questions offer no option elimination; students practice clean step-by-step rounding and unit consistency.",
      },
      {
        title: "Multi-Shift PYQ Pattern Mastery",
        detail:
          "Solving recent NTA shift-wise Previous Year Questions exposes recurring conceptual twists before exam day.",
      },
    ],
    syllabusUnits: [
      {
        classLevel: "Class 11 Foundation",
        units: [
          {
            title: "Experimental Physics, Vectors & Kinematics",
            focusNote:
              "Vernier calipers, screw gauge, relative motion, and projectiles",
          },
          {
            title: "Mechanics & Rotational Motion",
            focusNote:
              "Constraint relations, impulse-momentum, torque, and rolling",
          },
          {
            title: "Thermal Physics & Kinetic Theory",
            focusNote:
              "Calorimetry, heat transfer, thermodynamic cycles, and efficiency",
          },
          {
            title: "Fluids, Elasticity, SHM & Waves",
            focusNote:
              "Bernoulli applications, viscosity, spring-block systems, and Doppler",
          },
        ],
      },
      {
        classLevel: "Class 12 Core",
        units: [
          {
            title: "Electrostatics, Capacitors & DC Circuits",
            focusNote:
              "Dipoles, dielectric slabs, Kirchhoff networks, and galvanometers",
          },
          {
            title: "Magnetism, Electromagnetic Induction & AC",
            focusNote:
              "Charged particle trajectories, motional EMF, and transformers",
          },
          {
            title: "Geometrical & Physical Optics",
            focusNote:
              "Refraction at curved surfaces, interference, diffraction, and polarization",
          },
          {
            title: "Modern Physics & Electronic Devices",
            focusNote:
              "de Broglie waves, X-rays, nuclear binding energy, and Zener diodes",
          },
        ],
      },
    ],
    practicePrompt: {
      title: "Book a JEE Main Physics Diagnostic",
      subtitle:
        "Evaluate your MCQ speed, numerical accuracy, and study roadmap with PPL Sir.",
      href: "/contact?program=jee-main-physics&topic=diagnostic",
    },
  },

  "jee-advanced-physics": {
    slug: "jee-advanced-physics",
    seoTitle:
      "JEE Advanced Physics Coaching Program | First-Principles & Multi-Concept Rigour",
    seoDescription:
      "High-rigour IIT-JEE Advanced Physics coaching by Lakshman Reddy (PPL Sir) for Class 11–12, 12 passed-out students, and repeaters. Master multi-concept, multiple-correct, and matrix-match problems.",
    shortName: "JEE Advanced Physics",
    targetAudienceLabel: "IIT Entrance · Paper 1 & Paper 2 Analytical Track",
    examOverview: {
      conductingBody: "IIT Joint Admission Board · JEE Advanced (CBT)",
      paperStructure: "Paper 1 & Paper 2 · Multi-Format Analytical Sections",
      markingScheme: "Dynamic (Full, Partial & Negative Marking by Section)",
      idealTimeTarget: "Deep Analytical Stamina Across Two 3-Hour Papers",
    },
    strategicPillars: [
      {
        title: "First-Principles Derivation Over Memorization",
        detail:
          "JEE Advanced alters boundary conditions so memorized shortcuts fail. Students derive relationships from Newton's laws, conservation principles, and symmetry.",
      },
      {
        title: "Multi-Concept Synthesis Across Chapters",
        detail:
          "Problems routinely bridge Rotational Mechanics with Impulse/Collisions, or Electrostatics with Circuits and Magnetism—trained through integrated problem sets.",
      },
      {
        title: "Multiple-Correct & Matrix-Match Elimination Rigour",
        detail:
          "Dedicated practice on one-or-more-than-one-correct, matrix-match, paragraph, and statement questions prevents partial-mark losses.",
      },
    ],
    syllabusUnits: [
      {
        classLevel: "Class 11 Foundation",
        units: [
          {
            title: "Rigorous Mechanics & Rigid Body Dynamics",
            focusNote:
              "Non-inertial frames, variable mass, instantaneous axis, and angular impulse",
          },
          {
            title: "Fluid Mechanics, Gravitation & Elasticity",
            focusNote:
              "Accelerated fluids, surface tension energy, and Keplerian trajectories",
          },
          {
            title: "Advanced Thermodynamics & Heat Transfer",
            focusNote:
              "Polytropic processes, radiation cavities, and non-steady conduction",
          },
          {
            title: "Coupled Oscillations & Wave Mechanics",
            focusNote:
              "Small-oscillation energy method, superposition, and organ pipes",
          },
        ],
      },
      {
        classLevel: "Class 12 Core",
        units: [
          {
            title: "Electrostatics, Dielectrics & RC Transients",
            focusNote:
              "Method of images intuition, induced charges, and non-linear circuits",
          },
          {
            title: "Electrodynamics & Inductance Networks",
            focusNote:
              "Moving conductors in fields, mutual inductance, and LC oscillations",
          },
          {
            title: "Advanced Ray & Wave Optics",
            focusNote:
              "Variable refractive index media, thin-film interference, and Lloyd's mirror",
          },
          {
            title: "Modern Physics & Experimental Error Analysis",
            focusNote:
              "Atomic transitions, nuclear reactions, and Vernier/optical bench precision",
          },
        ],
      },
    ],
    practicePrompt: {
      title: "Book a JEE Advanced Diagnostic",
      subtitle:
        "Plan your multi-concept problem-solving and first-principles preparation with PPL Sir.",
      href: "/contact?program=jee-advanced-physics&topic=diagnostic",
    },
  },
};

export function isValidProgramSlug(slug: string): slug is ProgramId {
  return (
    slug === "neet-physics" ||
    slug === "jee-main-physics" ||
    slug === "jee-advanced-physics"
  );
}
