"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/profile";
import { FadeUp, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);

  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 border-b border-[#F4F1EA]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <SectionHeading
            index="02"
            eyebrow="Professional Experience"
            title={
              <>
                Dual tracks of{" "}
                <span className="font-serif italic font-normal text-[#E85D3F]">
                  execution
                </span>
              </>
            }
            description="Simultaneously leading enterprise software delivery as an IT Project Manager & System Analyst while directing commissioned motion graphics for global audiences."
          />
        </FadeUp>

        <div className="mt-12 md:mt-16 space-y-6">
          {EXPERIENCES.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            const isTech = exp.type === "Full-Time";

            return (
              <FadeUp key={exp.id} delay={idx * 0.1}>
                <SpotlightCard
                  spotlightColor={
                    isTech
                      ? "rgba(98, 197, 216, 0.12)"
                      : "rgba(229, 184, 105, 0.13)"
                  }
                  className={`rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-[#F4F1EA]/25 bg-[#121216]"
                      : "border-[#F4F1EA]/10 bg-[#0E0E12] hover:border-[#F4F1EA]/22"
                  }`}
                >
                <article>
                  {/* Header Row */}
                  <div className="p-6 sm:p-8 lg:p-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      {/* Left Column: Index, Period & Organization */}
                      <div className="lg:col-span-4 space-y-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#E85D3F]">
                            0{idx + 1}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] border ${
                              isTech
                                ? "border-[#62C5D8]/35 bg-[#62C5D8]/10 text-[#62C5D8]"
                                : "border-[#E5B869]/35 bg-[#E5B869]/10 text-[#E5B869]"
                            }`}
                          >
                            {exp.type}
                          </span>
                        </div>

                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A19C92]">
                          {exp.period}
                        </p>

                        <div>
                          <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F1EA]">
                            {exp.organization}
                          </h3>
                          {exp.organizationSub && (
                            <p className="text-xs font-mono text-[#A19C92] mt-1">
                              {exp.organizationSub}
                            </p>
                          )}
                        </div>

                        <p className="inline-flex items-center gap-1.5 text-xs text-[#69655E]">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{exp.location}</span>
                        </p>
                      </div>

                      {/* Right Column: Role, Summary, Metrics & Toggle */}
                      <div className="lg:col-span-8 space-y-6">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#69655E] mb-1.5">
                              Role
                            </p>
                            <h4 className="font-display text-xl sm:text-2xl font-medium text-[#F4F1EA]">
                              {exp.role}
                            </h4>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedId(isOpen ? "" : exp.id)
                            }
                            aria-expanded={isOpen}
                            className="inline-flex items-center gap-2 rounded-full border border-[#F4F1EA]/18 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F1EA] hover:border-[#E85D3F] hover:text-[#E85D3F] transition-colors"
                          >
                            <span>{isOpen ? "Hide Scope" : "Inspect Scope"}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>

                        <p className="text-sm sm:text-base text-[#B6B1A7] leading-relaxed">
                          {exp.summary}
                        </p>

                        {/* Verified Impact Strip */}
                        {exp.metrics && exp.metrics.length > 0 && (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                            {exp.metrics.map((metric) => (
                              <div
                                key={metric.label}
                                className="rounded-xl border border-[#F4F1EA]/10 bg-[#0A0A0C]/70 px-4 py-3.5"
                              >
                                <p className="font-display text-xl sm:text-2xl font-bold text-[#F4F1EA]">
                                  {metric.value}
                                </p>
                                <p className="text-[11px] text-[#A19C92] mt-1 leading-snug">
                                  {metric.label}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expandable Editorial Contributions Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-[#F4F1EA]/10 bg-[#0B0B0E]"
                      >
                        <div className="p-6 sm:p-8 lg:px-10 lg:py-8">
                          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85D3F] mb-5">
                            Key Responsibilities &amp; Verified Contributions
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {exp.highlights.map((item, hIdx) => (
                              <div
                                key={item}
                                className="flex items-start gap-3.5 rounded-xl border border-[#F4F1EA]/8 bg-[#121216]/70 p-4"
                              >
                                <span className="font-mono text-[11px] text-[#69655E] mt-0.5 shrink-0">
                                  {String(hIdx + 1).padStart(2, "0")}
                                </span>
                                <p className="text-sm text-[#D6D2C9] leading-relaxed">
                                  {item}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
                </SpotlightCard>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
