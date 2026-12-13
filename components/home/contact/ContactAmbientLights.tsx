"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ContactAmbientLights() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Crisp White & Warm Gold/Navy Gradient Wash */}
      <div className="absolute inset-0 bg-linear-to-br from-white via-[#FFFDF7] to-[#F5F7FB]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(217,154,24,0.12),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(6,30,70,0.08),transparent_48%)]" />

      {/* Top & Bottom Edge Gold Border Lights */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { x: ["-15%", "115%"] }}
        transition={{
          duration: 9,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
        className="absolute top-0 left-0 h-0.5 w-44 bg-linear-to-r from-transparent via-gold to-transparent opacity-80 sm:w-64"
      />

      <motion.div
        animate={prefersReducedMotion ? undefined : { x: ["115%", "-15%"] }}
        transition={{
          duration: 11,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
        className="absolute bottom-0 left-0 h-0.5 w-44 bg-linear-to-r from-transparent via-[#E5A924] to-transparent opacity-70 sm:w-64"
      />

      {/* Top-Left Moving Gold Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 36, -14, 0],
                y: [0, 24, 10, 0],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold/18 blur-3xl will-change-transform sm:h-88 sm:w-88"
      />

      {/* Top-Right Soft Gold Rim Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -28, 12, 0],
                y: [0, 32, -12, 0],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-20 right-6 h-60 w-60 rounded-full bg-[#F3C34E]/15 blur-3xl will-change-transform sm:h-72 sm:w-72"
      />

      {/* Bottom-Right Gold & Navy Accent Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -40, 16, 0],
                y: [0, -26, 8, 0],
                scale: [1, 1.06, 0.98, 1],
              }
        }
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-gold/16 blur-3xl will-change-transform sm:h-96 sm:w-96"
      />

      {/* Bottom-Left Subtle Navy Depth Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 26, -10, 0],
                y: [0, -20, 12, 0],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-20 left-12 h-64 w-64 rounded-full bg-navy/8 blur-3xl will-change-transform"
      />

      {/* Light Paper Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]" />
    </div>
  );
}
