"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AboutLiveBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Warm Paper & Subtle Navy/Gold Gradient Field */}
      <div className="absolute inset-0 bg-linear-to-b from-[#FAF7EE] via-[#FFFDF7] to-white" />

      {/* Top-Left Live Gold Ambient Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 30, -12, 0],
                y: [0, 20, 8, 0],
                scale: [1, 1.07, 0.97, 1],
              }
        }
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold/16 blur-3xl will-change-transform sm:h-96 sm:w-96"
      />

      {/* Right-Side Soft Navy Depth Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -24, 14, 0],
                y: [0, -22, 10, 0],
              }
        }
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -right-24 h-80 w-80 rounded-full bg-navy/8 blur-3xl will-change-transform sm:h-96 sm:w-96"
      />

      {/* Subtle Rotating Physics Orbital Ring (Top Right) */}
      <motion.svg
        viewBox="0 0 260 260"
        fill="none"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="absolute -top-16 right-8 h-64 w-64 text-navy/5.5 will-change-transform"
      >
        <circle
          cx="130"
          cy="130"
          r="105"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <ellipse
          cx="130"
          cy="130"
          rx="118"
          ry="44"
          transform="rotate(-24 130 130)"
          stroke="#D99A18"
          strokeWidth="1.4"
        />
        <circle cx="222" cy="88" r="4" fill="#D99A18" />
      </motion.svg>

      {/* Light Paper Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]" />
    </div>
  );
}
