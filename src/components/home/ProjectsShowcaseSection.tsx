"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, Film, Layers, Play, TerminalSquare } from "lucide-react";
import { FadeUp } from "@/components/MotionPrimitives";
import { UIUX_PROJECTS } from "@/data/uiuxProjects";
import { TiltCard } from "@/components/effects/TiltCard";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { RoughHighlight } from "@/components/effects/RoughHighlight";
import { LottieAccent } from "@/components/effects/LottieAccent";
import { VantaPortfolioBackground } from "@/components/effects/VantaPortfolioBackground";
import { RADAR_LOTTIE, REEL_WAVE_LOTTIE } from "@/data/lottieAnimations";

const MOTION_FILMSTRIP = [
  { id: "ZRCzLtCsIQs", label: "Turing Love" },
  { id: "46CUBRHdZA4", label: "SorAZ" },
  { id: "1rTEBpz5Rj0", label: "AmaLee" },
];

export function ProjectsShowcaseSection() {
  const uiuxPreviews = UIUX_PROJECTS.slice(0, 4);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 md:py-36 bg-[#0A0A0B] overflow-hidden"
    >
      {/* Vanta.js Studio Fog Stage Background (feathered smoothly into #0A0A0B) */}
      <VantaPortfolioBackground />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Monumental Centerpiece Header */}
        <FadeUp>
          <div className="pb-10 md:pb-14 border-b border-[#F4F1EA]/14">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="rounded-md bg-[#E85D3F] px-2.5 py-1 font-mono text-xs font-semibold text-[#0A0A0B] tabular-nums">
                  04 · Main showcase
                </span>
                <span className="h-px w-8 bg-[#F4F1EA]/20 hidden sm:inline-block" />
                <span className="font-mono text-xs text-[#F4F1EA]">
                  Featured portfolios
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#62C5D8]">IT Case Studies</span>
                <span className="text-[#F4F1EA]/20">·</span>
                <span className="text-[#E85D3F]">Video Reels</span>
                <span className="text-[#F4F1EA]/20">·</span>
                <span className="text-[#A39E95]">UI/UX Works</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
              <div className="lg:col-span-7">
                <h2 className="font-display text-[clamp(2.4rem,6vw,4.75rem)] font-bold tracking-[-0.04em] leading-[0.95] text-[#F4F1EA]">
                  Explore My{" "}
                  <RoughHighlight
                    type="highlight"
                    color="rgba(232, 93, 63, 0.36)"
                    padding={[2, 10]}
                    delay={240}
                  >
                    <span className="font-serif italic font-normal text-[#F4F1EA]">
                      Work
                    </span>
                  </RoughHighlight>
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base text-[#A39E95] leading-relaxed">
                  The centerpiece of this portfolio: two main tracks in{" "}
                  <RoughHighlight
                    type="underline"
                    color="#62C5D8"
                    strokeWidth={1.8}
                    delay={420}
                  >
                    <span className="text-[#62C5D8] font-medium">
                      System Analysis &amp; PM
                    </span>
                  </RoughHighlight>{" "}
                  and{" "}
                  <RoughHighlight
                    type="underline"
                    color="#E85D3F"
                    strokeWidth={1.8}
                    delay={620}
                  >
                    <span className="text-[#E85D3F] font-medium">
                      Motion Design &amp; Video Editing
                    </span>
                  </RoughHighlight>
                  , with UI/UX design as a supporting archive below.
                </p>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* PRIMARY STAGE: Commanding 2-Track Flagship Showcase */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* FLAGSHIP 01: SYSTEM ANALYSIS & PROJECT MANAGEMENT */}
          <FadeUp className="lg:col-span-6">
            <TiltCard
              maxTilt={3.5}
              glareColor="rgba(98, 197, 216, 0.12)"
              className="h-full rounded-2xl"
            >
              <Link
                href="/projects/it"
                data-cursor="CASE STUDIES"
                className="group relative flex flex-col justify-between min-h-[560px] sm:min-h-[620px] h-full rounded-2xl border border-[#62C5D8]/35 bg-[#0B131A]/56 backdrop-blur-xl backdrop-saturate-150 shadow-[0_18px_44px_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.12)] overflow-hidden transition-[border-color,background-color] duration-300 hover:border-[#62C5D8] hover:bg-[#0E1821]/68 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62C5D8]"
              >
                {/* Top Cyan Razor Accent */}
                <span aria-hidden="true" className="block h-[3px] w-full bg-[#62C5D8]" />

                {/* Oversized Subtle Watermark Index */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-4 right-6 font-display text-[5.5rem] sm:text-[6.5rem] font-bold leading-none tracking-[-0.06em] text-[#62C5D8]/[0.06]"
                >
                  01
                </span>

                <div className="relative z-10 p-6 sm:p-8 lg:p-9 flex-1 flex flex-col justify-between">
                  {/* Top Domain Header + Lottie Radar */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#62C5D8]/35 bg-[#080C10]">
                        <LottieAccent
                          animationData={RADAR_LOTTIE}
                          className="w-9 h-9"
                        />
                      </span>
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#62C5D8]">
                          <Compass className="w-3.5 h-3.5" />
                          Main portfolio · 01
                        </span>
                        <p className="font-mono text-xs text-[#A39E95] mt-0.5 truncate">
                          QUICK Traktor · Software Projects
                        </p>
                      </div>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#62C5D8]/40 bg-[#080C10] text-[#62C5D8] transition-colors duration-200 group-hover:bg-[#62C5D8] group-hover:border-[#62C5D8] group-hover:text-[#071014]">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>

                  {/* Technical Blueprint Preview (bg-tech-grid scoped purposefully here) */}
                  <div className="my-7 rounded-xl border border-[#62C5D8]/24 bg-[#070B0F] bg-tech-grid p-4 sm:p-5 overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F1EA]/10 pb-3 mb-4 font-mono text-[11px] text-[#62C5D8]">
                      <span className="inline-flex items-center gap-1.5">
                        <TerminalSquare className="w-3.5 h-3.5" />
                        <span>QUICK Traktor · Enterprise Systems</span>
                      </span>
                      <span className="text-[#A39E95]">SDLC · ERD · UI Spec</span>
                    </div>

                    <svg
                      viewBox="0 0 460 156"
                      fill="none"
                      className="w-full h-auto transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      aria-hidden="true"
                    >
                      <path
                        d="M110 46 H178 M282 46 H348 M230 74 V104 M110 124 H178 M282 124 H348"
                        stroke="rgba(98,197,216,0.45)"
                        strokeWidth="1.4"
                        strokeDasharray="4 4"
                      />
                      <rect x="12" y="18" width="98" height="54" rx="8" fill="rgba(98,197,216,0.1)" stroke="rgba(98,197,216,0.55)" />
                      <text x="24" y="40" fill="#62C5D8" fontSize="9" fontFamily="monospace">01 / Spec</text>
                      <text x="24" y="57" fill="#F4F1EA" fontSize="11" fontWeight="600">UI System</text>

                      <rect x="178" y="18" width="104" height="54" rx="8" fill="rgba(244,241,234,0.06)" stroke="rgba(244,241,234,0.32)" />
                      <text x="190" y="40" fill="#A39E95" fontSize="9" fontFamily="monospace">02 / Core</text>
                      <text x="190" y="57" fill="#F4F1EA" fontSize="11" fontWeight="600">QUANTUMS</text>

                      <rect x="348" y="18" width="100" height="54" rx="8" fill="rgba(98,197,216,0.1)" stroke="rgba(98,197,216,0.55)" />
                      <text x="360" y="40" fill="#62C5D8" fontSize="9" fontFamily="monospace">03 / Mobile</text>
                      <text x="360" y="57" fill="#F4F1EA" fontSize="11" fontWeight="600">7 Modules</text>

                      <rect x="12" y="98" width="98" height="46" rx="8" fill="rgba(244,241,234,0.04)" stroke="rgba(244,241,234,0.2)" />
                      <text x="24" y="125" fill="#E8E4DC" fontSize="10" fontFamily="monospace">ICT Support</text>

                      <rect x="178" y="98" width="104" height="46" rx="8" fill="rgba(232,93,63,0.16)" stroke="rgba(232,93,63,0.55)" />
                      <text x="190" y="125" fill="#F4F1EA" fontSize="10" fontFamily="monospace">AI Coding UI</text>

                      <rect x="348" y="98" width="100" height="46" rx="8" fill="rgba(244,241,234,0.04)" stroke="rgba(244,241,234,0.2)" />
                      <text x="360" y="125" fill="#E8E4DC" fontSize="10" fontFamily="monospace">LHK · Kaizen</text>
                    </svg>

                    {/* 3 Crisp KPI Tiles */}
                    <div className="mt-4 pt-3 border-t border-[#F4F1EA]/10 grid grid-cols-3 gap-2 font-mono tabular-nums">
                      <div className="rounded-lg bg-[#0C1116] border border-[#F4F1EA]/8 px-2.5 py-2">
                        <p className="text-xs sm:text-sm font-semibold text-[#62C5D8]">200</p>
                        <p className="text-[10px] text-[#A39E95] leading-tight">UI variants</p>
                      </div>
                      <div className="rounded-lg bg-[#0C1116] border border-[#F4F1EA]/8 px-2.5 py-2">
                        <p className="text-xs sm:text-sm font-semibold text-[#F4F1EA]">160+</p>
                        <p className="text-[10px] text-[#A39E95] leading-tight">ERP users</p>
                      </div>
                      <div className="rounded-lg bg-[#0C1116] border border-[#F4F1EA]/8 px-2.5 py-2">
                        <p className="text-xs sm:text-sm font-semibold text-[#F4F1EA]">40%</p>
                        <p className="text-[10px] text-[#A39E95] leading-tight">Faster dev</p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Content & Full-Width Action Bar */}
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-[-0.03em] leading-[1.04] text-[#F4F1EA] group-hover:text-[#62C5D8] transition-colors">
                      System Analysis &amp; Project Management
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#A39E95] leading-relaxed">
                      Software projects I analyzed, planned, and managed through release,
                      including{" "}
                      <strong className="font-semibold text-[#F4F1EA]">
                        ERP rebranding, Android modules, UI design systems
                      </strong>
                      , and{" "}
                      <strong className="font-semibold text-[#F4F1EA]">
                        internal reporting tools
                      </strong>
                      .
                    </p>

                    <div className="mt-6 flex items-center justify-between rounded-xl bg-[#62C5D8] px-5 py-3.5 text-xs font-mono font-semibold text-[#071014] transition-colors duration-200 group-hover:bg-[#F4F1EA]">
                      <span>Open Case Studies</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </TiltCard>
          </FadeUp>

          {/* FLAGSHIP 02: MOTION DESIGN & VIDEO EDITING */}
          <FadeUp delay={0.08} className="lg:col-span-6">
            <TiltCard
              maxTilt={3.5}
              glareColor="rgba(232, 93, 63, 0.12)"
              className="h-full rounded-2xl"
            >
              <Link
                href="/projects/motion"
                data-cursor="WATCH REELS"
                className="group relative flex flex-col justify-between min-h-[560px] sm:min-h-[620px] h-full rounded-2xl border border-[#E85D3F]/45 bg-[#180D0E]/56 backdrop-blur-xl backdrop-saturate-150 shadow-[0_18px_44px_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.12)] overflow-hidden transition-[border-color,background-color] duration-300 hover:border-[#E85D3F] hover:bg-[#1E1012]/68 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F]"
              >
                {/* Top Ember Razor Accent */}
                <span aria-hidden="true" className="block h-[3px] w-full bg-[#E85D3F]" />

                {/* Oversized Subtle Watermark Index */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-4 right-6 font-display text-[5.5rem] sm:text-[6.5rem] font-bold leading-none tracking-[-0.06em] text-[#E85D3F]/[0.07]"
                >
                  02
                </span>

                <div className="relative z-10 p-6 sm:p-8 lg:p-9 flex-1 flex flex-col justify-between">
                  {/* Top Domain Header + Lottie Equalizer Wave */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E85D3F]/35 bg-[#0C0909]">
                        <LottieAccent
                          animationData={REEL_WAVE_LOTTIE}
                          className="w-9 h-9"
                        />
                      </span>
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E85D3F]">
                          <Film className="w-3.5 h-3.5" />
                          Main portfolio · 02
                        </span>
                        <p className="font-mono text-xs text-[#A39E95] mt-0.5 truncate">
                          RayquazaMV · Reels, Pricing &amp; ToS
                        </p>
                      </div>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E85D3F]/45 bg-[#0C0909] text-[#E85D3F] transition-colors duration-200 group-hover:bg-[#E85D3F] group-hover:border-[#E85D3F] group-hover:text-[#0A0A0B]">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>

                  {/* Real Video Reel Preview + 3-Frame Filmstrip Dock */}
                  <div className="my-7 rounded-xl border border-[#F4F1EA]/12 bg-[#08080A] overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#0E0B0B] border-b border-[#F4F1EA]/10 font-mono text-[11px] text-[#A39E95]">
                      <span>RayquazaMV · Selected Reels</span>
                      <span className="text-[#F4F1EA] tabular-nums">5.0★ · 100+ reviews</span>
                    </div>

                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img
                        src="https://i.ytimg.com/vi/q8v4RcL8crs/hqdefault.jpg"
                        alt="Rayquaza's Motion Design Portfolio showreel preview"
                        width={480}
                        height={360}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 brightness-[0.86] group-hover:brightness-95"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/20 to-transparent" />

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="glass-chip flex h-14 w-14 items-center justify-center rounded-full border border-[#F4F1EA]/50 text-[#F4F1EA] transition-colors duration-200 group-hover:bg-[#E85D3F] group-hover:border-[#E85D3F] group-hover:text-[#0A0A0B]">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      </div>

                      <div className="glass-chip absolute bottom-3 left-3 rounded-lg border border-[#F4F1EA]/16 px-3 py-1.5">
                        <p className="font-mono text-[10px] text-[#A39E95]">
                          Global creators &amp; agencies
                        </p>
                        <p className="text-xs font-semibold text-[#F4F1EA] tabular-nums">
                          50+ MVs · 10M+ Total Views
                        </p>
                      </div>
                    </div>

                    {/* 3-Frame Verified YouTube Filmstrip */}
                    <div className="grid grid-cols-3 gap-1.5 p-2 bg-[#0D0A0A] border-t border-[#F4F1EA]/10">
                      {MOTION_FILMSTRIP.map((clip) => (
                        <div
                          key={clip.id}
                          className="relative aspect-video rounded-md overflow-hidden border border-[#F4F1EA]/12"
                        >
                          <img
                            src={`https://i.ytimg.com/vi/${clip.id}/mqdefault.jpg`}
                            alt={`${clip.label} music video preview`}
                            width={320}
                            height={180}
                            loading="lazy"
                            className="h-full w-full object-cover brightness-85 group-hover:brightness-100 transition-[filter] duration-300"
                          />
                          <span className="absolute bottom-1 left-1 rounded bg-[#0A0A0B]/85 px-1.5 py-0.5 font-mono text-[9px] text-[#F4F1EA] truncate max-w-[90%]">
                            {clip.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Content & Full-Width Action Bar */}
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-[-0.03em] leading-[1.04] text-[#F4F1EA] group-hover:text-[#E85D3F] transition-colors">
                      Motion Design &amp; Video Editing
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#A39E95] leading-relaxed">
                      <strong className="font-semibold text-[#F4F1EA]">
                        Animated music videos, lyric videos, debut teasers
                      </strong>
                      , and full{" "}
                      <strong className="font-semibold text-[#F4F1EA]">
                        freelance commission rates and Terms of Service
                      </strong>{" "}
                      as RayquazaMV.
                    </p>

                    <div className="mt-6 flex items-center justify-between rounded-xl bg-[#E85D3F] px-5 py-3.5 text-xs font-mono font-semibold text-[#0A0A0B] transition-colors duration-200 group-hover:bg-[#F4F1EA]">
                      <span>Watch Reels &amp; Commission Info</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </TiltCard>
          </FadeUp>
        </div>

        {/* SUPPORTING STRIP: UI/UX Design (Visibly Secondary Companion Archive) */}
        <FadeUp delay={0.14} className="mt-8">
          <TiltCard
            maxTilt={2}
            glareColor="rgba(244, 241, 234, 0.05)"
            className="rounded-2xl"
          >
            <SpotlightCard
              spotlightColor="rgba(244, 241, 234, 0.06)"
              className="glass-panel rounded-2xl border border-[#F4F1EA]/14 hover:border-[#F4F1EA]/30 transition-colors duration-200"
            >
              <Link
                href="/projects/uiux"
                data-cursor="UI/UX ARCHIVE"
                className="group relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F] rounded-2xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-5 sm:p-7">
                  <div className="lg:col-span-5 space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F4F1EA]/12 bg-[#16161A] text-[#A39E95]">
                        <Layers className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-xs text-[#A39E95]">
                        Supporting portfolio · 03
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-[#F4F1EA]">
                      UI/UX Design
                    </h3>

                    <p className="text-sm text-[#A39E95] leading-relaxed">
                      A smaller companion archive of{" "}
                      <strong className="font-semibold text-[#F4F1EA]">
                        interface designs published on Behance
                      </strong>
                      , including my{" "}
                      <strong className="font-semibold text-[#F4F1EA]">
                        UGM undergraduate thesis prototype
                      </strong>
                      .
                    </p>

                    <div className="pt-1 inline-flex items-center gap-2 font-mono text-xs text-[#D6D2C9] group-hover:text-[#E85D3F] transition-colors">
                      <span>Browse Behance Works</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {uiuxPreviews.map((project, idx) => (
                        <div
                          key={project.id}
                          className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#F4F1EA]/12 bg-[#1A1A1F]"
                        >
                          <img
                            src={project.imageSrc}
                            alt={project.title}
                            width={808}
                            height={632}
                            onError={(e) => {
                              const target = e.currentTarget;
                              if (target.src !== project.fallbackImageSrc) {
                                target.src = project.fallbackImageSrc;
                              }
                            }}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="absolute bottom-1.5 left-1.5 rounded bg-[#0A0A0B]/85 px-1.5 py-0.5 font-mono text-[10px] text-[#F4F1EA] tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>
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
