"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Layers,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  IT_CORE_RESPONSIBILITIES,
  IT_PROJECTS,
  type ITProjectMetric,
} from "@/data/itProjects";
import {
  BlueprintSchematic,
  ITPlaceholderThumb,
} from "@/components/it/ITPlaceholderVisual";
import { FadeUp, MaskedLine } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

const METRIC_STYLES: Record<
  ITProjectMetric["accent"],
  { border: string; bg: string; value: string; dot: string }
> = {
  cyan: {
    border: "border-[#62C5D8]/35 hover:border-[#62C5D8]/80",
    bg: "bg-gradient-to-br from-[#62C5D8]/12 to-[#090C10]",
    value: "text-[#7CE0F3]",
    dot: "bg-[#62C5D8]",
  },
  ember: {
    border: "border-[#E85D3F]/35 hover:border-[#E85D3F]/80",
    bg: "bg-gradient-to-br from-[#E85D3F]/12 to-[#090C10]",
    value: "text-[#FF856B]",
    dot: "bg-[#E85D3F]",
  },
  gold: {
    border: "border-[#E5B869]/35 hover:border-[#E5B869]/80",
    bg: "bg-gradient-to-br from-[#E5B869]/12 to-[#090C10]",
    value: "text-[#FAD68F]",
    dot: "bg-[#E5B869]",
  },
  emerald: {
    border: "border-emerald-400/35 hover:border-emerald-400/80",
    bg: "bg-gradient-to-br from-emerald-400/12 to-[#090C10]",
    value: "text-emerald-300",
    dot: "bg-emerald-400",
  },
  violet: {
    border: "border-violet-400/35 hover:border-violet-400/80",
    bg: "bg-gradient-to-br from-violet-400/12 to-[#090C10]",
    value: "text-violet-300",
    dot: "bg-violet-400",
  },
};

