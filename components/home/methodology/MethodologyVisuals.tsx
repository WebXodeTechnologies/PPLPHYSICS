"use client";

import type { MethodologyVisualKind } from "./methodology-data";

interface StageDiagramProps {
  readonly kind: MethodologyVisualKind;
  readonly inverted?: boolean;
}

/** Compact diagram used inside each staircase step */
export function MiniStepDiagram({ kind, inverted = false }: StageDiagramProps) {
  const navy = inverted ? "#F3C34E" : "#061E46";
  const gold = inverted ? "#D99A18" : "#B87D0B";
  const faint = inverted ? "rgba(255,255,255,0.28)" : "rgba(6,30,70,0.18)";

  switch (kind) {
    case "concepts":
      return (
        <svg
          viewBox="0 0 88 44"
          fill="none"
          className="h-9 w-18 shrink-0"
          aria-hidden="true"
        >
          <line
            x1="12"
            y1="34"
            x2="72"
            y2="12"
            stroke={gold}
            strokeWidth="2.2"
          />
          <polygon points="72,12 63,12 68,20" fill={gold} />
          <line x1="12" y1="34" x2="74" y2="34" stroke={navy} strokeWidth="2" />
          <circle cx="12" cy="34" r="3.5" fill={navy} />
        </svg>
      );
    case "theory":
      return (
        <svg
          viewBox="0 0 88 44"
          fill="none"
          className="h-9 w-18 shrink-0"
          aria-hidden="true"
        >
          <rect
            x="12"
            y="8"
            width="28"
            height="28"
            rx="4"
            stroke={navy}
            strokeWidth="1.8"
          />
          <rect
            x="48"
            y="8"
            width="28"
            height="28"
            rx="4"
            stroke={gold}
            strokeWidth="1.8"
          />
          <line
            x1="17"
            y1="16"
            x2="35"
            y2="16"
            stroke={navy}
            strokeWidth="1.6"
          />
          <line
            x1="17"
            y1="23"
            x2="31"
            y2="23"
            stroke={faint}
            strokeWidth="1.6"
          />
          <line
            x1="53"
            y1="18"
            x2="71"
            y2="26"
            stroke={gold}
            strokeWidth="1.8"
          />
        </svg>
      );
    case "formulae":
      return (
        <svg
          viewBox="0 0 88 44"
          fill="none"
          className="h-9 w-18 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M 10 22 Q 26 6, 44 22 T 78 22"
            stroke={gold}
            strokeWidth="2.2"
          />
          <line
            x1="10"
            y1="22"
            x2="78"
            y2="22"
            stroke={faint}
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
        </svg>
      );
    case "illustrative":
      return (
        <svg
          viewBox="0 0 88 44"
          fill="none"
          className="h-9 w-18 shrink-0"
          aria-hidden="true"
        >
          <polygon points="14,36 68,36 68,10" stroke={navy} strokeWidth="1.8" />
          <circle cx="48" cy="20" r="5" fill={gold} />
          <line
            x1="48"
            y1="20"
            x2="48"
            y2="34"
            stroke={gold}
            strokeWidth="1.6"
          />
        </svg>
      );
    case "practice":
      return (
        <svg
          viewBox="0 0 88 44"
          fill="none"
          className="h-9 w-18 shrink-0"
          aria-hidden="true"
        >
          <rect x="14" y="26" width="16" height="10" rx="2" fill={faint} />
          <rect x="36" y="18" width="16" height="18" rx="2" fill={navy} />
          <rect x="58" y="10" width="16" height="26" rx="2" fill={gold} />
        </svg>
      );
    case "pyqs":
      return (
        <svg
          viewBox="0 0 88 44"
          fill="none"
          className="h-9 w-18 shrink-0"
          aria-hidden="true"
        >
          <circle cx="44" cy="22" r="15" stroke={navy} strokeWidth="1.8" />
          <circle cx="44" cy="22" r="9" stroke={gold} strokeWidth="1.8" />
          <circle cx="44" cy="22" r="3.5" fill={gold} />
        </svg>
      );
    case "revision":
      return (
        <svg
          viewBox="0 0 88 44"
          fill="none"
          className="h-9 w-18 shrink-0"
          aria-hidden="true"
        >
          <path d="M 24 22 A 20 12 0 1 1 64 22" stroke={navy} strokeWidth="2" />
          <path
            d="M 64 22 A 20 12 0 1 1 24 22"
            stroke={gold}
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <circle cx="44" cy="22" r="4" fill={gold} />
        </svg>
      );
  }
}

