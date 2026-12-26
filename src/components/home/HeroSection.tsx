"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Camera,
  Compass,
  Film,
  Layers,
  UserRound,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MaskedLine } from "@/components/MotionPrimitives";
import { Magnetic } from "@/components/effects/Magnetic";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  const gridShiftX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const gridShiftY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const glowShiftX = useTransform(smoothX, [-0.5, 0.5], [-40, 40]);
  const glowShiftY = useTransform(smoothY, [-0.5, 0.5], [-30, 30]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden pt-24 pb-10 md:pt-28 md:pb-14 border-b border-[#F4F1EA]/10"
    >
      <motion.div
        style={prefersReduced ? undefined : { x: gridShiftX, y: gridShiftY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 bg-blueprint-grid opacity-80"
      />
      <motion.div
        style={prefersReduced ? undefined : { x: glowShiftX, y: glowShiftY }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-[#E85D3F]/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-6%] h-[360px] w-[360px] rounded-full bg-[#62C5D8]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-10">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F1EA]/12 pb-4"
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#E85D3F] animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F4F1EA]">
              {PROFILE.name}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A19C92]">
            <span>Yogyakarta, Indonesia</span>
          </div>
        </motion.div>

        {/* Main Hero Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto py-2">
          {/* Headline & Bio */}
          <div className="lg:col-span-7 xl:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E85D3F] mb-4">
              01 — About Me
            </p>
            <h1 className="font-display text-[clamp(2.35rem,5.2vw,4.9rem)] font-bold tracking-[-0.04em] leading-[1.0] text-[#F4F1EA]">
              <MaskedLine delay={0.05}>Building clear</MaskedLine>
              <MaskedLine delay={0.14}>
                software{" "}
                <span className="font-serif italic font-normal text-[#62C5D8] tracking-[-0.01em] pr-2">
                  systems.
                </span>
              </MaskedLine>
              <MaskedLine delay={0.23}>Editing stories</MaskedLine>
              <MaskedLine delay={0.32}>
                that{" "}
                <span className="font-serif italic font-normal text-[#E85D3F] underline decoration-[#E85D3F]/60 decoration-2 underline-offset-[8px]">
                  move.
                </span>
              </MaskedLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base md:text-[17px] text-[#B6B1A7] leading-relaxed"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <Magnetic strength={0.26}>
                <a
                  href="#projects"
                  data-cursor="EXPLORE"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#F4F1EA] px-6 py-3.5 text-sm font-semibold text-[#0A0A0C] transition-all duration-300 hover:bg-[#E85D3F] hover:text-[#0A0A0C]"
                >
                  <span>See My Work</span>
                  <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.24}>
                <a
                  href="#contact"
                  data-cursor="HELLO"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#F4F1EA]/25 px-6 py-3.5 text-sm font-medium text-[#F4F1EA] transition-all duration-300 hover:border-[#F4F1EA] hover:bg-[#F4F1EA]/5"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right Column: Profile Portrait Placeholder + Practice Index */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 xl:col-span-4 space-y-4"
          >
            {/* Profile Picture Placeholder Card */}
            <SpotlightCard
              spotlightColor="rgba(232, 93, 63, 0.14)"
              className="rounded-2xl border border-[#F4F1EA]/15 bg-[#111115]/92 backdrop-blur-xl p-4"
            >
              <div className="flex items-center gap-4">
                <div
                  data-profile-placeholder={!PROFILE.avatarSrc ? "true" : "false"}
                  className="relative h-24 w-24 shrink-0 rounded-2xl border border-dashed border-[#F4F1EA]/28 bg-gradient-to-br from-[#191920] to-[#0D0D11] overflow-hidden flex flex-col items-center justify-center text-center"
                >
                  {PROFILE.avatarSrc ? (
                    <img
                      src={PROFILE.avatarSrc}
                      alt={PROFILE.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <UserRound className="w-8 h-8 text-[#A19C92]/75" />
                      <span className="mt-1 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#69655E]">
                        <Camera className="w-2.5 h-2.5" />
                        Photo
                      </span>
                    </>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#111115]"
                  />
                </div>

                <div className="min-w-0">
                  <span className="inline-block rounded-full border border-emerald-400/35 bg-emerald-400/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                    Open to Collaborate
                  </span>
                  <p className="font-display text-lg font-semibold text-[#F4F1EA] mt-1.5 truncate">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-[#A19C92] mt-0.5 leading-snug">
                    PM &amp; System Analyst · Motion Editor (RayquazaMV)
                  </p>
                </div>
              </div>
            </SpotlightCard>

            {/* Practice Index Card */}
            <SpotlightCard
              spotlightColor="rgba(98, 197, 216, 0.14)"
              className="rounded-2xl border border-[#F4F1EA]/14 bg-[#111115]/90 backdrop-blur-xl p-5 sm:p-6"
            >
              <div className="flex items-center justify-between pb-3.5 border-b border-[#F4F1EA]/10">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19C92]">
                  What I Do
                </span>
                <span className="font-mono text-[11px] text-[#E85D3F]">
                  2 Main · 1 Supporting
                </span>
              </div>

              <div className="divide-y divide-[#F4F1EA]/10">
                <Link
                  href="/projects/it"
                  className="group py-3.5 flex items-start justify-between gap-3 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#62C5D8]/35 bg-[#62C5D8]/12 text-[#62C5D8] transition-transform duration-300 group-hover:scale-110">
                      <Compass className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#F4F1EA] group-hover:text-[#62C5D8] transition-colors">
                        System Analysis &amp; Project Management
                      </p>
                      <p className="text-xs text-[#A19C92] mt-0.5">
                        QUICK Traktor · 7 real software projects
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#69655E] group-hover:text-[#62C5D8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                </Link>

                <Link
                  href="/projects/motion"
                  className="group py-3.5 flex items-start justify-between gap-3 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E85D3F]/35 bg-[#E85D3F]/12 text-[#E85D3F] transition-transform duration-300 group-hover:scale-110">
                      <Film className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#F4F1EA] group-hover:text-[#E85D3F] transition-colors">
                        Motion Design &amp; Video Editing
                      </p>
                      <p className="text-xs text-[#A19C92] mt-0.5">
                        RayquazaMV · 50+ videos · 10M+ views
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#69655E] group-hover:text-[#E85D3F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                </Link>

                <Link
                  href="/projects/uiux"
                  className="group pt-3.5 flex items-start justify-between gap-3 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F4F1EA]/15 bg-[#F4F1EA]/5 text-[#A19C92] transition-transform duration-300 group-hover:scale-110">
                      <Layers className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[#D6D2C9] group-hover:text-[#F4F1EA] transition-colors">
                        UI/UX Design
                      </p>
                      <p className="text-xs text-[#69655E] mt-0.5">
                        Supporting work · 7 Behance projects
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#69655E] group-hover:text-[#F4F1EA] transition-all shrink-0 mt-1" />
                </Link>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Bottom Anchor Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="pt-5 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#69655E]"
        >
          <span>B.Eng Information Technology · UGM (GPA 3.52 · Cum Laude)</span>
          <a
            href="#experience"
            className="inline-flex items-center gap-2 text-[#A19C92] hover:text-[#E85D3F] transition-colors"
          >
            <span>Scroll Down</span>
            <span className="inline-block h-px w-6 bg-current" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
