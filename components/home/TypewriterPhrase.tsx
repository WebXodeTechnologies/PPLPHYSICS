"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TypewriterPhraseProps {
  phrases: readonly string[];
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseMs?: number;
  startDelayMs?: number;
  className?: string;
}

export function TypewriterPhrase({
  phrases,
  typingSpeedMs = 75,
  deletingSpeedMs = 45,
  pauseMs = 2000,
  startDelayMs = 1200,
  className,
}: TypewriterPhraseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hasStarted, setHasStarted] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(phrases[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || phrases.length <= 1) return;
    const startTimer = setTimeout(() => setHasStarted(true), startDelayMs);
    return () => clearTimeout(startTimer);
  }, [prefersReducedMotion, phrases.length, startDelayMs]);

  useEffect(() => {
    if (!hasStarted || prefersReducedMotion || phrases.length <= 1) return;

    const currentPhrase = phrases[phraseIndex] ?? "";

    if (!isDeleting && charCount < currentPhrase.length) {
      const timer = setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, typingSpeedMs);
      return () => clearTimeout(timer);
    }

    if (!isDeleting && charCount === currentPhrase.length) {
      const pauseTimer = setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && charCount > 0) {
      const deleteTimer = setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, deletingSpeedMs);
      return () => clearTimeout(deleteTimer);
    }

    if (isDeleting && charCount === 0) {
      const nextPhraseTimer = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, deletingSpeedMs);
      return () => clearTimeout(nextPhraseTimer);
    }
  }, [
    charCount,
    deletingSpeedMs,
    hasStarted,
    isDeleting,
    pauseMs,
    phraseIndex,
    phrases,
    prefersReducedMotion,
    typingSpeedMs,
  ]);

  const activeText = prefersReducedMotion
    ? (phrases[0] ?? "")
    : (phrases[phraseIndex] ?? "").slice(0, charCount);

  return (
    <span className={className}>
      <span className="text-navy">{activeText}</span>
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          className="ml-1 inline-block h-[0.85em] w-0.75 translate-y-[0.06em] rounded-full bg-gold align-baseline"
        />
      )}
    </span>
  );
}