/** Larger visual lab diagram in the active stage showcase */
export function FeaturedStageVisual({ kind }: { kind: MethodologyVisualKind }) {
  switch (kind) {
    case "concepts":
      return (
        <svg
          viewBox="0 0 320 132"
          fill="none"
          className="h-32 w-full"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="8"
            width="304"
            height="116"
            rx="14"
            fill="#FAF7EE"
            stroke="#E5D5A8"
          />
          <line
            x1="40"
            y1="98"
            x2="280"
            y2="98"
            stroke="#061E46"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
          <circle cx="96" cy="84" r="14" fill="#061E46" />
          <circle cx="96" cy="84" r="5" fill="#D99A18" />
          <line
            x1="110"
            y1="84"
            x2="226"
            y2="42"
            stroke="#D99A18"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <polygon points="226,42 212,41 218,53" fill="#D99A18" />
          <line
            x1="110"
            y1="84"
            x2="215"
            y2="84"
            stroke="#061E46"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <polygon points="215,84 204,79 204,89" fill="#061E46" />
          <text x="234" y="45" fill="#9A6B00" fontSize="11" fontWeight="700">
            F⃗
          </text>
          <text x="222" y="88" fill="#061E46" fontSize="11" fontWeight="700">
            v⃗
          </text>
        </svg>
      );

    case "theory":
      return (
        <svg
          viewBox="0 0 320 132"
          fill="none"
          className="h-32 w-full"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="8"
            width="304"
            height="116"
            rx="14"
            fill="#FAF7EE"
            stroke="#E5D5A8"
          />
          <rect
            x="28"
            y="24"
            width="122"
            height="84"
            rx="10"
            fill="#FFFFFF"
            stroke="#061E46"
            strokeOpacity="0.25"
          />
          <text x="40" y="44" fill="#061E46" fontSize="10" fontWeight="800">
            NCERT CORE
          </text>
          <line
            x1="40"
            y1="56"
            x2="132"
            y2="56"
            stroke="#061E46"
            strokeOpacity="0.3"
            strokeWidth="2"
          />
          <line
            x1="40"
            y1="68"
            x2="118"
            y2="68"
            stroke="#061E46"
            strokeOpacity="0.2"
            strokeWidth="2"
          />
          <line
            x1="40"
            y1="80"
            x2="126"
            y2="80"
            stroke="#D99A18"
            strokeWidth="2.5"
          />
          <line
            x1="154"
            y1="66"
            x2="168"
            y2="66"
            stroke="#D99A18"
            strokeWidth="2.5"
          />
          <rect x="172" y="24" width="120" height="84" rx="10" fill="#061E46" />
          <text x="184" y="44" fill="#F3C34E" fontSize="10" fontWeight="800">
            CONCEPT DEPTH
          </text>
          <path
            d="M 184 82 Q 212 48, 232 74 T 278 58"
            stroke="#D99A18"
            strokeWidth="2.4"
            fill="none"
          />
        </svg>
      );

    case "formulae":
      return (
        <svg
          viewBox="0 0 320 132"
          fill="none"
          className="h-32 w-full"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="8"
            width="304"
            height="116"
            rx="14"
            fill="#FAF7EE"
            stroke="#E5D5A8"
          />
          <line
            x1="28"
            y1="66"
            x2="292"
            y2="66"
            stroke="#061E46"
            strokeOpacity="0.2"
            strokeDasharray="4 4"
          />
          <path
            d="M 28 66 C 72 16, 114 116, 160 66 C 206 16, 248 116, 292 66"
            stroke="#061E46"
            strokeWidth="2.5"
            fill="none"
          />
          <circle cx="93" cy="39" r="5" fill="#D99A18" />
          <circle cx="227" cy="93" r="5" fill="#D99A18" />
          <rect x="108" y="18" width="104" height="22" rx="6" fill="#061E46" />
          <text
            x="160"
            y="33"
            textAnchor="middle"
            fill="#F3C34E"
            fontSize="11"
            fontWeight="700"
            fontStyle="italic"
          >
            y = A sin(kx − ωt)
          </text>
        </svg>
      );

    case "illustrative":
      return (
        <svg
          viewBox="0 0 320 132"
          fill="none"
          className="h-32 w-full"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="8"
            width="304"
            height="116"
            rx="14"
            fill="#FAF7EE"
            stroke="#E5D5A8"
          />
          <polygon
            points="36,104 176,104 176,34"
            fill="#FFFFFF"
            stroke="#061E46"
            strokeWidth="2"
          />
          <rect
            x="92"
            y="54"
            width="26"
            height="18"
            rx="3"
            transform="rotate(-26 92 54)"
            fill="#D99A18"
          />
          <line
            x1="200"
            y1="36"
            x2="292"
            y2="36"
            stroke="#061E46"
            strokeWidth="2"
          />
          <line
            x1="200"
            y1="56"
            x2="274"
            y2="56"
            stroke="#D99A18"
            strokeWidth="2"
          />
          <line
            x1="200"
            y1="76"
            x2="286"
            y2="76"
            stroke="#061E46"
            strokeOpacity="0.5"
            strokeWidth="2"
          />
          <text x="100" y="120" fill="#061E46" fontSize="10" fontWeight="800">
            1. Sketch → 2. Law → 3. Solve
          </text>
        </svg>
      );

    case "practice":
      return (
        <svg
          viewBox="0 0 320 132"
          fill="none"
          className="h-32 w-full"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="8"
            width="304"
            height="116"
            rx="14"
            fill="#FAF7EE"
            stroke="#E5D5A8"
          />
          <rect
            x="44"
            y="76"
            width="64"
            height="32"
            rx="6"
            fill="#FFFFFF"
            stroke="#061E46"
            strokeWidth="1.5"
          />
          <text
            x="76"
            y="96"
            textAnchor="middle"
            fill="#061E46"
            fontSize="10"
            fontWeight="800"
          >
            LEVEL 1
          </text>
          <rect x="128" y="54" width="64" height="54" rx="6" fill="#061E46" />
          <text
            x="160"
            y="85"
            textAnchor="middle"
            fill="#F3C34E"
            fontSize="10"
            fontWeight="800"
          >
            LEVEL 2
          </text>
          <rect x="212" y="30" width="64" height="78" rx="6" fill="#D99A18" />
          <text
            x="244"
            y="73"
            textAnchor="middle"
            fill="#061E46"
            fontSize="10"
            fontWeight="900"
          >
            LEVEL 3
          </text>
        </svg>
      );

    case "pyqs":
      return (
        <svg
          viewBox="0 0 320 132"
          fill="none"
          className="h-40 w-full"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="8"
            width="304"
            height="116"
            rx="14"
            fill="#FAF7EE"
            stroke="#E5D5A8"
          />
          <circle
            cx="58"
            cy="66"
            r="34"
            stroke="#061E46"
            strokeOpacity="0.25"
            strokeWidth="2"
          />
          <circle cx="58" cy="66" r="22" stroke="#061E46" strokeWidth="2" />
          <circle cx="58" cy="66" r="11" stroke="#D99A18" strokeWidth="2.5" />
          <circle cx="58" cy="66" r="4.5" fill="#D99A18" />
          <text x="108" y="48" fill="#061E46" fontSize="11" fontWeight="800">
            NEET · JEE MAIN · ADVANCED
          </text>
          <text x="108" y="67" fill="#9A6B00" fontSize="9.8" fontWeight="700">
            Real exam patterns &amp; time accuracy
          </text>
          <rect
            x="108"
            y="80"
            width="184"
            height="8"
            rx="4"
            fill="#061E46"
            fillOpacity="0.12"
          />
          <rect x="108" y="80" width="148" height="8" rx="4" fill="#D99A18" />
        </svg>
      );

    case "revision":
      return (
        <svg
          viewBox="0 0 320 132"
          fill="none"
          className="h-32 w-full"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="8"
            width="304"
            height="116"
            rx="14"
            fill="#FAF7EE"
            stroke="#E5D5A8"
          />
          <ellipse
            cx="160"
            cy="66"
            rx="92"
            ry="34"
            stroke="#061E46"
            strokeWidth="2.2"
          />
          <ellipse
            cx="160"
            cy="66"
            rx="64"
            ry="22"
            stroke="#D99A18"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <circle cx="160" cy="66" r="10" fill="#061E46" />
          <circle cx="160" cy="66" r="4" fill="#D99A18" />
        </svg>
      );
  }
}
