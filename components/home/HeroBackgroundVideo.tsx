"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface HeroBackgroundVideoProps {
  src: string;
}

const HIGH_FETCH_PRIORITY = { fetchPriority: "high" } as const;

export function HeroBackgroundVideo({ src }: HeroBackgroundVideoProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(true);
  const [dataSaver, setDataSaver] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (nav.connection?.saveData) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDataSaver(true);
    }

    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const showVideo = !prefersReducedMotion && isDesktop && !dataSaver;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-linear-to-br from-[#F8FAFC] via-white to-[#FFFDF6]"
    >
      {showVideo && (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          {...HIGH_FETCH_PRIORITY}
          className="h-full w-full object-cover opacity-25 transition-opacity duration-500"
        />
      )}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_20%,rgba(217,154,24,0.18),transparent_48%),radial-gradient(circle_at_15%_85%,rgba(6,30,70,0.1),transparent_52%)]" />
    </div>
  );
}
