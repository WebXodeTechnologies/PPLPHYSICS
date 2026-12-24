import { Globe2, Radio, Sparkles } from "lucide-react";

const HUB_NODES = [
  { id: "india-hub", x: 355, y: 142, label: "PPL Physics Hub", primary: true },
  { id: "north-in", x: 344, y: 120, label: "Delhi NCR", primary: false },
  { id: "west-in", x: 338, y: 140, label: "Mumbai / Pune", primary: false },
  { id: "gulf", x: 295, y: 136, label: "UAE / Gulf", primary: false },
  { id: "europe", x: 245, y: 92, label: "London", primary: false },
  { id: "us-east", x: 140, y: 108, label: "New York", primary: false },
  { id: "singapore", x: 398, y: 168, label: "Singapore", primary: false },
  { id: "australia", x: 432, y: 215, label: "Sydney", primary: false },
] as const;

const FLIGHT_ARCS = [
  { id: "arc-1", d: "M 355 142 Q 346 126 344 120", delay: "0s" },
  { id: "arc-2", d: "M 355 142 Q 325 122 295 136", delay: "0.4s" },
  { id: "arc-3", d: "M 355 142 Q 298 88 245 92", delay: "0.8s" },
  { id: "arc-4", d: "M 355 142 Q 248 64 140 108", delay: "1.2s" },
  { id: "arc-5", d: "M 355 142 Q 380 148 398 168", delay: "0.6s" },
  { id: "arc-6", d: "M 355 142 Q 406 168 432 215", delay: "1.0s" },
] as const;

