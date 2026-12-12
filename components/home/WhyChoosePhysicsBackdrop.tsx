export function WhyChoosePhysicsBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Subtle Academic Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]" />

      {/* Soft Ambient Brand Glows */}
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(217,154,24,0.11),transparent_70%)] sm:h-96 sm:w-96" />
      <div className="absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(6,30,70,0.06),transparent_70%)] sm:h-96 sm:w-96" />

      {/* Outer Margin Line-Art Watermarks (2xl+ only, outside container bounds) */}
      <svg
        viewBox="0 0 180 120"
        fill="none"
        className="absolute left-6 top-24 hidden w-36 text-navy opacity-[0.08] 2xl:block"
      >
        <circle cx="90" cy="60" r="6" fill="#D99A18" />
        <ellipse
          cx="90"
          cy="60"
          rx="68"
          ry="24"
          transform="rotate(-24 90 60)"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <ellipse
          cx="90"
          cy="60"
          rx="68"
          ry="24"
          transform="rotate(28 90 60)"
          stroke="#D99A18"
          strokeWidth="1.6"
        />
      </svg>

      <svg
        viewBox="0 0 180 104"
        fill="none"
        className="absolute bottom-24 right-6 hidden w-36 text-navy opacity-[0.08] 2xl:block"
      >
        <polygon
          points="92,18 52,88 132,88"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <line
          x1="14"
          y1="62"
          x2="70"
          y2="54"
          stroke="#D99A18"
          strokeWidth="2"
        />
        <line
          x1="112"
          y1="54"
          x2="166"
          y2="42"
          stroke="#D99A18"
          strokeWidth="1.8"
        />
        <line
          x1="116"
          y1="66"
          x2="166"
          y2="78"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}
