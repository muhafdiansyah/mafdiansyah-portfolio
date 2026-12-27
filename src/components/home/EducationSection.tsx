"use client";

import React from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarRange,
  GraduationCap,
  Trophy,
} from "lucide-react";
import { ACTIVITIES, CERTIFICATIONS, EDUCATION } from "@/data/profile";
import { FadeUp, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { RoughHighlight } from "@/components/effects/RoughHighlight";
import { RichText } from "@/components/RichText";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-24 md:py-28 bg-[#0A0A0B]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <SectionHeading
            index="03"
            eyebrow="Education"
            title={
              <>
                University{" "}
                <span className="font-serif italic font-normal text-[#F4F1EA]">
                  background
                </span>
              </>
            }
            description="Studied **Information Technology** at **Universitas Gadjah Mada** with a focus on **software engineering, architecture, and user experience**."
          />
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary UGM Degree Card */}
          <FadeUp className="lg:col-span-7">
            <SpotlightCard
              spotlightColor="rgba(244, 241, 234, 0.06)"
              className="h-full rounded-2xl border border-[#F4F1EA]/12 bg-[#111114] p-6 sm:p-8 lg:p-10"
            >
              <div className="h-full flex flex-col justify-between gap-7">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#E85D3F] mb-3">
                    <GraduationCap className="w-4 h-4" />
                    <span>Undergraduate degree</span>
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F1EA]">
                    {EDUCATION.institution}
                  </h3>
                  <p className="mt-2 text-base sm:text-lg text-[#D6D2C9]">
                    {EDUCATION.degree}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#6E6A63]">
                    {EDUCATION.location}
                  </p>

                  {/* Noticeable Horizontal Study Period & GPA Blocks */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="group rounded-xl border border-[#62C5D8]/35 bg-[#15181C] px-4 py-3.5 flex items-center gap-3.5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#62C5D8]/65">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0D1014] border border-[#62C5D8]/25 text-[#62C5D8]">
                        <CalendarRange className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-[#62C5D8]">
                          Study period
                        </p>
                        <p className="font-display text-base sm:text-lg font-semibold text-[#F4F1EA] leading-tight mt-0.5 tabular-nums">
                          {EDUCATION.enrolled} – {EDUCATION.graduated}
                        </p>
                      </div>
                    </div>

                    <div className="group rounded-xl border border-[#E85D3F]/40 bg-[#191312] px-4 py-3.5 flex items-center gap-3.5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#E85D3F]/75">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#100B0B] border border-[#E85D3F]/30 text-[#E85D3F]">
                        <Trophy className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-[#E85D3F]">
                          {EDUCATION.honor}
                        </p>
                        <p className="font-display text-lg sm:text-xl font-semibold text-[#F4F1EA] leading-tight mt-0.5 tabular-nums">
                          <RoughHighlight
                            type="highlight"
                            color="rgba(232, 93, 63, 0.34)"
                            padding={[1, 6]}
                            delay={340}
                          >
                            GPA {EDUCATION.gpa}
                          </RoughHighlight>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Undergraduate Thesis */}
                  <div className="mt-6 rounded-xl border border-[#F4F1EA]/10 bg-[#0C0C0E] p-5">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-[#62C5D8]">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Undergraduate thesis</span>
                      </span>
                      <a
                        href={EDUCATION.thesisBehanceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#A39E95] hover:text-[#E85D3F] transition-colors"
                      >
                        <span>View prototype</span>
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
                  <p className="font-mono text-xs text-[#6E6A63] mb-3">
                    Relevant coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {EDUCATION.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-md border border-[#F4F1EA]/10 bg-[#16161A] px-3 py-1 text-xs text-[#D6D2C9]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </FadeUp>

          {/* Right Column: Certifications + Campus Activities */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <FadeUp delay={0.08}>
              <SpotlightCard
                spotlightColor="rgba(244, 241, 234, 0.05)"
                className="rounded-2xl border border-[#F4F1EA]/12 bg-[#111114] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#E85D3F]">
                    <Award className="w-4 h-4" />
                    <span>Certifications</span>
                  </span>
                  <span className="font-mono text-xs text-[#6E6A63] tabular-nums">
                    2021 – 2024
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
                            <span className="ml-2 font-mono text-xs text-[#62C5D8] tabular-nums">
                              ({cert.detail})
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-[#A39E95]">{cert.issuer}</p>
                      </div>
                      <span className="font-mono text-xs text-[#6E6A63] shrink-0 tabular-nums">
                        {cert.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </FadeUp>

            <FadeUp delay={0.14}>
              <SpotlightCard
                spotlightColor="rgba(244, 241, 234, 0.05)"
                className="rounded-2xl border border-[#F4F1EA]/12 bg-[#111114] p-6 sm:p-7"
              >
                <p className="font-mono text-xs text-[#A39E95] mb-5">
                  Campus activities &amp; organizations
                </p>
                <div className="space-y-4">
                  {ACTIVITIES.map((act) => (
                    <div
                      key={act.organization}
                      className="border-l border-[#F4F1EA]/16 pl-4 hover:border-[#E85D3F] transition-colors"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-[#F4F1EA]">
                          {act.role}
                        </p>
                        <span className="font-mono text-[11px] text-[#6E6A63] tabular-nums">
                          {act.period}
                        </span>
                      </div>
                      <p className="text-xs text-[#E85D3F] mt-0.5">
                        {act.organization}
                      </p>
                      <p className="text-xs text-[#A39E95] mt-1 leading-relaxed">
                        <RichText text={act.summary} />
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
