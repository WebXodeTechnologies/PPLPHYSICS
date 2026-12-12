"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface HeroBackgroundVideoProps {
  src: string;
}

export function HeroBackgroundVideo({ src }: HeroBackgroundVideoProps) {
  const prefersReducedMotion = useReducedMotion();
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (window.innerWidth < 768) return;

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (nav.connection?.saveData) return;

    const timer = setTimeout(() => setShouldLoadVideo(true), 600);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-linear-to-br from-[#F8FAFC] via-white to-[#FFFDF6]"
    >
      {shouldLoadVideo && !prefersReducedMotion && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover opacity-25 transition-opacity duration-500"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_20%,rgba(217,154,24,0.18),transparent_48%),radial-gradient(circle_at_15%_85%,rgba(6,30,70,0.1),transparent_52%)]" />
    </div>
  );
}
