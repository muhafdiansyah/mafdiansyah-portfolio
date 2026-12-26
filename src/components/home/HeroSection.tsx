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
  GraduationCap,
  Layers,
  MapPin,
  UserRound,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MaskedLine } from "@/components/MotionPrimitives";
import { Magnetic } from "@/components/effects/Magnetic";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { TiltCard } from "@/components/effects/TiltCard";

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
      {/* Interactive architectural grid & ambient glow */}
      <motion.div
        style={prefersReduced ? undefined : { x: gridShiftX, y: gridShiftY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 bg-blueprint-grid opacity-80"
      />
      <motion.div
        style={prefersReduced ? undefined : { x: glowShiftX, y: glowShiftY }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-[440px] w-[440px] rounded-full bg-[#E85D3F]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-6%] h-[360px] w-[360px] rounded-full bg-[#62C5D8]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-8">
        {/* Top Editorial Meta Strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F1EA]/12 pb-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E85D3F]">
              01 — Overview
            </span>
            <span className="hidden sm:inline text-[#F4F1EA]/25">/</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/12 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Open to Collaborate
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A19C92]">
            <MapPin className="w-3.5 h-3.5 text-[#E85D3F]" />
            <span>{PROFILE.location}</span>
          </div>
        </motion.div>

        {/* Main Hero Spread: Monumental Name (Left) + Dedicated Portrait Frame (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center my-auto py-2">
          {/* Left Column: Name as Hero Highlight */}
          <div className="lg:col-span-7 xl:col-span-8">
            {/* Creative Alias Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 flex flex-wrap items-center gap-2.5"
            >
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A19C92]">
                Personal Portfolio
              </span>
              <span className="rounded-full border border-[#E85D3F]/40 bg-[#E85D3F]/14 px-3 py-0.5 font-mono text-[11px] text-[#FF9B85]">
                a.k.a. {PROFILE.creativeAlias}
              </span>
            </motion.div>

            {/* Primary Monumental Headline — NAME */}
            <h1 className="font-display text-[clamp(2.85rem,6.4vw,5.85rem)] font-bold tracking-[-0.045em] leading-[0.95] text-[#F4F1EA]">
              <MaskedLine delay={0.08}>Muhammad</MaskedLine>
              <MaskedLine delay={0.18}>
                <span className="bg-gradient-to-r from-[#F4F1EA] via-[#F4F1EA] to-[#D6D2C9] bg-clip-text text-transparent">
                  Afdiansyah
                </span>
                <span className="font-serif italic font-normal text-[#E85D3F]">
                  .
                </span>
              </MaskedLine>
            </h1>

            {/* Secondary Editorial Headline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-xl sm:text-2xl md:text-[1.7rem] font-medium tracking-[-0.02em] leading-snug text-[#E8E4DC]"
            >
              Building clear{" "}
              <span className="font-serif italic font-normal text-[#7CE0F3] text-[1.12em]">
                software systems.
              </span>{" "}
              Editing stories{" "}
              <span className="font-serif italic font-normal text-[#E85D3F] text-[1.12em] underline decoration-[#E85D3F]/50 decoration-1 underline-offset-4">
                that move.
              </span>
            </motion.p>

            {/* Role Badges Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#62C5D8]/40 bg-[#62C5D8]/12 px-3.5 py-1.5 text-xs font-medium text-[#8AE6F7]">
                <Compass className="w-3.5 h-3.5" />
                <span>System Analyst &amp; Project Manager</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E85D3F]/45 bg-[#E85D3F]/14 px-3.5 py-1.5 text-xs font-medium text-[#FF9B85]">
                <Film className="w-3.5 h-3.5" />
                <span>Motion Designer &amp; Video Editor</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F4F1EA]/16 bg-[#F4F1EA]/5 px-3.5 py-1.5 text-xs font-medium text-[#C8C3B8]">
                <Layers className="w-3.5 h-3.5 text-[#A19C92]" />
                <span>UI/UX Designer</span>
              </span>
            </motion.div>

            {/* Concise Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-sm sm:text-base text-[#A19C92] leading-relaxed"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Magnetic Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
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

          {/* Right Column: Clean Sculptural Portrait Frame + Quick Portfolio Links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 xl:col-span-4 space-y-3.5"
          >
            {/* Dedicated Portrait Frame (Zero Name Duplication) */}
            <TiltCard
              maxTilt={5}
              glareColor="rgba(232, 93, 63, 0.14)"
              className="rounded-3xl"
            >
              <div className="rounded-3xl p-[1.5px] bg-gradient-to-br from-[#E85D3F]/60 via-[#F4F1EA]/18 to-[#62C5D8]/55 shadow-[0_28px_80px_-28px_rgba(232,93,63,0.34)]">
                <SpotlightCard
                  spotlightColor="rgba(232, 93, 63, 0.14)"
                  className="rounded-[22.5px] bg-[#0F0F13]"
                >
                  <div
                    data-profile-placeholder={!PROFILE.avatarSrc ? "true" : "false"}
                    className="relative h-[360px] sm:h-[400px] w-full overflow-hidden flex flex-col justify-between p-5"
                  >
                    {/* Real Portrait Photo OR Studio Portrait Placeholder */}
                    {PROFILE.avatarSrc ? (
                      <img
                        src={PROFILE.avatarSrc}
                        alt={PROFILE.name}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-br from-[#19161B] via-[#111218] to-[#0B0E13]"
                      >
                        <div className="absolute inset-0 bg-tech-grid opacity-55" />
                        <div className="absolute -top-12 -right-12 h-56 w-56 rounded-full bg-[#E85D3F]/22 blur-[75px]" />
                        <div className="absolute bottom-8 -left-10 h-48 w-48 rounded-full bg-[#62C5D8]/16 blur-[70px]" />

                        {/* Subtle Editorial Monogram Watermark */}
                        <span className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[54%] font-display text-[10rem] font-extrabold tracking-[-0.08em] text-[#F4F1EA]/[0.045] leading-none">
                          MA
                        </span>

                        {/* Centered Studio Portrait Placeholder */}
                        <div className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                          <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-dashed border-[#F4F1EA]/30 bg-[#0A0A0E]/65 backdrop-blur-md shadow-[0_0_44px_rgba(232,93,63,0.18)]">
                            <UserRound className="w-14 h-14 text-[#D6D2C9]/80" />
                            <span className="absolute -bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#F4F1EA]/20 bg-[#121216] px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-[#A19C92]">
                              <Camera className="w-3 h-3 text-[#E85D3F]" />
                              Profile Photo
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Cinema / Blueprint Corner Viewfinder Brackets */}
                    <span aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 border-t-2 border-l-2 border-[#F4F1EA]/35 rounded-tl-sm z-20" />
                    <span aria-hidden="true" className="pointer-events-none absolute top-3.5 right-3.5 h-4 w-4 border-t-2 border-r-2 border-[#F4F1EA]/35 rounded-tr-sm z-20" />
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-3.5 h-4 w-4 border-b-2 border-l-2 border-[#E85D3F]/65 rounded-bl-sm z-20" />
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 right-3.5 h-4 w-4 border-b-2 border-r-2 border-[#62C5D8]/65 rounded-br-sm z-20" />

                    {/* Top Subtle Viewfinder Meta */}
                    <div className="relative z-20 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#F4F1EA]/15 bg-[#0A0A0C]/70 backdrop-blur-md px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#A19C92]">
                        PORTRAIT // 01
                      </span>
                      <span className="rounded-full border border-[#F4F1EA]/15 bg-[#0A0A0C]/70 backdrop-blur-md px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#FAD68F]">
                        YGY · UTC+7
                      </span>
                    </div>

                    {/* Clean Bottom Glass Info Bar */}
                    <div className="relative z-20 rounded-2xl border border-[#F4F1EA]/12 bg-[#0A0A0C]/78 backdrop-blur-xl px-4 py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E5B869]/18 text-[#FAD68F]">
                          <GraduationCap className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#F4F1EA] truncate">
                            UGM · Information Technology
                          </p>
                          <p className="font-mono text-[10px] text-[#A19C92] truncate">
                            GPA 3.52 · Cum Laude
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-[#7CE0F3] shrink-0">
                        QUICK · VGen
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </TiltCard>

            {/* Compact Quick-Jump Portfolio Strip */}
            <div className="grid grid-cols-3 gap-2">
              <Link
                href="/projects/it"
                className="group rounded-xl border border-[#62C5D8]/28 bg-[#0E1318]/90 px-3 py-2.5 hover:border-[#62C5D8]/70 transition-all"
              >
                <div className="flex items-center justify-between mb-1">
                  <Compass className="w-3.5 h-3.5 text-[#7CE0F3]" />
                  <ArrowUpRight className="w-3 h-3 text-[#69655E] group-hover:text-[#7CE0F3] transition-colors" />
                </div>
                <p className="text-[11px] font-semibold text-[#F4F1EA] leading-tight">
                  Systems &amp; PM
                </p>
              </Link>

              <Link
                href="/projects/motion"
                className="group rounded-xl border border-[#E85D3F]/30 bg-[#140E0D]/90 px-3 py-2.5 hover:border-[#E85D3F]/75 transition-all"
              >
                <div className="flex items-center justify-between mb-1">
                  <Film className="w-3.5 h-3.5 text-[#FF856B]" />
                  <ArrowUpRight className="w-3 h-3 text-[#69655E] group-hover:text-[#FF856B] transition-colors" />
                </div>
                <p className="text-[11px] font-semibold text-[#F4F1EA] leading-tight">
                  Motion &amp; MV
                </p>
              </Link>

              <Link
                href="/projects/uiux"
                className="group rounded-xl border border-[#F4F1EA]/12 bg-[#121216]/90 px-3 py-2.5 hover:border-[#F4F1EA]/35 transition-all"
              >
                <div className="flex items-center justify-between mb-1">
                  <Layers className="w-3.5 h-3.5 text-[#A19C92]" />
                  <ArrowUpRight className="w-3 h-3 text-[#69655E] group-hover:text-[#F4F1EA] transition-colors" />
                </div>
                <p className="text-[11px] font-medium text-[#D6D2C9] leading-tight">
                  UI/UX
                </p>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="pt-4 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#69655E]"
        >
          <span>System Analysis &amp; PM · Motion Design · UI/UX</span>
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
