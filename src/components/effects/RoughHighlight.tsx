"use client";

import React, { useEffect, useRef } from "react";
import { annotate } from "rough-notation";
import { useReducedMotion } from "framer-motion";

type NotationType =
  | "underline"
  | "box"
  | "circle"
  | "highlight"
  | "strike-through"
  | "crossed-off"
  | "bracket";

interface RoughHighlightProps {
  children: React.ReactNode;
  type?: NotationType;
  color?: string;
  strokeWidth?: number;
  padding?: number | [number, number] | [number, number, number, number];
  animationDuration?: number;
  delay?: number;
  multiline?: boolean;
  brackets?: ("left" | "right" | "top" | "bottom")[];
  className?: string;
}

/**
 * RoughHighlight: drift-free Rough Notation wrapper.
 * Wraps the target span inside a `relative inline-block` container so that
 * Rough Notation's injected `<svg>` always shares the exact (0, 0) coordinate
 * origin of the highlighted text, even across scroll reveals or accordions.
 */
export function RoughHighlight({
  children,
  type = "underline",
  color = "#E85D3F",
  strokeWidth = 2,
  padding = 2,
  animationDuration = 680,
  delay = 220,
  multiline = false,
  brackets,
  className = "",
}: RoughHighlightProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let shown = false;

    const annotation = annotate(el, {
      type,
      color,
      strokeWidth,
      padding,
      animationDuration,
      multiline,
      brackets,
      animate: !prefersReduced,
      iterations: 2,
    });

    const triggerShow = () => {
      if (shown || cancelled) return;
      shown = true;

      const draw = () => {
        if (cancelled) return;
        requestAnimationFrame(() => {
          if (!cancelled) annotation.show();
        });
      };

      const readyPromise =
        typeof document !== "undefined" && "fonts" in document
          ? document.fonts.ready
          : Promise.resolve();

      readyPromise.then(() => {
        if (cancelled) return;
        if (prefersReduced) {
          draw();
        } else {
          timer = setTimeout(draw, delay);
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            triggerShow();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (timer) clearTimeout(timer);
      annotation.remove();
    };
  }, [
    type,
    color,
    strokeWidth,
    padding,
    animationDuration,
    delay,
    multiline,
    brackets,
    prefersReduced,
  ]);

  return (
    <span className="relative inline-block align-baseline">
      <span ref={ref} className={`relative z-10 inline-block ${className}`}>
        {children}
      </span>
    </span>
  );
}
