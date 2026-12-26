"use client";

import React from "react";
import { ArrowUpRight, Award, BookOpen, GraduationCap } from "lucide-react";
import { ACTIVITIES, CERTIFICATIONS, EDUCATION } from "@/data/profile";
import { FadeUp, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-24 md:py-32 border-b border-[#F4F1EA]/10 bg-[#0D0D10]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <SectionHeading
            index="03"
            eyebrow="Education & Foundations"
            title={
              <>
                Academic{" "}
                <span className="font-serif italic font-normal text-[#F4F1EA]">
                  grounding
                </span>
              </>
            }
            description="Trained in software engineering, architecture, and human-computer interaction at Universitas Gadjah Mada."
          />
        </FadeUp>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary UGM Degree Monograph */}
          <FadeUp className="lg:col-span-7">
            <SpotlightCard
              spotlightColor="rgba(229, 184, 105, 0.12)"
              className="h-full rounded-2xl border border-[#F4F1EA]/12 bg-[#121216] p-6 sm:p-8 lg:p-10"
            >
            <div className="h-full flex flex-col justify-between gap-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85D3F]">
                    <GraduationCap className="w-4 h-4" />
                    <span>{EDUCATION.period}</span>
                  </span>
                  <span className="rounded-full border border-[#E5B869]/35 bg-[#E5B869]/10 px-3.5 py-1 font-mono text-[11px] text-[#E5B869]">
                    GPA {EDUCATION.gpa} · Cum Laude
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F1EA]">
                  {EDUCATION.institution}
                </h3>
                <p className="mt-2 text-base sm:text-lg text-[#D6D2C9]">
                  {EDUCATION.degree}
                </p>
                <p className="mt-1 font-mono text-xs text-[#69655E] uppercase tracking-wider">
                  {EDUCATION.location} · {EDUCATION.honor}
                </p>

                {/* Undergraduate Thesis Highlight */}
                <div className="mt-8 rounded-xl border border-[#F4F1EA]/10 bg-[#0A0A0C]/80 p-5">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#62C5D8]">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Undergraduate Thesis</span>
                    </span>
                    <a
                      href={EDUCATION.thesisBehanceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A19C92] hover:text-[#E85D3F] transition-colors"
                    >
                      <span>View UI Prototype</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#F4F1EA] leading-relaxed font-serif italic">
                    &ldquo;{EDUCATION.thesis}&rdquo;
                  </p>
                </div>
              </div>

              {/* Relevant Coursework */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#69655E] mb-3">
                  Core Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-[#F4F1EA]/12 bg-[#0A0A0C]/60 px-3 py-1 text-xs text-[#B6B1A7]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            </SpotlightCard>
          </FadeUp>

          {/* Right Column: Certifications + Leadership Activities */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <FadeUp delay={0.08}>
              <SpotlightCard
                spotlightColor="rgba(232, 93, 63, 0.12)"
                className="rounded-2xl border border-[#F4F1EA]/12 bg-[#121216] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85D3F]">
                    <Award className="w-4 h-4" />
                    <span>Certifications</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#69655E]">
                    2021 — 2024
                  </span>
                </div>

                <ul className="divide-y divide-[#F4F1EA]/10">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={`${cert.title}-${cert.year}`}
                      className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#F4F1EA]">
                          {cert.title}
                          {cert.detail && (
                            <span className="ml-2 font-mono text-xs text-[#62C5D8]">
                              ({cert.detail})
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-[#A19C92]">{cert.issuer}</p>
                      </div>
                      <span className="font-mono text-xs text-[#69655E] shrink-0">
                        {cert.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </FadeUp>

            <FadeUp delay={0.14}>
              <SpotlightCard
                spotlightColor="rgba(98, 197, 216, 0.11)"
                className="rounded-2xl border border-[#F4F1EA]/12 bg-[#121216] p-6 sm:p-7"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19C92] mb-5">
                  Campus Leadership &amp; Production
                </p>
                <div className="space-y-4">
                  {ACTIVITIES.map((act) => (
                    <div
                      key={act.organization}
                      className="border-l-2 border-[#F4F1EA]/15 pl-4 hover:border-[#E85D3F] transition-colors"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-[#F4F1EA]">
                          {act.role}
                        </p>
                        <span className="font-mono text-[10px] text-[#69655E]">
                          {act.period}
                        </span>
                      </div>
                      <p className="text-xs text-[#E85D3F]/90 mt-0.5">
                        {act.organization}
                      </p>
                      <p className="text-xs text-[#A19C92] mt-1 leading-relaxed">
                        {act.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