export function WorldDotMapAnimation() {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-gold/40 bg-linear-to-br from-[#041533] via-navy to-[#0B2D66] p-6 text-white shadow-xl sm:p-8">
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#1C56B8]/25 blur-3xl"
      />

      {/* Top Status Header */}
      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/8 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-gold">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            <span>Live Admissions &amp; Mentorship</span>
          </span>

          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white/80">
            <Globe2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Online &amp; Offline Tracks</span>
          </span>
        </div>

        <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl">
          Connecting Concepts to{" "}
          <span className="text-[#F6C852]">
            Ranks Across India &amp; Beyond
          </span>
        </h2>

        <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
          Whether you join our Offline Classroom batches or attend Live Online
          interactive sessions from anywhere, every student gets direct Physics
          mentorship.
        </p>
      </div>

      {/* Animated Connecting-Dots World Map SVG */}
      <div className="relative z-10 my-6 overflow-hidden rounded-2xl border border-white/12 bg-[#031028]/80 p-3 sm:p-4">
        <svg
          viewBox="0 0 520 260"
          role="img"
          aria-label="Animated dotted world map connecting PPL Physics to online and offline students"
          className="h-auto w-full select-none"
        >
          <defs>
            {/* Repeating Dot Pattern for Continents */}
            <pattern
              id="world-dot-grid"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="2"
                cy="2"
                r="1.25"
                fill="#93B4EB"
                fillOpacity="0.42"
              />
            </pattern>

            {/* Glowing Gold Gradient for Connection Arcs */}
            <linearGradient
              id="gold-arc-grad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#F6C852" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#F6C852" stopOpacity="1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
            </linearGradient>

            {/* Stylized Continent Masks Filled with Dot Pattern */}
            <clipPath id="continents-clip">
              {/* North America */}
              <path d="M55,58 L138,48 L175,78 L160,118 L128,136 L105,122 L76,96 Z" />
              {/* South America */}
              <path d="M148,148 L184,158 L196,192 L174,236 L154,232 L144,186 Z" />
              {/* Europe */}
              <path d="M225,56 L282,48 L298,82 L272,102 L232,98 L222,78 Z" />
              {/* Africa */}
              <path d="M228,112 L278,112 L298,148 L280,206 L254,212 L236,166 L220,136 Z" />
              {/* Asia + India */}
              <path d="M294,54 L434,50 L466,92 L442,138 L398,154 L366,144 L355,162 L342,142 L302,132 L288,92 Z" />
              {/* Southeast Asia & Australia */}
              <path d="M394,162 L422,166 L416,182 L390,178 Z" />
              <path d="M404,192 L456,190 L466,222 L434,236 L402,220 Z" />
            </clipPath>
          </defs>

          {/* Subtle Latitude/Longitude Reference Lines */}
          <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="0.75">
            <line x1="16" y1="65" x2="504" y2="65" strokeDasharray="3 4" />
            <line x1="16" y1="130" x2="504" y2="130" strokeDasharray="3 4" />
            <line x1="16" y1="195" x2="504" y2="195" strokeDasharray="3 4" />
            <line x1="130" y1="18" x2="130" y2="242" strokeDasharray="3 4" />
            <line x1="260" y1="18" x2="260" y2="242" strokeDasharray="3 4" />
            <line x1="390" y1="18" x2="390" y2="242" strokeDasharray="3 4" />
          </g>

          {/* Dotted Continents */}
          <rect
            x="0"
            y="0"
            width="520"
            height="260"
            fill="url(#world-dot-grid)"
            clipPath="url(#continents-clip)"
          />

          {/* Base Faint Arcs */}
          <g
            fill="none"
            stroke="#F6C852"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          >
            {FLIGHT_ARCS.map((arc) => (
              <path key={`${arc.id}-base`} d={arc.d} />
            ))}
          </g>

          {/* Animated Travelling Signal Pulses Along Arcs */}
          <g
            fill="none"
            stroke="url(#gold-arc-grad)"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {FLIGHT_ARCS.map((arc) => (
              <path
                key={arc.id}
                d={arc.d}
                pathLength={100}
                strokeDasharray="24 76"
                className="animate-[ppl-arc-flow_3.2s_linear_infinite]"
                style={{ animationDelay: arc.delay }}
              />
            ))}
          </g>

          {/* Connected City / Student Nodes */}
          {HUB_NODES.map((node) => (
            <g key={node.id}>
              {node.primary ? (
                <>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="11"
                    fill="#F6C852"
                    fillOpacity="0.25"
                    className="animate-ping"
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="5"
                    fill="#F6C852"
                    stroke="#041533"
                    strokeWidth="1.5"
                  />
                  <rect
                    x={node.x - 42}
                    y={node.y - 23}
                    width="84"
                    height="15"
                    rx="7.5"
                    fill="#F6C852"
                  />
                  <text
                    x={node.x}
                    y={node.y - 13}
                    textAnchor="middle"
                    fill="#041533"
                    fontSize="7.5"
                    fontWeight="800"
                  >
                    PPL PHYSICS HUB
                  </text>
                </>
              ) : (
                <>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="5.5"
                    fill="#F6C852"
                    fillOpacity="0.22"
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="2.6"
                    fill="#FFFFFF"
                    stroke="#F6C852"
                    strokeWidth="1.2"
                  />
                </>
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Bottom Live Highlights */}
      <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/12 bg-white/6 p-3.5 transition-colors hover:border-gold/40">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#F6C852]">
            <Radio className="h-3.5 w-3.5" aria-hidden="true" />
            <span>NEET</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-white/90">
            Master Speed &amp; Accuracy
          </p>
        </div>

        <div className="rounded-2xl border border-white/12 bg-white/6 p-3.5 transition-colors hover:border-gold/40">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#F6C852]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>JEE Main</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-white/90">
            Think Deep. Rank High.
          </p>
        </div>

        <div className="rounded-2xl border border-white/12 bg-white/6 p-3.5 transition-colors hover:border-gold/40">
          <div className="text-xs font-extrabold text-[#F6C852]">
            Quick Support
          </div>
          <p className="mt-1 text-xs font-semibold text-white/90">
            Connect with Us
          </p>
        </div>
      </div>
    </div>
  );
}
