"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Film, Layers, Play, TerminalSquare } from "lucide-react";
import { FadeUp, SectionHeading } from "@/components/MotionPrimitives";
import { UIUX_PROJECTS } from "@/data/uiuxProjects";
import { TiltCard } from "@/components/effects/TiltCard";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

/**
 * SECTION 04 — PROJECTS (SINGLE UNIFIED SECTION)
 * Deliberate visual hierarchy requested by Muhammad Afdiansyah:
 * - TWO dominant flagship domain portals on top:
 *   01. System Analysis & Project Management (/projects/it)
 *   02. Motion Design & Video Editing (/projects/motion)
 * - ONE sleek, understated supporting companion card below:
 *   03. UI/UX Design (/projects/uiux)
 */
export function ProjectsShowcaseSection() {
  const uiuxPreviews = UIUX_PROJECTS.slice(0, 4);

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 border-b border-[#F4F1EA]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <SectionHeading
            index="04"
            eyebrow="Selected Portfolios"
            title={
              <>
                Three disciplines,{" "}
                <span className="font-serif italic font-normal text-[#E85D3F]">
                  two flagship worlds
                </span>
              </>
            }
            description="Enter a dedicated portfolio experience for each domain—led by enterprise System Analysis & Project Management and Motion Design & Video Editing, complemented by UI/UX Design."
          />
        </FadeUp>

        {/* PRIMARY ROW — Two Flagship Portfolios (Dominant Visual Weight) */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* CARD 01 — SYSTEM ANALYSIS & PROJECT MANAGEMENT */}
          <FadeUp className="lg:col-span-6">
            <TiltCard maxTilt={5} glareColor="rgba(98, 197, 216, 0.14)" className="h-full rounded-3xl">
            <Link
              href="/projects/it"
              data-cursor="CASE STUDIES"
              className="group relative flex flex-col justify-between min-h-[520px] sm:min-h-[560px] h-full rounded-3xl border border-[#62C5D8]/22 bg-[#0D1116] overflow-hidden p-7 sm:p-9 transition-all duration-500 hover:border-[#62C5D8]/60 hover:shadow-[0_24px_80px_-24px_rgba(98,197,216,0.28)]"
            >
              {/* Technical Blueprint Grid & Subtle Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70 transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#62C5D8]/16 blur-[90px] transition-opacity duration-500 group-hover:opacity-100 opacity-70"
              />

              {/* Card Top Meta */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#62C5D8]/35 bg-[#62C5D8]/12 text-[#62C5D8]">
                    <TerminalSquare className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#62C5D8]">
                      Primary Portfolio · 01
                    </p>
                    <p className="font-mono text-[11px] text-[#A19C92]">
                      7 Enterprise Case Studies
                    </p>
                  </div>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F1EA]/15 bg-[#0A0A0C]/60 text-[#F4F1EA] transition-all duration-300 group-hover:bg-[#62C5D8] group-hover:border-[#62C5D8] group-hover:text-[#0A0A0C] group-hover:rotate-12">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>

              {/* Interactive Schematic Architectural Preview */}
              <div className="relative z-10 my-8 rounded-2xl border border-[#62C5D8]/20 bg-[#090D11]/90 p-5 overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#62C5D8]/15 pb-3 mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#62C5D8]/80">
                  <span>SYSTEM ARCHITECTURE // QUICK TRAKTOR</span>
                  <span>SDLC · ERD · UI SPEC</span>
                </div>

                {/* Animated Node-Graph / Blueprint Diagram */}
                <svg
                  viewBox="0 0 460 156"
                  fill="none"
                  className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  aria-hidden="true"
                >
                  {/* Connection Paths */}
                  <path
                    d="M110 46 H178 M282 46 H348 M230 74 V104 M110 124 H178 M282 124 H348"
                    stroke="rgba(98,197,216,0.38)"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                  {/* Nodes */}
                  <rect
                    x="12"
                    y="18"
                    width="98"
                    height="54"
                    rx="8"
                    fill="rgba(98,197,216,0.08)"
                    stroke="rgba(98,197,216,0.45)"
                  />
                  <text x="24" y="40" fill="#62C5D8" fontSize="9" fontFamily="monospace">
                    01 // SPEC
                  </text>
                  <text x="24" y="57" fill="#F4F1EA" fontSize="11" fontWeight="600">
                    UI System
                  </text>

                  <rect
                    x="178"
                    y="18"
                    width="104"
                    height="54"
                    rx="8"
                    fill="rgba(244,241,234,0.06)"
                    stroke="rgba(244,241,234,0.32)"
                  />
                  <text x="190" y="40" fill="#A19C92" fontSize="9" fontFamily="monospace">
                    02 // CORE
                  </text>
                  <text x="190" y="57" fill="#F4F1EA" fontSize="11" fontWeight="600">
                    QUANTUMS
                  </text>

                  <rect
                    x="348"
                    y="18"
                    width="100"
                    height="54"
                    rx="8"
                    fill="rgba(98,197,216,0.08)"
                    stroke="rgba(98,197,216,0.45)"
                  />
                  <text x="360" y="40" fill="#62C5D8" fontSize="9" fontFamily="monospace">
                    03 // MOB
                  </text>
                  <text x="360" y="57" fill="#F4F1EA" fontSize="11" fontWeight="600">
                    7 Modules
                  </text>

                  <rect
                    x="12"
                    y="98"
                    width="98"
                    height="46"
                    rx="8"
                    fill="rgba(244,241,234,0.04)"
                    stroke="rgba(244,241,234,0.18)"
                  />
                  <text x="24" y="125" fill="#D6D2C9" fontSize="10" fontFamily="monospace">
                    ICT Support
                  </text>

                  <rect
                    x="178"
                    y="98"
                    width="104"
                    height="46"
                    rx="8"
                    fill="rgba(232,93,63,0.12)"
                    stroke="rgba(232,93,63,0.48)"
                  />
                  <text x="190" y="125" fill="#F4F1EA" fontSize="10" fontFamily="monospace">
                    AI Coding UI
                  </text>

                  <rect
                    x="348"
                    y="98"
                    width="100"
                    height="46"
                    rx="8"
                    fill="rgba(244,241,234,0.04)"
                    stroke="rgba(244,241,234,0.18)"
                  />
                  <text x="360" y="125" fill="#D6D2C9" fontSize="10" fontFamily="monospace">
                    LHK · Kaizen
                  </text>
                </svg>

                <div className="mt-4 pt-3 border-t border-[#F4F1EA]/8 grid grid-cols-3 gap-2 font-mono text-[10px]">
                  <div>
                    <span className="text-[#62C5D8] font-semibold">198</span>{" "}
                    <span className="text-[#A19C92]">UI Variants</span>
                  </div>
                  <div>
                    <span className="text-[#62C5D8] font-semibold">160+</span>{" "}
                    <span className="text-[#A19C92]">ERP Users</span>
                  </div>
                  <div>
                    <span className="text-[#62C5D8] font-semibold">40%</span>{" "}
                    <span className="text-[#A19C92]">Dev Speedup</span>
                  </div>
                </div>
              </div>

              {/* Card Bottom Content */}
              <div className="relative z-10">
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.04] text-[#F4F1EA] group-hover:text-[#62C5D8] transition-colors">
                  System Analysis &amp; Project Management
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#A19C92] leading-relaxed max-w-lg">
                  Structured software case studies spanning enterprise ERP rebranding,
                  Web &amp; Android UI standardization, AI front-end systems, and
                  internal operational platforms.
                </p>
                <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#62C5D8]">
                  <span>Enter Case Studies</span>
                  <span className="inline-block h-px w-8 bg-current transition-all duration-300 group-hover:w-14" />
                </div>
              </div>
            </Link>
            </TiltCard>
          </FadeUp>

          {/* CARD 02 — MOTION DESIGN & VIDEO EDITING */}
          <FadeUp delay={0.1} className="lg:col-span-6">
            <TiltCard maxTilt={5} glareColor="rgba(232, 93, 63, 0.16)" className="h-full rounded-3xl">
            <Link
              href="/projects/motion"
              data-cursor="WATCH REELS"
              className="group relative flex flex-col justify-between min-h-[520px] sm:min-h-[560px] h-full rounded-3xl border border-[#E85D3F]/28 bg-[#0C0909] overflow-hidden p-7 sm:p-9 transition-all duration-500 hover:border-[#E85D3F]/75 hover:shadow-[0_24px_80px_-24px_rgba(232,93,63,0.34)]"
            >
              {/* Cinematic Atmospheric Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-20 h-80 w-80 rounded-full bg-[#E85D3F]/22 blur-[100px] transition-opacity duration-500 group-hover:opacity-100 opacity-75"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#E5B869]/12 blur-[90px]"
              />

              {/* Card Top Meta */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E85D3F]/40 bg-[#E85D3F]/14 text-[#E85D3F]">
                    <Film className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E85D3F]">
                      Primary Portfolio · 02
                    </p>
                    <p className="font-mono text-[11px] text-[#A19C92]">
                      RayquazaMV · 9 Featured Reels &amp; Studio
                    </p>
                  </div>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F1EA]/15 bg-[#0A0A0C]/60 text-[#F4F1EA] transition-all duration-300 group-hover:bg-[#E85D3F] group-hover:border-[#E85D3F] group-hover:text-[#0A0A0C] group-hover:rotate-12">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>

              {/* Cinematic Screening Frame Preview (Real YouTube Thumbnails) */}
              <div className="relative z-10 my-8 rounded-2xl border border-[#F4F1EA]/15 bg-[#070709] overflow-hidden">
                {/* Widescreen Film Strip Header */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#0E0B0B] border-b border-[#F4F1EA]/10 font-mono text-[10px] tracking-[0.18em] uppercase text-[#A19C92]">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E85D3F] animate-pulse" />
                    REC · RAYQUAZAMV REEL
                  </span>
                  <span>1080P // 24FPS</span>
                </div>

                {/* Layered Real Video Thumbnail Composition */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src="https://i.ytimg.com/vi/ZRCzLtCsIQs/hqdefault.jpg"
                    alt="Turing Love — Moona Hoshinova ft. Usada Pekora music video frame"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 brightness-[0.82] group-hover:brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/25 to-transparent" />

                  {/* Play Reticle Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F4F1EA]/45 bg-[#0A0A0C]/55 backdrop-blur-md text-[#F4F1EA] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E85D3F] group-hover:border-[#E85D3F] group-hover:text-[#0A0A0C]">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Bottom Inset Film Strip Badges */}
                  <div className="absolute bottom-3 inset-x-3 flex items-end justify-between gap-2">
                    <div className="rounded-lg bg-[#0A0A0C]/80 backdrop-blur-md border border-[#F4F1EA]/15 px-3 py-1.5">
                      <p className="font-mono text-[10px] text-[#E5B869] uppercase tracking-wider">
                        Hololive JP · EN · ID
                      </p>
                      <p className="text-xs font-medium text-[#F4F1EA]">
                        50+ MVs · 10M+ Total Views
                      </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-1.5">
                      <img
                        src="https://i.ytimg.com/vi/46CUBRHdZA4/mqdefault.jpg"
                        alt="SorAZ cover preview"
                        className="h-9 w-16 rounded border border-[#F4F1EA]/25 object-cover"
                      />
                      <img
                        src="https://i.ytimg.com/vi/1rTEBpz5Rj0/mqdefault.jpg"
                        alt="AmaLee Styx Helix preview"
                        className="h-9 w-16 rounded border border-[#F4F1EA]/25 object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Bottom Content */}
              <div className="relative z-10">
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.04] text-[#F4F1EA] group-hover:text-[#E85D3F] transition-colors">
                  Motion Design &amp; Video Editing
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#A19C92] leading-relaxed max-w-lg">
                  Kinetic typography, animated music videos, VTuber debut teasers, and
                  direct freelance commissions via RayquazaMV Studio (5.0★ · 92 VGen reviews).
                </p>
                <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#E85D3F]">
                  <span>Enter Screening Room &amp; Commissions</span>
                  <span className="inline-block h-px w-8 bg-current transition-all duration-300 group-hover:w-14" />
                </div>
              </div>
            </Link>
            </TiltCard>
          </FadeUp>
        </div>

        {/* SECONDARY ROW — Supporting Companion Portfolio: UI/UX Design (Deliberately Compact & Refined) */}
        <FadeUp delay={0.18} className="mt-6">
          <TiltCard maxTilt={2.5} glareColor="rgba(244, 241, 234, 0.08)" className="rounded-2xl">
          <SpotlightCard spotlightColor="rgba(244, 241, 234, 0.08)" className="rounded-2xl border border-[#F4F1EA]/12 bg-[#131317] hover:bg-[#17171C] hover:border-[#F4F1EA]/28 transition-all duration-500">
          <Link
            href="/projects/uiux"
            data-cursor="UI/UX ARCHIVE"
            className="group relative block"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8">
              {/* Left Info */}
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F4F1EA]/15 bg-[#F4F1EA]/5 text-[#D6D2C9]">
                    <Layers className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A19C92]">
                    Supporting Portfolio · 03
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F1EA] group-hover:text-[#F4F1EA]">
                  UI/UX Design
                </h3>

                <p className="text-sm text-[#A19C92] leading-relaxed">
                  A curated companion archive of 7 interface concepts and product
                  explorations published on Behance—including my UGM undergraduate thesis
                  prototype.
                </p>

                <div className="pt-1 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D6D2C9] group-hover:text-[#E85D3F] transition-colors">
                  <span>Browse 7 Behance Works</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              {/* Right Curated Visual Strip of Real Behance Covers */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {uiuxPreviews.map((project, idx) => (
                    <motion.div
                      key={project.id}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.25 }}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#F4F1EA]/12 bg-[#1D1D22]"
                    >
                      <img
                        src={project.imageSrc}
                        alt={project.title}
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== project.fallbackImageSrc) {
                            target.src = project.fallbackImageSrc;
                          }
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-1.5 left-1.5 rounded bg-[#0A0A0C]/75 backdrop-blur-sm px-1.5 py-0.5 font-mono text-[9px] text-[#F4F1EA]">
                        0{idx + 1}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Link>
          </SpotlightCard>
          </TiltCard>
        </FadeUp>
      </div>
    </section>
  );
}
