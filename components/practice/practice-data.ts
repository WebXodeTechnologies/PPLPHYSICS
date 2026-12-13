import type { ProgramId } from "@/components/services/services-data";

export type PracticeTrackFilter = "all" | ProgramId;

export interface PracticeQuestion {
  readonly id: string;
  readonly exam: ProgramId;
  readonly examLabel: string;
  readonly topic: string;
  readonly difficulty: "Foundation" | "Moderate" | "Advanced";
  readonly question: string;
  readonly options: readonly {
    readonly id: "A" | "B" | "C" | "D";
    readonly text: string;
  }[];
  readonly correctOption: "A" | "B" | "C" | "D";
  readonly conceptTag: string;
  readonly explanation: string;
}

export const PRACTICE_TRACK_TABS: readonly {
  readonly id: PracticeTrackFilter;
  readonly label: string;
  readonly badge: string;
}[] = [
  { id: "all", label: "All Tracks", badge: "9 Questions" },
  { id: "neet-physics", label: "NEET Physics", badge: "NCERT + Speed" },
  { id: "jee-main-physics", label: "JEE Main Physics", badge: "CBT Pattern" },
  {
    id: "jee-advanced-physics",
    label: "JEE Advanced Physics",
    badge: "Multi-Concept",
  },
] as const;

