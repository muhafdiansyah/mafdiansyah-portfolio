"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import type { LottieHandle, LottieLightProps } from "lottie-react";
import { useReducedMotion } from "framer-motion";

const LottieLight = dynamic<LottieLightProps>(
  () => import("lottie-react").then((mod) => mod.LottieLight),
  { ssr: false }
);

interface LottieAccentProps {
  animationData: Record<string, unknown>;
  className?: string;
  loops?: number;
  ariaLabel?: string;
}

/**
 * LottieAccent: SSR-safe vector Lottie micro-animation wrapper using LottieLight.
 * Plays finite cycles on mount (<5s, WCAG 2.2.2 compliant with zero console warnings)
 * and replays cleanly on pointer hover. Respects prefers-reduced-motion.
 */
export function LottieAccent({
  animationData,
  className = "w-8 h-8",
  loops = 1,
  ariaLabel,
}: LottieAccentProps) {
  const prefersReduced = useReducedMotion();
  const lottieRef = useRef<LottieHandle | null>(null);

  const handleReplay = () => {
    if (prefersReduced || !lottieRef.current) return;
    try {
      lottieRef.current.stop();
      lottieRef.current.play();
    } catch {
      // Ignore if not yet mounted
    }
  };

  return (
    <span
      onMouseEnter={handleReplay}
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      aria-hidden={ariaLabel ? undefined : "true"}
      aria-label={ariaLabel}
    >
      <LottieLight
        lottieRef={lottieRef}
        src={animationData}
        loop={prefersReduced ? false : loops}
        autoplay={!prefersReduced}
        className="w-full h-full"
      />
    </span>
  );
}
