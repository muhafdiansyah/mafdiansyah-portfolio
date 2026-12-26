"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { UIUX_PROJECTS } from "@/data/uiuxProjects";
import { PROFILE } from "@/data/profile";
import { FadeUp, MaskedLine } from "@/components/MotionPrimitives";
import { TiltCard } from "@/components/effects/TiltCard";

const FILTERS = ["All Works", "Web & Dashboard", "Mobile App"] as const;

export function UIUXPortfolioClient() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Works");

  const filtered =
    filter === "All Works"
      ? UIUX_PROJECTS
      : UIUX_PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-[#F3EFE7] text-[#121215] pt-24 md:pt-28">
      {/* Gallery Header */}
      <section className="relative border-b border-[#121215]/12 bg-gallery-grid pb-16 md:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#5A564E] hover:text-[#121215] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </Link>

            <a
              href={PROFILE.contacts.behance.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#121215]/20 bg-[#FAF8F3] px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#121215] hover:bg-[#121215] hover:text-[#F3EFE7] transition-colors"
            >
              <span>Behance Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#E85D3F] mb-4">
                <Layers className="w-3.5 h-3.5" />
                <span>Supporting Portfolio · 03 // Behance Archive</span>
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[0.98] text-[#121215]">
                <MaskedLine>UI/UX</MaskedLine>
                <MaskedLine delay={0.1}>
                  <span className="font-serif italic font-normal text-[#E85D3F]">
                    Design
                  </span>{" "}
                  Archive
                </MaskedLine>
              </h1>
              <p className="mt-5 max-w-2xl text-base md:text-lg text-[#5A564E] leading-relaxed">
                Seven published interface explorations and product concepts from my
                Behance portfolio—spanning web dashboards, mobile apps, and my UGM
                User-Centered Design undergraduate thesis prototype.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
              {FILTERS.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                      active
                        ? "bg-[#121215] text-[#F3EFE7]"
                        : "border border-[#121215]/18 bg-[#FAF8F3] text-[#5A564E] hover:text-[#121215]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Exhibition Gallery Grid */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
          {filtered.map((project, idx) => {
            const isHeroSpan = idx === 0 && filter === "All Works";

            return (
              <FadeUp
                key={project.id}
                delay={(idx % 3) * 0.06}
                className={isHeroSpan ? "md:col-span-12" : "md:col-span-6"}
              >
                <TiltCard
                  maxTilt={isHeroSpan ? 2.5 : 4.5}
                  glareColor="rgba(232, 93, 63, 0.09)"
                  className="h-full rounded-3xl"
                >
                <a
                  href={project.behanceUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="BEHANCE"
                  className={`group block h-full rounded-3xl border border-[#121215]/12 bg-[#FAF8F3] overflow-hidden transition-all duration-500 hover:border-[#121215]/35 hover:shadow-[0_24px_60px_-24px_rgba(18,18,21,0.18)] ${
                    isHeroSpan ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
                  }`}
                >
                  {/* Visual Presentation Frame */}
                  <div
                    className={`relative overflow-hidden bg-[#E7E2D7] ${
                      isHeroSpan
                        ? "lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px]"
                        : "aspect-[4/3]"
                    }`}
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
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-[#FAF8F3]/90 backdrop-blur-md border border-[#121215]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#121215]">
                      {project.index} · {project.category}
                    </span>
                  </div>

                  {/* Metadata Column */}
                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                      isHeroSpan ? "lg:col-span-5" : "flex-1"
                    }`}
                  >
                    <div>
                      {isHeroSpan && (
                        <span className="inline-block rounded-full bg-[#E85D3F]/12 text-[#C84427] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] mb-3">
                          UGM Undergraduate Thesis Prototype
                        </span>
                      )}

                      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#121215] group-hover:text-[#E85D3F] transition-colors leading-tight">
                        {project.title}
                      </h2>

                      {project.contextNote && (
                        <p className="mt-3 text-sm text-[#5A564E] leading-relaxed">
                          {project.contextNote}
                        </p>
                      )}

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#121215]/12 bg-[#F3EFE7] px-3 py-1 text-[11px] text-[#5A564E]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#121215]/10 flex items-center justify-between gap-3">
                      <div className="font-mono text-[11px] text-[#5A564E]">
                        Tools:{" "}
                        <span className="text-[#121215] font-medium">
                          {project.tools.join(" · ")}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#121215] group-hover:text-[#E85D3F] transition-colors shrink-0">
                        <span>Behance</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </a>
                </TiltCard>
              </FadeUp>
            );
          })}
        </div>

        {/* Cross-Navigation Back to Flagship Portfolios */}
        <div className="mt-16 pt-10 border-t border-[#121215]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#5A564E]">
            Explore my two primary disciplines:
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects/it"
              className="inline-flex items-center gap-2 rounded-full bg-[#121215] px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#F3EFE7] hover:bg-[#E85D3F] transition-colors"
            >
              <span>System Analysis &amp; Project Management</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/projects/motion"
              className="inline-flex items-center gap-2 rounded-full border border-[#121215]/25 px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#121215] hover:bg-[#121215] hover:text-[#F3EFE7] transition-colors"
            >
              <span>Motion Design &amp; Video Editing</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