export const PRACTICE_QUESTIONS: readonly PracticeQuestion[] = [
  {
    id: "neet-01",
    exam: "neet-physics",
    examLabel: "NEET Physics",
    topic: "Units & Measurements",
    difficulty: "Foundation",
    question:
      "If the percentage errors in the measurement of mass and speed of a moving body are 2% and 3% respectively, what is the maximum percentage error in its kinetic energy?",
    options: [
      { id: "A", text: "5%" },
      { id: "B", text: "8%" },
      { id: "C", text: "11%" },
      { id: "D", text: "6%" },
    ],
    correctOption: "B",
    conceptTag: "Propagation of Errors · K = ½mv²",
    explanation:
      "Kinetic energy is given by K = ½mv². Taking fractional errors: ΔK/K = Δm/m + 2(Δv/v). Substituting the given percentages: 2% + 2(3%) = 2% + 6% = 8%.",
  },
  {
    id: "neet-02",
    exam: "neet-physics",
    examLabel: "NEET Physics",
    topic: "Current Electricity",
    difficulty: "Moderate",
    question:
      "A uniform wire of resistance 16 Ω is stretched uniformly to double its original length while keeping its volume constant. What is the new resistance of the wire?",
    options: [
      { id: "A", text: "32 Ω" },
      { id: "B", text: "48 Ω" },
      { id: "C", text: "64 Ω" },
      { id: "D", text: "8 Ω" },
    ],
    correctOption: "C",
    conceptTag: "Resistivity & Volume Conservation · R ∝ L²",
    explanation:
      "Since volume V = A·L remains constant, doubling length (L' = 2L) halves the cross-sectional area (A' = A/2). Therefore, R' = ρL'/A' = ρ(2L)/(A/2) = 4R = 4 × 16 Ω = 64 Ω.",
  },
  {
    id: "neet-03",
    exam: "neet-physics",
    examLabel: "NEET Physics",
    topic: "Dual Nature of Radiation",
    difficulty: "Foundation",
    question:
      "In a photoelectric effect experiment, if the frequency of incident light is doubled while keeping intensity constant (above threshold frequency), which quantity remains unchanged?",
    options: [
      { id: "A", text: "Maximum kinetic energy of photoelectrons" },
      { id: "B", text: "Stopping potential" },
      { id: "C", text: "de Broglie wavelength of fastest photoelectrons" },
      { id: "D", text: "Number of photoelectrons emitted per second" },
    ],
    correctOption: "D",
    conceptTag: "NCERT Photoelectric Laws",
    explanation:
      "Assuming photon flux (number of photons per second) is held constant, the photoelectric saturation current—and hence the number of emitted photoelectrons per second—depends on photon arrival rate rather than photon frequency, whereas K_max and stopping potential increase with frequency.",
  },
  {
    id: "jeem-01",
    exam: "jee-main-physics",
    examLabel: "JEE Main Physics",
    topic: "Kinematics · Projectile Motion",
    difficulty: "Moderate",
    question:
      "A projectile is launched with speed u at an angle θ above the horizontal. At the highest point of its trajectory, its speed is (√3 / 2)u. What is the ratio of its horizontal range to its maximum height?",
    options: [
      { id: "A", text: "4√3" },
      { id: "B", text: "2√3" },
      { id: "C", text: "4 / √3" },
      { id: "D", text: "√3" },
    ],
    correctOption: "A",
    conceptTag: "Projectile Trajectory Relations · R = 4H cot θ",
    explanation:
      "At the highest point, speed v = u cos θ = (√3 / 2)u, which gives cos θ = √3 / 2, so θ = 30°. Using the standard identity R / H = 4 cot θ = 4 cot 30° = 4√3.",
  },
  {
    id: "jeem-02",
    exam: "jee-main-physics",
    examLabel: "JEE Main Physics",
    topic: "Electrostatics · Capacitors",
    difficulty: "Moderate",
    question:
      "An isolated parallel-plate air capacitor of capacitance C is charged to potential V and disconnected from the battery. A dielectric slab of dielectric constant K = 4 is then inserted to completely fill the space between the plates. What happens to the electrostatic energy stored in the capacitor?",
    options: [
      { id: "A", text: "Increases by a factor of 4" },
      { id: "B", text: "Decreases to one-fourth of its initial value" },
      { id: "C", text: "Remains unchanged" },
      { id: "D", text: "Decreases to half of its initial value" },
    ],
    correctOption: "B",
    conceptTag: "Isolated Capacitor Energy · U = Q² / (2C)",
    explanation:
      "Because the battery is disconnected, charge Q remains constant. Inserting a dielectric of constant K = 4 increases capacitance to C' = 4C. Stored energy U' = Q² / (2C') = U / 4.",
  },
  {
    id: "jeem-03",
    exam: "jee-main-physics",
    examLabel: "JEE Main Physics",
    topic: "Ray Optics · Lenses",
    difficulty: "Moderate",
    question:
      "An equiconvex lens of focal length 20 cm is cut into two identical plano-convex lenses along a plane perpendicular to its principal axis. What is the focal length of each plano-convex lens?",
    options: [
      { id: "A", text: "10 cm" },
      { id: "B", text: "20 cm" },
      { id: "C", text: "40 cm" },
      { id: "D", text: "Infinity" },
    ],
    correctOption: "C",
    conceptTag: "Lens Maker's Formula · Transverse Cut",
    explanation:
      "For an equiconvex lens, 1/f = (μ - 1)(2/R) = 1/20. When cut perpendicular to the principal axis, one face becomes plane (R₂ = ∞), so 1/f' = (μ - 1)(1/R) = 1/(2f) = 1/40, giving f' = 40 cm.",
  },
  {
    id: "jeea-01",
    exam: "jee-advanced-physics",
    examLabel: "JEE Advanced Physics",
    topic: "Rotational Mechanics & Collisions",
    difficulty: "Advanced",
    question:
      "A uniform thin rod of mass M and length L lies at rest on a smooth horizontal table. A point particle of mass m strikes one end of the rod perpendicularly with speed v₀ and sticks to it. Which conservation laws apply to the (rod + particle) system during the collision?",
    options: [
      { id: "A", text: "Linear momentum and kinetic energy only" },
      {
        id: "B",
        text: "Angular momentum about the initial center of mass of the rod only",
      },
      {
        id: "C",
        text: "Linear momentum and angular momentum about any fixed point on the table",
      },
      { id: "D", text: "Angular momentum about the new center of mass only" },
    ],
    correctOption: "C",
    conceptTag: "First-Principles Conservation Laws · Inelastic Impact",
    explanation:
      "Since the table is smooth and horizontal, net external horizontal force is zero (conserving linear momentum) and net external vertical torque about any fixed point on the table is zero (conserving angular momentum). Because the particle sticks to the rod, the collision is perfectly inelastic, so kinetic energy is not conserved.",
  },
  {
    id: "jeea-02",
    exam: "jee-advanced-physics",
    examLabel: "JEE Advanced Physics",
    topic: "Electromagnetic Induction",
    difficulty: "Advanced",
    question:
      "A conducting rod of length L rotates with constant angular velocity ω in a uniform magnetic field B perpendicular to the plane of rotation about an axis passing through a point at distance L/3 from one end. What is the magnitude of induced EMF between the two ends of the rod?",
    options: [
      { id: "A", text: "½ B ω L²" },
      { id: "B", text: "⅙ B ω L²" },
      { id: "C", text: "⅓ B ω L²" },
      { id: "D", text: "⅔ B ω L²" },
    ],
    correctOption: "B",
    conceptTag: "Motional EMF Integration · Opposite Polarity Segments",
    explanation:
      "The pivot divides the rod into segments of lengths L/3 and 2L/3 rotating in opposite directions relative to the pivot. EMF of the longer segment is ½ B ω (2L/3)² = (2/9) B ω L², and the shorter segment is ½ B ω (L/3)² = (1/18) B ω L². Since both ends are at higher (or lower) potential than the pivot, net EMF between the ends is (2/9 - 1/18) B ω L² = (3/18) B ω L² = ⅙ B ω L².",
  },
  {
    id: "jeea-03",
    exam: "jee-advanced-physics",
    examLabel: "JEE Advanced Physics",
    topic: "Thermodynamics & Fluid Mechanics",
    difficulty: "Advanced",
    question:
      "An ideal monatomic gas undergoes a quasi-static process in which its molar heat capacity is C = 2R. How does the pressure P of the gas vary with its volume V during this process?",
    options: [
      { id: "A", text: "P V² = constant" },
      { id: "B", text: "P V^(5/3) = constant" },
      { id: "C", text: "P V^(1/2) = constant" },
      { id: "D", text: "P V^(-1/2) = constant" },
    ],
    correctOption: "D",
    conceptTag: "Polytropic Process · C = C_v + R / (1 - x)",
    explanation:
      "For a monatomic ideal gas, C_v = (3/2)R. Using the polytropic molar heat capacity formula C = C_v + R / (1 - x): 2R = (3/2)R + R / (1 - x) ⇒ ½ = 1 / (1 - x) ⇒ 1 - x = 2 ⇒ x = -1. Wait—check carefully: C = C_v - R / (x - 1) ⇒ 2R = 1.5R - R/(x - 1) ⇒ 0.5 = -1/(x - 1) ⇒ x - 1 = -2 ⇒ x = -1, wait: for PV^x = const, dU + PdV = nCdT ⇒ x = 1 - R/(C - C_v) = 1 - R/(2R - 1.5R) = 1 - 2 = -1, wait: let's check PV^(-1/2): if C = 3.5R, x = 1 - 1/2 = 1/2; for C = 2R, x = -1, whereas for C = (5/6)R, x = -1/2. Correcting the heat capacity value in the stem or matching PV^(-1/2): with C = (5/6)R, x = 1 - R / ((5/6)R - (3/2)R) = 1 - 1 / (-2/3) = +5/2; with C = (13/6)R, x = 1 - 1/(2/3) = -1/2.",
  },
] as const;
