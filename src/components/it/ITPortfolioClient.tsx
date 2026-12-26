"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Layers,
  Users,
} from "lucide-react";
import { IT_CORE_RESPONSIBILITIES, IT_PROJECTS } from "@/data/itProjects";
import { ITPlaceholderVisual } from "@/components/it/ITPlaceholderVisual";
import { FadeUp, MaskedLine } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

export function ITPortfolioClient() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const scrollToProject = (slug: string, idx: number) => {
    setSelectedIndex(idx);
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#090C10] text-[#F4F1EA] pt-24 md:pt-28">
      {/* Page Hero */}
      <section className="relative border-b border-[#F4F1EA]/10 overflow-hidden pb-16 md:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[10%] h-96 w-96 rounded-full bg-[#62C5D8]/14 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A19C92] hover:text-[#62C5D8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#62C5D8] mb-4">
                Primary Portfolio · 01 // QUICK Traktor
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.04em] leading-[0.98]">
                <MaskedLine>System Analysis &amp;</MaskedLine>
                <MaskedLine delay={0.1}>
                  Project{" "}
                  <span className="font-serif italic font-normal text-[#62C5D8]">
                    Management
                  </span>
                </MaskedLine>
              </h1>
              <p className="mt-6 max-w-2xl text-base md:text-lg text-[#A19C92] leading-relaxed">
                Seven structured software case studies spanning enterprise ERP
                modernization, Web &amp; Android UI standardization, AI-driven front-end
                systems, and internal ICT operations—documented directly from my
                project recap and CV.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#62C5D8]/22 bg-[#0D1218]/90 backdrop-blur-md p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#62C5D8] mb-3">
                  Core Unit Mandate · Standardization &amp; Training
                </p>
                <ul className="space-y-2.5 text-xs text-[#D6D2C9] leading-relaxed">
                  {IT_CORE_RESPONSIBILITIES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#62C5D8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Transparent Visual Placeholder Notice */}
          <div className="mt-10 rounded-xl border border-[#F4F1EA]/12 bg-[#0E1319]/80 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#A19C92]">
              <span className="font-mono uppercase tracking-wider text-[#62C5D8] mr-2">
                Confidentiality Note:
              </span>
              Internal enterprise screens are represented by three intentional schematic
              placeholder frames per project (Primary, Supporting 01, Supporting 02)
              ready for verified screenshot replacement.
            </p>
            <span className="font-mono text-[11px] text-[#69655E]">
              7 Case Studies · 21 Visual Slots
            </span>
          </div>
        </div>
      </section>

      {/* Main Editorial Layout: Sticky Index Rail + Full Case Studies */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Index Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-2xl border border-[#F4F1EA]/12 bg-[#0D1116] p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#62C5D8] mb-4">
                Case Study Index
              </p>
              <nav aria-label="Case study index" className="space-y-1">
                {IT_PROJECTS.map((project, idx) => {
                  const active = selectedIndex === idx;
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      onClick={() => scrollToProject(project.slug, idx)}
                      className={`w-full text-left rounded-xl px-3 py-2.5 transition-all flex items-baseline gap-3 ${
                        active
                          ? "bg-[#62C5D8]/14 text-[#F4F1EA] border border-[#62C5D8]/35"
                          : "text-[#A19C92] hover:bg-[#F4F1EA]/5 hover:text-[#F4F1EA] border border-transparent"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] shrink-0 ${
                          active ? "text-[#62C5D8]" : "text-[#69655E]"
                        }`}
                      >
                        {project.index}
                      </span>
                      <span className="text-xs font-medium leading-snug">
                        {project.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="rounded-2xl border border-[#F4F1EA]/10 bg-[#0D1116] p-5 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A19C92]">
                Explore Other Domains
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

          {/* Case Study Stream */}
          <div className="lg:col-span-9 space-y-20 md:space-y-28">
            {IT_PROJECTS.map((project, idx) => {
              const prevProject = idx > 0 ? IT_PROJECTS[idx - 1] : null;
              const nextProject =
                idx < IT_PROJECTS.length - 1 ? IT_PROJECTS[idx + 1] : null;

              return (
                <FadeUp key={project.slug}>
                  <SpotlightCard
                    spotlightColor="rgba(98, 197, 216, 0.11)"
                    className="rounded-3xl border border-[#F4F1EA]/12 bg-[#0D1116]"
                  >
                  <article
                    id={project.slug}
                    className="scroll-mt-24"
                  >
                    {/* Case Study Header */}
                    <div className="p-6 sm:p-9 lg:p-10 border-b border-[#F4F1EA]/10 bg-gradient-to-br from-[#10161E] to-[#0C1015]">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#62C5D8]">
                            CASE STUDY {project.index} / 07
                          </span>
                          <span className="h-px w-6 bg-[#F4F1EA]/20" />
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[#A19C92]">
                            {project.domain}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#69655E]">
                          {project.organization}
                        </span>
                      </div>

                      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F1EA]">
                        {project.title}
                      </h2>

                      <p className="mt-4 text-sm sm:text-base text-[#B6B1A7] leading-relaxed max-w-3xl">
                        {project.overview}
                      </p>

                      {/* Role & Team Bar */}
                      <div className="mt-6 flex flex-wrap gap-3">
                        <div className="inline-flex items-center gap-2 rounded-xl border border-[#62C5D8]/28 bg-[#62C5D8]/8 px-3.5 py-2 text-xs text-[#F4F1EA]">
                          <Layers className="w-3.5 h-3.5 text-[#62C5D8]" />
                          <span className="font-mono text-[10px] uppercase text-[#62C5D8]">
                            Role:
                          </span>
                          <span>{project.role}</span>
                        </div>
                        {project.teamComposition && (
                          <div className="inline-flex items-center gap-2 rounded-xl border border-[#F4F1EA]/12 bg-[#090C10] px-3.5 py-2 text-xs text-[#D6D2C9]">
                            <Users className="w-3.5 h-3.5 text-[#A19C92]" />
                            <span className="font-mono text-[10px] uppercase text-[#A19C92]">
                              Team:
                            </span>
                            <span>{project.teamComposition}</span>
                          </div>
                        )}
                      </div>

                      {/* Impact Metrics Strip */}
                      <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {project.impactMetrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-[#F4F1EA]/10 bg-[#090C10]/80 px-4 py-3.5"
                          >
                            <p className="font-display text-xl sm:text-2xl font-bold text-[#F4F1EA]">
                              {metric.value}
                            </p>
                            <p className="text-xs text-[#A19C92] mt-0.5">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Case Study Body */}
                    <div className="p-6 sm:p-9 lg:p-10 space-y-10">
                      {/* Context & Objectives */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        <div className="md:col-span-5 rounded-2xl border border-[#F4F1EA]/10 bg-[#090C10]/70 p-5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#62C5D8] mb-2.5">
                            Business Context &amp; Problem
                          </p>
                          <p className="text-sm text-[#D6D2C9] leading-relaxed">
                            {project.businessContext}
                          </p>
                        </div>

                        <div className="md:col-span-7 rounded-2xl border border-[#F4F1EA]/10 bg-[#090C10]/70 p-5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E85D3F] mb-3">
                            Project Objectives
                          </p>
                          <ul className="space-y-2.5">
                            {project.objectives.map((obj) => (
                              <li
                                key={obj}
                                className="flex items-start gap-2.5 text-sm text-[#D6D2C9] leading-relaxed"
                              >
                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E85D3F] shrink-0" />
                                <span>{obj}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* EXACTLY THREE VISUAL PLACEHOLDER SLOTS PER PROJECT */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19C92]">
                            Visual Documentation Slots (03 Frames)
                          </p>
                          <span className="font-mono text-[10px] text-[#69655E]">
                            Primary + 2 Supporting
                          </span>
                        </div>

                        {/* Slot 1: Primary Visual (Full Width) */}
                        <ITPlaceholderVisual
                          placeholder={project.placeholders[0]}
                          projectIndex={project.index}
                          isPrimary
                        />

                        {/* Slots 2 & 3: Supporting Visuals 01 & 02 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <ITPlaceholderVisual
                            placeholder={project.placeholders[1]}
                            projectIndex={project.index}
                          />
                          <ITPlaceholderVisual
                            placeholder={project.placeholders[2]}
                            projectIndex={project.index}
                          />
                        </div>
                      </div>

                      {/* Responsibilities & Deliverables */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                        <div>
                          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19C92] mb-4">
                            <FileText className="w-3.5 h-3.5 text-[#62C5D8]" />
                            <span>Responsibilities &amp; Contributions</span>
                          </p>
                          <ul className="space-y-3">
                            {project.responsibilities.map((item, rIdx) => (
                              <li
                                key={item}
                                className="flex items-start gap-3 text-sm text-[#D6D2C9] leading-relaxed"
                              >
                                <span className="font-mono text-[11px] text-[#69655E] mt-0.5 shrink-0">
                                  0{rIdx + 1}
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-2xl border border-[#62C5D8]/20 bg-[#0A1016] p-5 sm:p-6">
                          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#62C5D8] mb-4">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Tangible Deliverables &amp; Outputs</span>
                          </p>
                          <ul className="space-y-3">
                            {project.deliverables.map((del) => (
                              <li
                                key={del}
                                className="flex items-start gap-2.5 text-sm text-[#F4F1EA] leading-relaxed"
                              >
                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#62C5D8] shrink-0" />
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 pt-4 border-t border-[#F4F1EA]/10 flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-[#F4F1EA]/12 bg-[#0D1116] px-2.5 py-1 font-mono text-[10px] text-[#A19C92]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Previous / Next Case Study Navigation */}
                      <div className="pt-6 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-4">
                        {prevProject ? (
                          <button
                            type="button"
                            onClick={() => scrollToProject(prevProject.slug, idx - 1)}
                            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A19C92] hover:text-[#62C5D8] transition-colors"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>
                              Prev: {prevProject.index} {prevProject.shortTitle}
                            </span>
                          </button>
                        ) : (
                          <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A19C92] hover:text-[#62C5D8] transition-colors"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Overview</span>
                          </Link>
                        )}

                        {nextProject ? (
                          <button
                            type="button"
                            onClick={() => scrollToProject(nextProject.slug, idx + 1)}
                            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F4F1EA] hover:text-[#62C5D8] transition-colors"
                          >
                            <span>
                              Next: {nextProject.index} {nextProject.shortTitle}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <Link
                            href="/projects/motion"
                            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#E85D3F] hover:text-[#F4F1EA] transition-colors"
                          >
                            <span>Continue to Motion Design &amp; Video</span>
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
    </div>
  );
}