export function ITPortfolioClient() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightbox, setLightbox] = useState<{
    projectIdx: number;
    slotIdx: number;
  } | null>(null);

  // Live Scroll-Spy for the sticky Case Study Index (viewport-relative so nested wrappers never break offsetTop)
  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      const threshold = Math.min(260, window.innerHeight * 0.34);
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;

      if (nearBottom) {
        setActiveIndex(IT_PROJECTS.length - 1);
        return;
      }

      let currentIdx = 0;
      for (let idx = 0; idx < IT_PROJECTS.length; idx++) {
        const el = document.getElementById(IT_PROJECTS[idx].slug);
        if (!el) continue;
        const { top } = el.getBoundingClientRect();
        if (top <= threshold) {
          currentIdx = idx;
        }
      }
      setActiveIndex(currentIdx);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Lightbox keyboard navigation (Escape, Left, Right)
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev ? { ...prev, slotIdx: (prev.slotIdx + 1) % 3 } : null
        );
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev ? { ...prev, slotIdx: (prev.slotIdx + 2) % 3 } : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const scrollToProject = (slug: string, idx: number) => {
    setActiveIndex(idx);
    const el = document.getElementById(slug);
    if (!el) return;
    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo: (t: HTMLElement, opts?: { offset?: number }) => void };
      }
    ).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -92 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeLightboxProject = lightbox ? IT_PROJECTS[lightbox.projectIdx] : null;
  const activeLightboxSlot =
    lightbox && activeLightboxProject
      ? activeLightboxProject.placeholders[lightbox.slotIdx]
      : null;

  return (
    <div className="min-h-screen bg-[#090C10] text-[#F4F1EA] pt-24 md:pt-28">
      {/* Compact Page Hero */}
      <section className="relative border-b border-[#F4F1EA]/10 overflow-hidden pb-12 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[10%] h-80 w-80 rounded-full bg-[#62C5D8]/14 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A19C92] hover:text-[#7CE0F3] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#7CE0F3] mb-3">
                Main Portfolio · 01 // QUICK Traktor
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-[3.6rem] font-bold tracking-[-0.04em] leading-[0.98]">
                <MaskedLine>System Analysis &amp;</MaskedLine>
                <MaskedLine delay={0.1}>
                  Project{" "}
                  <span className="font-serif italic font-normal text-[#7CE0F3]">
                    Management
                  </span>
                </MaskedLine>
              </h1>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#A19C92] leading-relaxed">
                A concise recap of 7 software projects I managed and analyzed at QUICK
                Traktor — covering ERP rebranding, Android modules, UI standardization,
                AI UI templates, and internal tools.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#62C5D8]/24 bg-[#0D1218]/90 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CE0F3] mb-2.5">
                  Core Unit Role · Standardization &amp; Training
                </p>
                <ul className="space-y-2 text-xs text-[#D6D2C9] leading-relaxed">
                  {IT_CORE_RESPONSIBILITIES.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#62C5D8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Case Study Layout: Scroll-Spy Index + Dense Scannable Case Studies */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Scroll-Spy Index Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl border border-[#F4F1EA]/12 bg-[#0D1116] p-4">
              <div className="flex items-center justify-between mb-3 px-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7CE0F3]">
                  Case Study Index
                </p>
                <span className="font-mono text-[10px] text-[#8E8A82]">
                  {String(activeIndex + 1).padStart(2, "0")} / 07
                </span>
              </div>
              <nav aria-label="Case study index" className="space-y-1">
                {IT_PROJECTS.map((project, idx) => {
                  const active = activeIndex === idx;
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      onClick={() => scrollToProject(project.slug, idx)}
                      className={`relative w-full text-left rounded-xl px-3 py-2 transition-all flex items-baseline gap-2.5 ${
                        active
                          ? "bg-[#62C5D8]/16 text-[#F4F1EA] border border-[#62C5D8]/45"
                          : "text-[#A19C92] hover:bg-[#F4F1EA]/5 hover:text-[#F4F1EA] border border-transparent"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] shrink-0 ${
                          active ? "text-[#7CE0F3] font-semibold" : "text-[#69655E]"
                        }`}
                      >
                        {project.index}
                      </span>
                      <span className="text-xs font-medium leading-snug truncate">
                        {project.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="rounded-2xl border border-[#F4F1EA]/10 bg-[#0D1116] p-4 space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E8A82]">
                Other Portfolios
              </p>
              <Link
                href="/projects/motion"
                className="flex items-center justify-between text-xs text-[#F4F1EA] hover:text-[#E85D3F] transition-colors py-1"
              >
                <span>Motion Design &amp; Video Editing</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/projects/uiux"
                className="flex items-center justify-between text-xs text-[#A19C92] hover:text-[#F4F1EA] transition-colors py-1"
              >
                <span>UI/UX Design</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>

          {/* Compact Case Studies Column */}
          <div className="lg:col-span-9 space-y-10 md:space-y-12">
            {IT_PROJECTS.map((project, idx) => {
              const prevProject = idx > 0 ? IT_PROJECTS[idx - 1] : null;
              const nextProject =
                idx < IT_PROJECTS.length - 1 ? IT_PROJECTS[idx + 1] : null;

              return (
                <FadeUp key={project.slug}>
                  <SpotlightCard
                    spotlightColor="rgba(98, 197, 216, 0.1)"
                    className="rounded-2xl border border-[#F4F1EA]/12 bg-[#0D1116]"
                  >
                    <article id={project.slug} className="scroll-mt-24">
                      {/* Compact Header */}
                      <div className="p-5 sm:p-7 border-b border-[#F4F1EA]/10 bg-gradient-to-br from-[#10161E] to-[#0C1015]">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-semibold text-[#7CE0F3]">
                              {project.index} / 07
                            </span>
                            <span className="h-px w-5 bg-[#F4F1EA]/20" />
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#A19C92]">
                              {project.domain}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-[#8E8A82]">
                            {project.organization}
                          </span>
                        </div>

                        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F4F1EA]">
                          {project.title}
                        </h2>

                        <p className="mt-2.5 text-sm text-[#B6B1A7] leading-relaxed">
                          {project.overview}
                        </p>

                        {/* Role, Team & Context Bar */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#62C5D8]/30 bg-[#62C5D8]/10 px-3 py-1.5 text-xs text-[#F4F1EA]">
                            <Layers className="w-3.5 h-3.5 text-[#7CE0F3]" />
                            <span className="text-[#7CE0F3] font-mono text-[10px] uppercase">
                              Role:
                            </span>
                            <span>{project.role}</span>
                          </div>
                          {project.teamComposition && (
                            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#F4F1EA]/12 bg-[#090C10] px-3 py-1.5 text-xs text-[#D6D2C9]">
                              <Users className="w-3.5 h-3.5 text-[#A19C92]" />
                              <span className="text-[#A19C92] font-mono text-[10px] uppercase">
                                Team:
                              </span>
                              <span>{project.teamComposition}</span>
                            </div>
                          )}
                        </div>

                        {/* Colorful Key Indicator Tiles */}
                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {project.impactMetrics.map((metric) => {
                            const style = METRIC_STYLES[metric.accent];
                            return (
                              <motion.div
                                key={metric.label}
                                whileHover={{ y: -3, scale: 1.015 }}
                                transition={{ type: "spring", stiffness: 360, damping: 22 }}
                                className={`group rounded-xl border ${style.border} ${style.bg} px-3.5 py-2.5 flex items-center gap-3 transition-colors`}
                              >
                                <span
                                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4F1EA]/6 ${style.value} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
                                >
                                  <TrendingUp className="w-4 h-4" />
                                </span>
                                <div className="min-w-0">
                                  <p
                                    className={`font-display text-lg font-bold leading-tight ${style.value}`}
                                  >
                                    {metric.value}
                                  </p>
                                  <p className="text-[11px] text-[#C8C3B8] mt-0.5 leading-snug">
                                    {metric.label}
                                  </p>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Compact Body (No Project Objectives) */}
                      <div className="p-5 sm:p-7 space-y-6">
                        {/* Context Callout */}
                        <p className="text-xs sm:text-sm text-[#A19C92] leading-relaxed border-l-2 border-[#62C5D8]/45 pl-3.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#7CE0F3] mr-2">
                            Context:
                          </span>
                          {project.businessContext}
                        </p>

                        {/* Compact 3-Column Visual Documentation Grid (Click to Open Lightbox) */}
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A19C92]">
                              Visual Placeholders (Click any frame to enlarge)
                            </p>
                            <span className="font-mono text-[10px] text-[#69655E]">
                              3 Slots
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {project.placeholders.map((slot, slotIdx) => (
                              <ITPlaceholderThumb
                                key={slot.slot}
                                placeholder={slot}
                                projectIndex={project.index}
                                onOpen={() =>
                                  setLightbox({ projectIdx: idx, slotIdx })
                                }
                              />
                            ))}
                          </div>
                        </div>

                        {/* Concise Responsibilities & Deliverables Split */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="rounded-xl border border-[#F4F1EA]/10 bg-[#0A0E13] p-4">
                            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A19C92] mb-3">
                              <FileText className="w-3.5 h-3.5 text-[#7CE0F3]" />
                              <span>What I Did</span>
                            </p>
                            <ul className="space-y-2">
                              {project.responsibilities.map((item, rIdx) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D6D2C9] leading-relaxed"
                                >
                                  <span className="font-mono text-[10px] text-[#69655E] mt-0.5 shrink-0">
                                    0{rIdx + 1}
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-xl border border-[#62C5D8]/22 bg-[#091017] p-4 flex flex-col justify-between gap-4">
                            <div>
                              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CE0F3] mb-3">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Results &amp; Deliverables</span>
                              </p>
                              <ul className="space-y-2">
                                {project.deliverables.map((del) => (
                                  <li
                                    key={del}
                                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[#F4F1EA] leading-relaxed"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#62C5D8] shrink-0" />
                                    <span>{del}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-3 border-t border-[#F4F1EA]/10 flex flex-wrap gap-1.5">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-[#F4F1EA]/12 bg-[#0D1116] px-2.5 py-0.5 font-mono text-[10px] text-[#A19C92]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Compact Prev / Next Footer */}
                        <div className="pt-4 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-3">
                          {prevProject ? (
                            <button
                              type="button"
                              onClick={() => scrollToProject(prevProject.slug, idx - 1)}
                              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A19C92] hover:text-[#7CE0F3] transition-colors"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              <span>
                                {prevProject.index} {prevProject.shortTitle}
                              </span>
                            </button>
                          ) : (
                            <Link
                              href="/"
                              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A19C92] hover:text-[#7CE0F3] transition-colors"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              <span>Overview</span>
                            </Link>
                          )}

                          {nextProject ? (
                            <button
                              type="button"
                              onClick={() => scrollToProject(nextProject.slug, idx + 1)}
                              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F4F1EA] hover:text-[#7CE0F3] transition-colors"
                            >
                              <span>
                                {nextProject.index} {nextProject.shortTitle}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <Link
                              href="/projects/motion"
                              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#FF856B] hover:text-[#F4F1EA] transition-colors"
                            >
                              <span>Next: Motion Design &amp; Video</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Overlay Modal for Visual Documentation */}
      <AnimatePresence>
        {lightbox && activeLightboxProject && activeLightboxSlot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] bg-[#05070A]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxSlot.label}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl border border-[#62C5D8]/35 bg-[#0C1016] overflow-hidden shadow-2xl"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#F4F1EA]/10 bg-[#080B0F]">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CE0F3]">
                    {activeLightboxProject.title} · {activeLightboxSlot.slot} (
                    {lightbox.slotIdx + 1}/3)
                  </p>
                  <p className="text-sm font-semibold text-[#F4F1EA] truncate mt-0.5">
                    {activeLightboxSlot.label}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close visual preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F4F1EA]/18 text-[#F4F1EA] hover:border-[#E85D3F] hover:text-[#E85D3F] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Lightbox Visual Canvas */}
              <div className="relative aspect-[16/9] w-full bg-tech-grid flex items-center justify-center p-5 sm:p-8">
                {activeLightboxSlot.imageSrc ? (
                  <img
                    src={activeLightboxSlot.imageSrc}
                    alt={activeLightboxSlot.label}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <BlueprintSchematic kind={activeLightboxSlot.diagramKind} />
                )}

                {/* Prev / Next Slot Controls */}
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      ...lightbox,
                      slotIdx: (lightbox.slotIdx + 2) % 3,
                    })
                  }
                  aria-label="Previous visual"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EA]/20 bg-[#0A0A0C]/80 text-[#F4F1EA] hover:border-[#62C5D8] hover:text-[#7CE0F3] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      ...lightbox,
                      slotIdx: (lightbox.slotIdx + 1) % 3,
                    })
                  }
                  aria-label="Next visual"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EA]/20 bg-[#0A0A0C]/80 text-[#F4F1EA] hover:border-[#62C5D8] hover:text-[#7CE0F3] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Footer */}
              <div className="px-5 py-3.5 border-t border-[#F4F1EA]/10 bg-[#080B0F] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#A19C92]">{activeLightboxSlot.caption}</p>
                <span className="rounded border border-[#F4F1EA]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#8E8A82]">
                  {activeLightboxSlot.imageSrc ? "Verified Asset" : "Visual Placeholder"}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
