"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * CustomCursor — refined desktop-only precision dot + spring-damped outer halo
 * that adapts color on light/dark pages and displays contextual micro-labels
 * whenever hovering elements marked with `data-cursor="LABEL"`.
 */
export function CustomCursor() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const isLightPage = pathname?.startsWith("/projects/uiux");

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>("");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 280, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 280, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelHost = target.closest<HTMLElement>("[data-cursor]");
      const label = labelHost?.getAttribute("data-cursor") || "";
      setCursorLabel(label);

      const interactive = Boolean(
        label ||
          target.closest(
            'a, button, [role="button"], input, textarea, select, summary'
          )
      );
      setIsPointer(interactive);
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [prefersReduced, rawX, rawY]);

  useEffect(() => {
    setCursorLabel("");
    setIsPointer(false);
  }, [pathname]);

  if (!enabled) return null;

  const hasLabel = cursorLabel.length > 0;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Spring Outer Ring / Contextual Label Pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.88 : 1,
        }}
        transition={{ opacity: { duration: 0.18 }, scale: { duration: 0.12 } }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className={`flex items-center justify-center rounded-full transition-all duration-200 ease-out ${
            hasLabel
              ? "px-3.5 py-1.5 bg-[#E85D3F] text-[#0A0A0C] shadow-[0_8px_28px_rgba(232,93,63,0.45)]"
              : isPointer
                ? isLightPage
                  ? "h-11 w-11 border border-[#E85D3F] bg-[#E85D3F]/12"
                  : "h-11 w-11 border border-[#E85D3F] bg-[#E85D3F]/14"
                : isLightPage
                  ? "h-8 w-8 border border-[#121215]/35"
                  : "h-8 w-8 border border-[#F4F1EA]/35"
          }`}
        >
          {hasLabel && (
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap">
              {cursorLabel}
            </span>
          )}
        </div>
      </motion.div>

      {/* Precision Center Dot */}
      {!hasLabel && (
        <motion.div
          style={{ x: rawX, y: rawY }}
          animate={{
            opacity: visible ? 1 : 0,
            scale: isPointer ? 0.5 : 1,
          }}
          transition={{ duration: 0.12 }}
          className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full ${
            isPointer
              ? "bg-[#E85D3F]"
              : isLightPage
                ? "bg-[#121215]"
                : "bg-[#F4F1EA]"
          }`}
        />
      )}
    </div>
  );
}
