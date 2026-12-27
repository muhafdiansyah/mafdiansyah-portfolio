"use client";

import React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { RichText } from "@/components/RichText";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function FadeUp({
  children,
  delay = 0,
  y = 26,
  className = "",
  ...rest
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y, filter: "blur(8px)" }
      }
      whileInView={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.68, delay, ease: EDITORIAL_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface MaskedLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function MaskedLine({ children, delay = 0, className = "" }: MaskedLineProps) {
  const prefersReduced = useReducedMotion();

  return (
    <span className={`block overflow-hidden pb-2 -mb-2 ${className}`}>
      <motion.span
        className="block"
        initial={
          prefersReduced
            ? { opacity: 1, y: "0%" }
            : { opacity: 0, y: "105%", filter: "blur(6px)" }
        }
        animate={
          prefersReduced
            ? { opacity: 1, y: "0%" }
            : { opacity: 1, y: "0%", filter: "blur(0px)" }
        }
        transition={{ duration: 0.82, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  tone?: "dark" | "light";
  rightSlot?: React.ReactNode;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  tone = "dark",
  rightSlot,
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div
      className={`border-b pb-8 md:pb-10 ${
        isLight ? "border-[#121215]/12" : "border-[#F4F1EA]/12"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#E85D3F] tabular-nums">
            {index}
          </span>
          <span
            className={`h-px w-8 ${
              isLight ? "bg-[#121215]/20" : "bg-[#F4F1EA]/20"
            }`}
          />
          <span
            className={`font-mono text-xs ${
              isLight ? "text-[#5A564E]" : "text-[#A39E95]"
            }`}
          >
            {eyebrow}
          </span>
        </div>
        {rightSlot}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-8">
          <h2
            className={`font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] ${
              isLight ? "text-[#121215]" : "text-[#F4F1EA]"
            }`}
          >
            {title}
          </h2>
        </div>
        {description && (
          <div className="lg:col-span-4">
            <p
              className={`text-sm md:text-[15px] leading-relaxed ${
                isLight ? "text-[#5A564E]" : "text-[#A19C92]"
              }`}
            >
              <RichText text={description} tone={tone} />
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
