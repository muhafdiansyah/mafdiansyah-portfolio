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
import { IT_CORE_RESPONSIBILITIES, IT_PROJECTS } from "@/data/itProjects";
import {
  BlueprintSchematic,
  ITPlaceholderThumb,
} from "@/components/it/ITPlaceholderVisual";
import { FadeUp, MaskedLine } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { LottieAccent } from "@/components/effects/LottieAccent";
import { RADAR_LOTTIE } from "@/data/lottieAnimations";
import { RichText } from "@/components/RichText";

export function ITPortfolioClient() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightbox, setLightbox] = useState<{
    projectIdx: number;
    slotIdx: number;
  } | null>(null);

  // Live viewport-relative Scroll-Spy for the sticky Case Study Index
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

  // Lightbox keyboard controls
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
      {/* Clean Matte Page Hero */}
      <section className="border-b border-[#F4F1EA]/10 pb-12 md:pb-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#A39E95] hover:text-[#62C5D8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to overview</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#62C5D8] mb-3">
                Main portfolio · 01 · QUICK Traktor
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-[3.6rem] font-bold tracking-[-0.04em] leading-[0.98]">
                <MaskedLine>System Analysis &amp;</MaskedLine>
                <MaskedLine delay={0.1}>
                  Project{" "}
                  <span className="font-serif italic font-normal text-[#62C5D8]">
                    Management
                  </span>
                </MaskedLine>
              </h1>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#A39E95] leading-relaxed">
                A concise recap of{" "}
                <strong className="font-semibold text-[#F4F1EA]">
                  software projects I managed and analyzed at QUICK Traktor
                </strong>
                , covering{" "}
                <strong className="font-semibold text-[#F4F1EA]">
                  ERP rebranding, Android modules, UI standardization, AI UI templates
                </strong>
                , and internal tools.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#F4F1EA]/12 bg-[#0E1319] p-5">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <LottieAccent animationData={RADAR_LOTTIE} className="w-6 h-6" />
                  <p className="font-mono text-xs text-[#62C5D8]">
                    Core unit role · Standardization &amp; Training
                  </p>
                </div>
                <ul className="space-y-2 text-xs text-[#A39E95] leading-relaxed">
                  {IT_CORE_RESPONSIBILITIES.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#62C5D8] shrink-0" />
                      <span>
                        <RichText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Sticky Scroll-Spy Index + Compact Case Studies */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Scroll-Spy Index Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-5">
            <div className="glass-panel rounded-2xl border border-[#F4F1EA]/14 p-4">
              <div className="flex items-center justify-between mb-3 px-2">
                <p className="font-mono text-xs text-[#62C5D8]">Case study index</p>
                <span className="font-mono text-xs text-[#6E6A63] tabular-nums">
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
                      className={`relative w-full text-left rounded-xl px-3 py-2 transition-colors duration-200 flex items-baseline gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62C5D8] ${
                        active
                          ? "bg-[#62C5D8]/14 text-[#F4F1EA] border border-[#62C5D8]/40"
                          : "text-[#A39E95] hover:bg-[#F4F1EA]/5 hover:text-[#F4F1EA] border border-transparent"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs shrink-0 tabular-nums ${
                          active ? "text-[#62C5D8] font-semibold" : "text-[#6E6A63]"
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
              <p className="font-mono text-xs text-[#6E6A63]">Other portfolios</p>
              <Link
                href="/projects/motion"
                className="flex items-center justify-between text-xs text-[#F4F1EA] hover:text-[#E85D3F] transition-colors py-1"
              >
                <span>Motion Design &amp; Video Editing</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/projects/uiux"
                className="flex items-center justify-between text-xs text-[#A39E95] hover:text-[#F4F1EA] transition-colors py-1"
              >
                <span>UI/UX Design</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>

          {/* Compact Case Studies */}
          <div className="lg:col-span-9 space-y-10">
            {IT_PROJECTS.map((project, idx) => {
              const prevProject = idx > 0 ? IT_PROJECTS[idx - 1] : null;
              const nextProject =
                idx < IT_PROJECTS.length - 1 ? IT_PROJECTS[idx + 1] : null;

              return (
                <FadeUp key={project.slug}>
                  <SpotlightCard
                    spotlightColor="rgba(98, 197, 216, 0.08)"
                    className="rounded-2xl border border-[#F4F1EA]/12 bg-[#0D1116]"
                  >
                    <article id={project.slug} className="scroll-mt-24">
                      {/* Header */}
                      <div className="p-5 sm:p-7 border-b border-[#F4F1EA]/10 bg-[#0F141A]">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-semibold text-[#62C5D8] tabular-nums">
                              {project.index} / 07
                            </span>
                            <span className="h-px w-5 bg-[#F4F1EA]/20" />
                            <span className="font-mono text-xs text-[#A39E95]">
                              {project.domain}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-[#6E6A63]">
                            {project.organization}
                          </span>
                        </div>

                        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F4F1EA]">
                          {project.title}
                        </h2>

                        <p className="mt-2.5 text-sm text-[#A39E95] leading-relaxed">
                          <RichText text={project.overview} />
                        </p>

                        {/* Role & Team */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#62C5D8]/28 bg-[#0A0F14] px-3 py-1.5 text-xs text-[#F4F1EA]">
                            <Layers className="w-3.5 h-3.5 text-[#62C5D8]" />
                            <span className="text-[#62C5D8] font-mono text-[11px]">
                              Role:
                            </span>
                            <span>{project.role}</span>
                          </div>
                          {project.teamComposition && (
                            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#F4F1EA]/12 bg-[#0A0E12] px-3 py-1.5 text-xs text-[#D6D2C9]">
                              <Users className="w-3.5 h-3.5 text-[#A39E95]" />
                              <span className="text-[#A39E95] font-mono text-[11px]">
                                Team:
                              </span>
                              <span>{project.teamComposition}</span>
                            </div>
                          )}
                        </div>

                        {/* Horizontal Disciplined Metric Row */}
                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {project.impactMetrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="group rounded-xl border border-[#F4F1EA]/10 bg-[#131920] px-3.5 py-2.5 flex items-center gap-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#62C5D8]/45"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A0E13] border border-[#62C5D8]/20 text-[#62C5D8]">
                                <TrendingUp className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="font-display text-lg font-semibold leading-tight text-[#F4F1EA] tabular-nums">
                                  {metric.value}
                                </p>
                                <p className="text-[11px] text-[#A39E95] mt-0.5 leading-snug">
                                  {metric.label}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Body */}
                      <div className="p-5 sm:p-7 space-y-6">
                        <p className="text-xs sm:text-sm text-[#A39E95] leading-relaxed border-l border-[#62C5D8]/45 pl-3.5">
                          <span className="font-mono text-xs text-[#62C5D8] mr-2">
                            Context:
                          </span>
                          <RichText text={project.businessContext} />
                        </p>

                        {/* Compact 3-Column Visual Documentation Grid */}
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-mono text-xs text-[#A39E95]">
                              Visual placeholders (click any frame to enlarge)
                            </p>
                            <span className="font-mono text-xs text-[#6E6A63] tabular-nums">
                              3 slots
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

                        {/* Responsibilities & Deliverables */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="rounded-xl border border-[#F4F1EA]/10 bg-[#0A0E13] p-4">
                            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A39E95] mb-3">
                              <FileText className="w-3.5 h-3.5 text-[#62C5D8]" />
                              <span>What I did</span>
                            </p>
                            <ul className="space-y-2">
                              {project.responsibilities.map((item, rIdx) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D6D2C9] leading-relaxed"
                                >
                                  <span className="font-mono text-[11px] text-[#6E6A63] mt-0.5 shrink-0 tabular-nums">
                                    0{rIdx + 1}
                                  </span>
                                  <span>
                                    <RichText text={item} />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-xl border border-[#62C5D8]/20 bg-[#0A1016] p-4 flex flex-col justify-between gap-4">
                            <div>
                              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#62C5D8] mb-3">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Results &amp; deliverables</span>
                              </p>
                              <ul className="space-y-2">
                                {project.deliverables.map((del) => (
                                  <li
                                    key={del}
                                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[#F4F1EA] leading-relaxed"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#62C5D8] shrink-0" />
                                    <span>
                                      <RichText text={del} />
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-3 border-t border-[#F4F1EA]/10 flex flex-wrap gap-1.5">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md border border-[#F4F1EA]/10 bg-[#0E1319] px-2.5 py-0.5 font-mono text-[11px] text-[#A39E95]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Prev / Next Navigation */}
                        <div className="pt-4 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-3">
                          {prevProject ? (
                            <button
                              type="button"
                              onClick={() => scrollToProject(prevProject.slug, idx - 1)}
                              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A39E95] hover:text-[#62C5D8] transition-colors"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              <span>
                                {prevProject.index} {prevProject.shortTitle}
                              </span>
                            </button>
                          ) : (
                            <Link
                              href="/"
                              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A39E95] hover:text-[#62C5D8] transition-colors"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              <span>Overview</span>
                            </Link>
                          )}

                          {nextProject ? (
                            <button
                              type="button"
                              onClick={() => scrollToProject(nextProject.slug, idx + 1)}
                              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F4F1EA] hover:text-[#62C5D8] transition-colors"
                            >
                              <span>
                                {nextProject.index} {nextProject.shortTitle}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <Link
                              href="/projects/motion"
                              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E85D3F] hover:text-[#F4F1EA] transition-colors"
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

      {/* Lightbox Modal (One of 2 permitted backdrop-blur surfaces) */}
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
              initial={{ opacity: 0, scale: 0.96, y: 10, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.96, y: 8, filter: "blur(6px)" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl border border-[#62C5D8]/30 bg-[#0C1016] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#F4F1EA]/10 bg-[#080B0F]">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-[#62C5D8] tabular-nums">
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
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F4F1EA]/18 text-[#F4F1EA] hover:border-[#E85D3F] hover:text-[#E85D3F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative aspect-[16/9] w-full bg-tech-grid flex items-center justify-center p-5 sm:p-8">
                {activeLightboxSlot.imageSrc ? (
                  <img
                    src={activeLightboxSlot.imageSrc}
                    alt={activeLightboxSlot.label}
                    width={1280}
                    height={720}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <BlueprintSchematic kind={activeLightboxSlot.diagramKind} />
                )}

                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      ...lightbox,
                      slotIdx: (lightbox.slotIdx + 2) % 3,
                    })
                  }
                  aria-label="Previous visual"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EA]/20 bg-[#0A0A0B]/85 text-[#F4F1EA] hover:border-[#62C5D8] hover:text-[#62C5D8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62C5D8]"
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EA]/20 bg-[#0A0A0B]/85 text-[#F4F1EA] hover:border-[#62C5D8] hover:text-[#62C5D8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62C5D8]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="px-5 py-3.5 border-t border-[#F4F1EA]/10 bg-[#080B0F] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#A39E95]">{activeLightboxSlot.caption}</p>
                <span className="rounded border border-[#F4F1EA]/12 px-2.5 py-0.5 font-mono text-[11px] text-[#A39E95]">
                  {activeLightboxSlot.imageSrc ? "Verified asset" : "Visual placeholder"}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
