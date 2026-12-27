"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * VantaPortfolioBackground: ultra-smooth Vanta.js FOG atmosphere for the
 * 04. Portfolios centerpiece, matched to the unified #0A0A0B ground with
 * tall top/bottom feather masks so transitions between sections are seamless.
 */
export function VantaPortfolioBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !containerRef.current) return;

    let effect: { destroy: () => void } | null = null;
    let cancelled = false;

    const initVanta = async () => {
      try {
        const THREE = await import("three");
        const fogModule = await import("vanta/dist/vanta.fog.min");
        const FOG = fogModule.default;

        if (cancelled || !containerRef.current || typeof FOG !== "function") {
          return;
        }

        effect = FOG({
          el: containerRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          highlightColor: 0x9e3b27, // Soft ember studio haze
          midtoneColor: 0x0e252d, // Deep cyan undertone
          lowlightColor: 0x0a0a0b, // Exact unified page ground
          baseColor: 0x0a0a0b, // Exact unified page ground
          blurFactor: 0.8,
          speed: 0.65,
          zoom: 0.78,
        });
      } catch {
        // Fallback cleanly to unified #0A0A0B ground
      }
    };

    initVanta();

    return () => {
      cancelled = true;
      if (effect && typeof effect.destroy === "function") {
        effect.destroy();
      }
    };
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div
        ref={containerRef}
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
        }}
        className="absolute inset-0 h-full w-full opacity-55 blur-[3px] scale-105"
      />
      {/* Tall top & bottom feather masks dissolving Vanta invisibly into #0A0A0B */}
      <div className="absolute inset-x-0 top-0 h-56 sm:h-72 bg-gradient-to-b from-[#0A0A0B] via-[#0A0A0B]/75 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 sm:h-72 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/75 to-transparent" />
    </div>
  );
}
