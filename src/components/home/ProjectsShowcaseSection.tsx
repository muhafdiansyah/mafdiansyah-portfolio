"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Film,
  Layers,
  Play,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import { FadeUp } from "@/components/MotionPrimitives";
import { UIUX_PROJECTS } from "@/data/uiuxProjects";
import { TiltCard } from "@/components/effects/TiltCard";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

export function ProjectsShowcaseSection() {
  const uiuxPreviews = UIUX_PROJECTS.slice(0, 4);

  return (
    <section
      id="projects"
      className="relative py-28 md:py-36 overflow-hidden bg-[#07070A]"
    >
      {/* Luminous Stage Dividers (Top & Bottom) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E85D3F]/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#62C5D8]/55 to-transparent"
      />

      {/* Stage Ambient Lighting & Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[14%] left-[-8%] h-[520px] w-[520px] rounded-full bg-[#62C5D8]/14 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-[-8%] h-[540px] w-[540px] rounded-full bg-[#E85D3F]/18 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] left-1/2 -translate-x-1/2 h-[320px] w-[680px] rounded-full bg-[#E5B869]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Centerpiece Header */}
        <FadeUp>
          <div className="pb-10 md:pb-12 border-b border-[#F4F1EA]/15">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E85D3F]/50 bg-[#E85D3F]/15 px-4 py-1.5 shadow-[0_0_28px_-6px_rgba(232,93,63,0.65)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF856B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E85D3F]" />
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#FAD68F]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4F1EA]">
                  04 · Featured Portfolios
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="rounded-full border border-[#62C5D8]/35 bg-[#62C5D8]/10 px-3 py-1 text-[#7CE0F3]">
                  IT Case Studies
                </span>
                <span className="rounded-full border border-[#E85D3F]/35 bg-[#E85D3F]/10 px-3 py-1 text-[#FF856B]">
                  Video Reels
                </span>
                <span className="rounded-full border border-[#F4F1EA]/15 bg-[#F4F1EA]/5 px-3 py-1 text-[#A19C92]">
                  UI/UX Works
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-8">
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.04em] leading-[0.96] text-[#F4F1EA]">
                  Explore My{" "}
                  <span className="font-serif italic font-normal text-[#E85D3F]">
                    Work
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm sm:text-base text-[#C8C3B8] leading-relaxed">
                  My portfolio is built around two main tracks —{" "}
                  <span className="text-[#7CE0F3] font-medium">
                    System Analysis &amp; PM
                  </span>{" "}
                  and{" "}
                  <span className="text-[#FF856B] font-medium">
                    Motion Design &amp; Video Editing
                  </span>{" "}
                  — with UI/UX design as a supporting archive.
                </p>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* PRIMARY STAGE — Two Commanding Flagship Portfolio Portals */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* FLAGSHIP 01 — SYSTEM ANALYSIS & PROJECT MANAGEMENT */}
          <FadeUp className="lg:col-span-6">
            <TiltCard
              maxTilt={5}
              glareColor="rgba(98, 197, 216, 0.16)"
              className="h-full rounded-[28px]"
            >
              {/* Luminous Gradient Frame */}
              <div className="h-full rounded-[28px] p-[1.5px] bg-gradient-to-br from-[#62C5D8]/70 via-[#62C5D8]/20 to-[#F4F1EA]/10 shadow-[0_28px_90px_-30px_rgba(98,197,216,0.42)] transition-all duration-500 hover:shadow-[0_32px_110px_-24px_rgba(98,197,216,0.62)]">
                <Link
                  href="/projects/it"
                  data-cursor="CASE STUDIES"
                  className="group relative flex flex-col justify-between min-h-[540px] sm:min-h-[580px] h-full rounded-[26.5px] bg-gradient-to-b from-[#0E151C] via-[#0B1016] to-[#090C11] overflow-hidden p-7 sm:p-9"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-tech-grid opacity-75 transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#62C5D8]/22 blur-[95px] transition-opacity duration-500 opacity-80 group-hover:opacity-100"
                  />

                  {/* Top Flagship Badge Row */}
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#62C5D8]/50 bg-[#62C5D8]/18 text-[#8AE6F7] shadow-[0_0_24px_-6px_rgba(98,197,216,0.65)] transition-transform duration-300 group-hover:scale-110">
                        <TerminalSquare className="w-5 h-5" />
                      </span>
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7CE0F3]">
                          <Compass className="w-3 h-3" />
                          Main Portfolio · 01
                        </span>
                        <p className="font-mono text-xs text-[#C8C3B8] mt-0.5">
                          QUICK Traktor · 7 Software Projects
                        </p>
                      </div>
                    </div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#62C5D8]/40 bg-[#62C5D8]/12 text-[#8AE6F7] transition-all duration-300 group-hover:bg-[#62C5D8] group-hover:border-[#62C5D8] group-hover:text-[#0A0A0C] group-hover:rotate-12 group-hover:scale-105">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>

                  {/* Interactive Blueprint Preview */}
                  <div className="relative z-10 my-7 rounded-2xl border border-[#62C5D8]/30 bg-[#080C11]/92 p-5 overflow-hidden shadow-inner">
                    <div className="flex items-center justify-between border-b border-[#62C5D8]/18 pb-3 mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CE0F3]">
                      <span>QUICK TRAKTOR // ENTERPRISE SYSTEMS</span>
                      <span>SDLC · ERD · UI SPEC</span>
                    </div>

                    <svg
                      viewBox="0 0 460 156"
                      fill="none"
                      className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      aria-hidden="true"
                    >
                      <path
                        d="M110 46 H178 M282 46 H348 M230 74 V104 M110 124 H178 M282 124 H348"
                        stroke="rgba(98,197,216,0.45)"
                        strokeWidth="1.4"
                        strokeDasharray="4 4"
                      />
                      <rect x="12" y="18" width="98" height="54" rx="8" fill="rgba(98,197,216,0.12)" stroke="rgba(98,197,216,0.55)" />
                      <text x="24" y="40" fill="#7CE0F3" fontSize="9" fontFamily="monospace">01 // SPEC</text>
                      <text x="24" y="57" fill="#F4F1EA" fontSize="11" fontWeight="600">UI System</text>

                      <rect x="178" y="18" width="104" height="54" rx="8" fill="rgba(244,241,234,0.08)" stroke="rgba(244,241,234,0.38)" />
                      <text x="190" y="40" fill="#C8C3B8" fontSize="9" fontFamily="monospace">02 // CORE</text>
                      <text x="190" y="57" fill="#F4F1EA" fontSize="11" fontWeight="600">QUANTUMS</text>

                      <rect x="348" y="18" width="100" height="54" rx="8" fill="rgba(98,197,216,0.12)" stroke="rgba(98,197,216,0.55)" />
                      <text x="360" y="40" fill="#7CE0F3" fontSize="9" fontFamily="monospace">03 // MOB</text>
                      <text x="360" y="57" fill="#F4F1EA" fontSize="11" fontWeight="600">7 Modules</text>

                      <rect x="12" y="98" width="98" height="46" rx="8" fill="rgba(244,241,234,0.05)" stroke="rgba(244,241,234,0.22)" />
                      <text x="24" y="125" fill="#E8E4DC" fontSize="10" fontFamily="monospace">ICT Support</text>

                      <rect x="178" y="98" width="104" height="46" rx="8" fill="rgba(232,93,63,0.16)" stroke="rgba(232,93,63,0.58)" />
                      <text x="190" y="125" fill="#F4F1EA" fontSize="10" fontFamily="monospace">AI Coding UI</text>

                      <rect x="348" y="98" width="100" height="46" rx="8" fill="rgba(244,241,234,0.05)" stroke="rgba(244,241,234,0.22)" />
                      <text x="360" y="125" fill="#E8E4DC" fontSize="10" fontFamily="monospace">LHK · Kaizen</text>
                    </svg>

                    <div className="mt-4 pt-3 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-[#7CE0F3] font-semibold">200 UI Variants</span>
                      <span className="text-[#69655E]">·</span>
                      <span className="text-[#F4F1EA] font-semibold">160+ ERP Users</span>
                      <span className="text-[#69655E]">·</span>
                      <span className="text-emerald-300 font-semibold">Up to 40% Faster</span>
                    </div>
                  </div>

                  {/* Bottom Title, Description & Bold Pill CTA */}
                  <div className="relative z-10">
                    <h3 className="font-display text-3xl sm:text-[2.35rem] font-bold tracking-[-0.03em] leading-[1.03] text-[#F4F1EA] group-hover:text-[#8AE6F7] transition-colors">
                      System Analysis &amp; Project Management
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#C8C3B8] leading-relaxed">
                      Seven real software projects I analyzed, planned, and managed through
                      release — including ERP rebranding, Android modules, UI design systems,
                      and reporting tools.
                    </p>

                    <div className="mt-6">
                      <span className="inline-flex items-center gap-2.5 rounded-full bg-[#62C5D8] px-5 py-3 text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#071014] transition-all duration-300 group-hover:bg-[#F4F1EA] group-hover:gap-3.5 shadow-[0_10px_30px_-10px_rgba(98,197,216,0.75)]">
                        <span>Open 7 Case Studies</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </TiltCard>
          </FadeUp>

          {/* FLAGSHIP 02 — MOTION DESIGN & VIDEO EDITING */}
          <FadeUp delay={0.1} className="lg:col-span-6">
            <TiltCard
              maxTilt={5}
              glareColor="rgba(232, 93, 63, 0.18)"
              className="h-full rounded-[28px]"
            >
              {/* Luminous Gradient Frame */}
              <div className="h-full rounded-[28px] p-[1.5px] bg-gradient-to-br from-[#E85D3F]/80 via-[#E5B869]/35 to-[#F4F1EA]/10 shadow-[0_28px_90px_-30px_rgba(232,93,63,0.48)] transition-all duration-500 hover:shadow-[0_32px_110px_-24px_rgba(232,93,63,0.68)]">
                <Link
                  href="/projects/motion"
                  data-cursor="WATCH REELS"
                  className="group relative flex flex-col justify-between min-h-[540px] sm:min-h-[580px] h-full rounded-[26.5px] bg-gradient-to-b from-[#160D0C] via-[#0E0909] to-[#0A0808] overflow-hidden p-7 sm:p-9"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -left-20 h-80 w-80 rounded-full bg-[#E85D3F]/26 blur-[100px] transition-opacity duration-500 opacity-85 group-hover:opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#E5B869]/15 blur-[95px]"
                  />

                  {/* Top Flagship Badge Row */}
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E85D3F]/55 bg-[#E85D3F]/20 text-[#FF9B85] shadow-[0_0_24px_-6px_rgba(232,93,63,0.7)] transition-transform duration-300 group-hover:scale-110">
                        <Film className="w-5 h-5" />
                      </span>
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF856B]">
                          <Sparkles className="w-3 h-3" />
                          Main Portfolio · 02
                        </span>
                        <p className="font-mono text-xs text-[#C8C3B8] mt-0.5">
                          RayquazaMV · Reels, Pricing &amp; ToS
                        </p>
                      </div>
                    </div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E85D3F]/45 bg-[#E85D3F]/14 text-[#FF9B85] transition-all duration-300 group-hover:bg-[#E85D3F] group-hover:border-[#E85D3F] group-hover:text-[#0A0A0C] group-hover:rotate-12 group-hover:scale-105">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>

                  {/* Cinema Video Reel Preview */}
                  <div className="relative z-10 my-7 rounded-2xl border border-[#E85D3F]/30 bg-[#070709] overflow-hidden shadow-lg">
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#120C0C] border-b border-[#F4F1EA]/10 font-mono text-[10px] tracking-[0.18em] uppercase text-[#C8C3B8]">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#E85D3F] animate-pulse" />
                        RAYQUAZAMV · VIDEO REEL
                      </span>
                      <span className="text-emerald-300 font-semibold">
                        5.0★ · 100+ REVIEWS
                      </span>
                    </div>

                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img
                        src="https://i.ytimg.com/vi/ZRCzLtCsIQs/hqdefault.jpg"
                        alt="Music video motion graphics preview"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 brightness-[0.84] group-hover:brightness-98"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/25 to-transparent" />

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex h-15 w-15 items-center justify-center rounded-full border border-[#F4F1EA]/55 bg-[#0A0A0C]/60 backdrop-blur-md text-[#F4F1EA] shadow-[0_0_32px_rgba(232,93,63,0.45)] transition-all duration-300 group-hover:scale-115 group-hover:bg-[#E85D3F] group-hover:border-[#E85D3F] group-hover:text-[#0A0A0C]">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      </div>

                      <div className="absolute bottom-3 inset-x-3 flex items-end justify-between gap-2">
                        <div className="rounded-lg bg-[#0A0A0C]/85 backdrop-blur-md border border-[#F4F1EA]/15 px-3 py-1.5">
                          <p className="font-mono text-[10px] text-[#FAD68F] uppercase tracking-wider">
                            Global Creators &amp; Agencies
                          </p>
                          <p className="text-xs font-semibold text-[#F4F1EA]">
                            50+ MVs · 10M+ Total Views
                          </p>
                        </div>
                        <div className="hidden sm:flex items-center gap-1.5">
                          <img
                            src="https://i.ytimg.com/vi/46CUBRHdZA4/mqdefault.jpg"
                            alt="Music video sample"
                            className="h-9 w-16 rounded border border-[#F4F1EA]/25 object-cover"
                          />
                          <img
                            src="https://i.ytimg.com/vi/1rTEBpz5Rj0/mqdefault.jpg"
                            alt="Music video sample"
                            className="h-9 w-16 rounded border border-[#F4F1EA]/25 object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Title, Description & Bold Pill CTA */}
                  <div className="relative z-10">
                    <h3 className="font-display text-3xl sm:text-[2.35rem] font-bold tracking-[-0.03em] leading-[1.03] text-[#F4F1EA] group-hover:text-[#FF9B85] transition-colors">
                      Motion Design &amp; Video Editing
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#C8C3B8] leading-relaxed">
                      Animated music videos, lyric videos, debut teasers, and full freelance
                      commission rates &amp; Terms of Service as RayquazaMV.
                    </p>

                    <div className="mt-6">
                      <span className="inline-flex items-center gap-2.5 rounded-full bg-[#E85D3F] px-5 py-3 text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0A0A0C] transition-all duration-300 group-hover:bg-[#F4F1EA] group-hover:gap-3.5 shadow-[0_10px_30px_-10px_rgba(232,93,63,0.8)]">
                        <span>Watch Reels &amp; Commission Info</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </TiltCard>
          </FadeUp>
        </div>

        {/* SUPPORTING STRIP — UI/UX Design (Visibly Secondary Companion Archive) */}
        <FadeUp delay={0.16} className="mt-7">
          <TiltCard
            maxTilt={2.5}
            glareColor="rgba(244, 241, 234, 0.08)"
            className="rounded-2xl"
          >
            <SpotlightCard
              spotlightColor="rgba(244, 241, 234, 0.08)"
              className="rounded-2xl border border-[#F4F1EA]/12 bg-[#121216]/95 hover:bg-[#16161B] hover:border-[#F4F1EA]/28 transition-all duration-500"
            >
              <Link
                href="/projects/uiux"
                data-cursor="UI/UX ARCHIVE"
                className="group relative block"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-5 sm:p-7">
                  <div className="lg:col-span-5 space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F4F1EA]/15 bg-[#F4F1EA]/5 text-[#D6D2C9]">
                        <Layers className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A19C92]">
                        Supporting Portfolio · 03
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-[#F4F1EA]">
                      UI/UX Design
                    </h3>

                    <p className="text-sm text-[#A19C92] leading-relaxed">
                      A smaller companion archive of 7 interface designs published on
                      Behance, including my UGM undergraduate thesis prototype.
                    </p>

                    <div className="pt-1 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D6D2C9] group-hover:text-[#E85D3F] transition-colors">
                      <span>Browse 7 Behance Works</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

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
