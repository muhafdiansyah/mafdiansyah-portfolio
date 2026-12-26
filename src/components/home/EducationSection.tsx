"use client";

import React from "react";
import { motion } from "framer-motion";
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
            eyebrow="Education"
            title={
              <>
                University{" "}
                <span className="font-serif italic font-normal text-[#F4F1EA]">
                  background
                </span>
              </>
            }
            description="Studied Information Technology at Universitas Gadjah Mada with a focus on software engineering, architecture, and user experience."
          />
        </FadeUp>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary UGM Degree Card */}
          <FadeUp className="lg:col-span-7">
            <SpotlightCard
              spotlightColor="rgba(229, 184, 105, 0.12)"
              className="h-full rounded-2xl border border-[#F4F1EA]/14 bg-[#121216] p-6 sm:p-8 lg:p-10"
            >
              <div className="h-full flex flex-col justify-between gap-7">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85D3F] mb-3">
                    <GraduationCap className="w-4 h-4" />
                    <span>Undergraduate Degree</span>
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F1EA]">
                    {EDUCATION.institution}
                  </h3>
                  <p className="mt-2 text-base sm:text-lg text-[#D6D2C9]">
                    {EDUCATION.degree}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#8E8A82] uppercase tracking-wider">
                    {EDUCATION.location}
                  </p>

                  {/* Highly Noticeable Study Period & GPA Highlight Boxes */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <motion.div
                      whileHover={{ y: -3, scale: 1.015 }}
                      transition={{ type: "spring", stiffness: 360, damping: 22 }}
                      className="group rounded-xl border border-[#62C5D8]/45 bg-gradient-to-br from-[#62C5D8]/16 via-[#0C1318] to-[#0A0A0C] p-4 shadow-[0_8px_28px_-14px_rgba(98,197,216,0.45)]"
                    >
                      <div className="flex items-center gap-2 text-[#7CE0F3] mb-1.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#62C5D8]/20 transition-transform duration-300 group-hover:scale-110">
                          <CalendarRange className="w-4 h-4" />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                          Study Period
                        </span>
                      </div>
                      <p className="font-display text-lg sm:text-xl font-bold text-[#F4F1EA]">
                        {EDUCATION.enrolled} — {EDUCATION.graduated}
                      </p>
                      <p className="text-[11px] text-[#A19C92] mt-0.5">
                        Registered Aug 2019 · Graduated Nov 2023
                      </p>
                    </motion.div>

                    <motion.div
                      whileHover={{ y: -3, scale: 1.015 }}
                      transition={{ type: "spring", stiffness: 360, damping: 22 }}
                      className="group rounded-xl border border-[#E5B869]/50 bg-gradient-to-br from-[#E5B869]/18 via-[#17120A] to-[#0A0A0C] p-4 shadow-[0_8px_28px_-14px_rgba(229,184,105,0.45)]"
                    >
                      <div className="flex items-center gap-2 text-[#FAD68F] mb-1.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E5B869]/22 transition-transform duration-300 group-hover:scale-110">
                          <Trophy className="w-4 h-4" />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                          Academic Honor
                        </span>
                      </div>
                      <p className="font-display text-xl sm:text-2xl font-bold text-[#FAD68F]">
                        GPA {EDUCATION.gpa}
                      </p>
                      <p className="text-[11px] font-medium text-[#E8E4DC] mt-0.5">
                        {EDUCATION.honor}
                      </p>
                    </motion.div>
                  </div>

                  {/* Undergraduate Thesis Highlight */}
                  <div className="mt-6 rounded-xl border border-[#F4F1EA]/10 bg-[#0A0A0C]/80 p-5">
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
                        <span>View Prototype</span>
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
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E8A82] mb-3">
                    Relevant Coursework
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

          {/* Right Column: Certifications + Campus Activities */}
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
                  <span className="font-mono text-[11px] text-[#8E8A82]">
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
                            <span className="ml-2 font-mono text-xs text-[#7CE0F3]">
                              ({cert.detail})
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-[#A19C92]">{cert.issuer}</p>
                      </div>
                      <span className="font-mono text-xs text-[#8E8A82] shrink-0">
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
                  Campus Activities &amp; Organizations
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
                        <span className="font-mono text-[10px] text-[#8E8A82]">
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
