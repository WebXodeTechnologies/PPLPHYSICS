"use client";

import type { KeyboardEvent } from "react";
import { motion, useReducedMotion, type MotionValue } from "framer-motion";
import { METHODOLOGY_STEPS } from "./methodology-data";
import { MiniStepDiagram } from "./MethodologyVisuals";

interface MethodologyStaircaseProps {
  readonly activeIndex: number;
  readonly onSelect: (index: number) => void;
  readonly progress?: MotionValue<number>;
}

export function MethodologyStaircase({
  activeIndex,
  onSelect,
}: MethodologyStaircaseProps) {
  const prefersReducedMotion = useReducedMotion();

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, idx: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(idx);
    }
  };

  const progressPercent = ((activeIndex + 1) / METHODOLOGY_STEPS.length) * 100;

  return (
    <div className="relative pl-10 sm:pl-12">
      {/* Crisp Precision Axis Track */}
      <div
        aria-hidden="true"
        className="absolute bottom-5 left-3.5 top-5 w-0.5 -translate-x-1/2 bg-black/12 sm:left-4.5"
      />

      {/* Active Gold-to-Navy Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-3.5 top-5 w-0.75 -translate-x-1/2 overflow-hidden rounded-full sm:left-4.5"
      >
        <motion.div
          initial={false}
          animate={{ height: `${progressPercent}%` }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 220, damping: 26 }
          }
          className="w-full rounded-full bg-linear-to-b from-gold via-[#D99A18] to-navy"
        />
      </div>

      <ol
        aria-label="Seven-step Physics teaching progression"
        className="space-y-3"
      >
        {METHODOLOGY_STEPS.map((item, idx) => {
          const isSelected = activeIndex === idx;
          const isCompleted = idx < activeIndex;
          const StepIcon = item.icon;

          return (
            <li key={item.step} className="relative">
              {/* Crisp Geometric L-Bracket Connector */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -left-6.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-bl-md border-b-2 border-l-2 transition-colors duration-200 sm:-left-7.5 sm:h-4 sm:w-4 ${
                  isSelected
                    ? "border-navy"
                    : isCompleted
                      ? "border-gold"
                      : "border-black/20"
                }`}
              />

              {/* Active Beacon Dot on Axis */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -left-7 top-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200 sm:-left-8 ${
                  isSelected
                    ? "scale-125 bg-gold ring-4 ring-navy/20"
                    : isCompleted
                      ? "bg-gold"
                      : "bg-white ring-2 ring-black/25"
                }`}
              />

              <div
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => onSelect(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`group relative flex cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-2xl border p-3.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:gap-4 sm:p-4 ${
                  isSelected
                    ? "border-gold bg-linear-to-r from-navy via-[#0A295E] to-[#061E46] text-white shadow-[0_14px_32px_-12px_rgba(6,30,70,0.45)]"
                    : "border-black/12 bg-white text-black hover:border-gold/70 hover:bg-[#FFFDF7]"
                }`}
              >
                {/* Sliding Left Gold Accent Indicator */}
                {isSelected && (
                  <motion.span
                    layoutId="methodologyStepIndicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-1.5 bg-gold"
                  />
                )}

                <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black transition-colors duration-200 sm:h-10 sm:w-10 sm:text-sm ${
                      isSelected
                        ? "bg-gold text-black shadow-xs"
                        : isCompleted
                          ? "bg-navy/90 text-gold"
                          : "bg-navy text-white"
                    }`}
                  >
                    {item.step}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <StepIcon
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? "text-gold" : "text-navy"
                        }`}
                        aria-hidden="true"
                      />
                      <h3
                        className={`truncate text-sm font-extrabold tracking-tight sm:text-base ${
                          isSelected ? "text-white" : "text-black"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className={`mt-0.5 truncate text-xs font-semibold ${
                        isSelected ? "text-gold" : "text-[#9A6B00]"
                      }`}
                    >
                      {item.tag}
                    </p>
                  </div>
                </div>

                <MiniStepDiagram kind={item.visualKind} inverted={isSelected} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
