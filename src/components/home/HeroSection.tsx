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
  Compass,
  Film,
  GraduationCap,
  Layers,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MaskedLine } from "@/components/MotionPrimitives";
import { RichText } from "@/components/RichText";
import { Magnetic } from "@/components/effects/Magnetic";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { TiltCard } from "@/components/effects/TiltCard";
import { ShaderGradientHero } from "@/components/effects/ShaderGradientHero";
import { RoughHighlight } from "@/components/effects/RoughHighlight";
import { LottieAccent } from "@/components/effects/LottieAccent";
import { SCROLL_CUE_LOTTIE } from "@/data/lottieAnimations";

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  const portraitShiftX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const portraitShiftY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);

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
      className="relative min-h-[92vh] flex flex-col justify-between pt-20 pb-12 md:pt-28 md:pb-16 bg-[#0A0A0B] overflow-hidden"
    >
      {/* 3D WebGL ShaderGradient Hero Atmosphere */}
      <ShaderGradientHero />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-8">
        {/* Top Meta Strip */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F1EA]/12 pb-4"
        >
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="font-mono text-xs text-[#E85D3F] tabular-nums">
              01 · Overview
            </span>
            <span className="hidden sm:inline text-[#F4F1EA]/20">/</span>
            <span className="inline-flex items-center gap-2 text-xs text-[#E8E4DC]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-400"
              />
              Open to collaborate
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C7C2B9]">
            <MapPin className="w-3.5 h-3.5 text-[#E85D3F] shrink-0" />
            <span>{PROFILE.location}</span>
          </div>
        </motion.div>

        {/* Main Hero Split: Monumental Name (Left) + Studio Portrait Frame (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center my-auto py-2">
          {/* Left Column: Name as Primary Display Headline */}
          <div className="lg:col-span-7 xl:col-span-8 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 flex flex-wrap items-center gap-3 text-xs font-mono text-[#C7C2B9]"
            >
              <span>Personal portfolio</span>
              <span className="text-[#F4F1EA]/25">·</span>
              <span className="text-[#E85D3F]">a.k.a. {PROFILE.creativeAlias}</span>
            </motion.div>

            <h1 className="font-display text-[clamp(2.35rem,8.4vw,5.75rem)] font-bold tracking-[-0.04em] leading-[0.95] text-[#F4F1EA] break-words">
              <MaskedLine delay={0.08}>Muhammad</MaskedLine>
              <MaskedLine delay={0.16}>Afdiansyah</MaskedLine>
            </h1>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-lg sm:text-2xl md:text-[1.65rem] font-medium tracking-[-0.02em] leading-relaxed text-[#E8E4DC]"
            >
              Building clear{" "}
              <RoughHighlight
                type="underline"
                color="#62C5D8"
                strokeWidth={2.2}
                padding={2}
                delay={520}
              >
                <span className="font-serif italic font-normal text-[#62C5D8] text-[1.14em]">
                  software systems
                </span>
              </RoughHighlight>
              , editing stories{" "}
              <RoughHighlight
                type="box"
                color="#E85D3F"
                strokeWidth={1.8}
                padding={[1, 6]}
                delay={820}
              >
                <span className="font-serif italic font-normal text-[#E85D3F] text-[1.14em]">
                  that move
                </span>
              </RoughHighlight>
            </motion.p>

            {/* Quiet Inline Role Line */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[#E8E4DC]"
            >
              <span className="inline-flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#62C5D8] shrink-0" />
                <span>System Analyst &amp; Project Manager</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Film className="w-4 h-4 text-[#E85D3F] shrink-0" />
                <span>Motion Designer &amp; Video Editor</span>
              </span>
              <span className="inline-flex items-center gap-2 text-[#C7C2B9]">
                <Layers className="w-4 h-4 shrink-0" />
                <span>UI/UX Designer</span>
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-sm sm:text-base text-[#C7C2B9] leading-relaxed"
            >
              <RichText text={PROFILE.intro} />
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic strength={0.24}>
                <a
                  href="#projects"
                  data-cursor="WORK"
                  className="group inline-flex items-center gap-3 rounded-xl bg-[#F4F1EA] px-6 py-3.5 text-sm font-semibold text-[#0A0A0B] transition-colors duration-200 hover:bg-[#E85D3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
                >
                  <span>See My Work</span>
                  <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.22}>
                <a
                  href="#contact"
                  data-cursor="CONTACT"
                  className="glass-chip group inline-flex items-center gap-2.5 rounded-xl border border-[#F4F1EA]/22 px-6 py-3.5 text-sm font-medium text-[#F4F1EA] transition-colors duration-200 hover:border-[#F4F1EA]/55 hover:bg-[#1C1C22]/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F]"
                >
                  <span>Get in Touch</span>
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right Column: Clean Matte Portrait Frame + Quick Domain Links */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.78, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 xl:col-span-4 space-y-3"
          >
            <TiltCard maxTilt={4} glareColor="rgba(244, 241, 234, 0.06)" className="rounded-2xl">
              <SpotlightCard
                spotlightColor="rgba(232, 93, 63, 0.1)"
                className="rounded-2xl border border-[#F4F1EA]/16 bg-[#111114]"
              >
                <div
                  data-profile-placeholder={!PROFILE.avatarSrc ? "true" : "false"}
                  className="relative h-[350px] sm:h-[396px] w-full overflow-hidden flex flex-col justify-between p-4 sm:p-5"
                >
                  {PROFILE.avatarSrc && (
                    <>
                      <motion.div
                        style={
                          prefersReduced
                            ? undefined
                            : { x: portraitShiftX, y: portraitShiftY }
                        }
                        className="absolute -inset-2 z-0"
                      >
                        <img
                          src={PROFILE.avatarSrc}
                          alt={PROFILE.name}
                          width={800}
                          height={800}
                          fetchPriority="high"
                          className="h-full w-full object-cover object-[50%_22%]"
                        />
                      </motion.div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0A0A0B]/90 via-[#0A0A0B]/35 to-transparent z-10"
                      />
                    </>
                  )}

                  {/* Minimal Viewfinder Corner Marks */}
                  <span aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-[#F4F1EA]/30 z-20" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-[#F4F1EA]/30 z-20" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l border-[#E85D3F]/65 z-20" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 right-3.5 h-3.5 w-3.5 border-b border-r border-[#62C5D8]/65 z-20" />

                  <div className="relative z-20" />

                  {/* Frosted Glass Bottom Info Strip Floating Over Portrait */}
                  <div className="glass-chip relative z-20 rounded-xl border border-[#F4F1EA]/18 px-3.5 py-3 flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <GraduationCap className="w-4 h-4 text-[#E85D3F] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#F4F1EA] truncate">
                          UGM · Information Technology
                        </p>
                        <p className="font-mono text-[11px] text-[#A39E95] tabular-nums truncate">
                          GPA 3.52 · Cum Laude
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-[#62C5D8] shrink-0">
                      QUICK · VGen
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>

            {/* Quick Domain Switcher (Frosted Glass Chips Over ShaderGradient) */}
            <div className="grid grid-cols-3 gap-2">
              <Link
                href="/projects/it"
                className="glass-chip group rounded-xl border border-[#F4F1EA]/14 px-3 py-2.5 transition-colors duration-200 hover:border-[#62C5D8]/60"
              >
                <div className="flex items-center justify-between mb-1">
                  <Compass className="w-3.5 h-3.5 text-[#62C5D8]" />
                  <ArrowUpRight className="w-3 h-3 text-[#6E6A63] group-hover:text-[#62C5D8] transition-colors" />
                </div>
                <p className="text-[11px] font-semibold text-[#F4F1EA] leading-tight">
                  Systems &amp; PM
                </p>
              </Link>

              <Link
                href="/projects/motion"
                className="glass-chip group rounded-xl border border-[#F4F1EA]/14 px-3 py-2.5 transition-colors duration-200 hover:border-[#E85D3F]/60"
              >
                <div className="flex items-center justify-between mb-1">
                  <Film className="w-3.5 h-3.5 text-[#E85D3F]" />
                  <ArrowUpRight className="w-3 h-3 text-[#6E6A63] group-hover:text-[#E85D3F] transition-colors" />
                </div>
                <p className="text-[11px] font-semibold text-[#F4F1EA] leading-tight">
                  Motion &amp; MV
                </p>
              </Link>

              <Link
                href="/projects/uiux"
                className="glass-chip group rounded-xl border border-[#F4F1EA]/14 px-3 py-2.5 transition-colors duration-200 hover:border-[#F4F1EA]/40"
              >
                <div className="flex items-center justify-between mb-1">
                  <Layers className="w-3.5 h-3.5 text-[#A39E95]" />
                  <ArrowUpRight className="w-3 h-3 text-[#6E6A63] group-hover:text-[#F4F1EA] transition-colors" />
                </div>
                <p className="text-[11px] font-medium text-[#D6D2C9] leading-tight">
                  UI/UX
                </p>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue with Lottie Chevron */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="pt-4 border-t border-[#F4F1EA]/12 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#A39E95]"
        >
          <span>System Analysis &amp; PM · Motion Design · UI/UX</span>
          <a
            href="#experience"
            className="inline-flex items-center gap-1.5 text-[#D6D2C9] hover:text-[#E85D3F] transition-colors"
          >
            <span>Scroll down</span>
            <LottieAccent animationData={SCROLL_CUE_LOTTIE} className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
