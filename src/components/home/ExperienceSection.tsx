"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  Clock,
  Eye,
  Film,
  Globe,
  Layers,
  MapPin,
  ShieldCheck,
  Smartphone,
  Star,
  Wrench,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { EXPERIENCES, type MetricHighlight } from "@/data/profile";
import { FadeUp, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { RichText } from "@/components/RichText";

const METRIC_ICONS: Record<
  MetricHighlight["icon"],
  React.ComponentType<{ className?: string }>
> = {
  zap: Zap,
  layers: Layers,
  check: CheckCircle2,
  wrench: Wrench,
  smartphone: Smartphone,
  shield: ShieldCheck,
  film: Film,
  eye: Eye,
  star: Star,
  globe: Globe,
  clock: Clock,
};

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);

  return (
    <section
      id="experience"
      className="relative py-24 md:py-28 bg-[#0A0A0B]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <SectionHeading
            index="02"
            eyebrow="Work experience"
            title={
              <>
                Where I&apos;ve been{" "}
                <span className="font-serif italic font-normal text-[#E85D3F]">
                  working
                </span>
              </>
            }
            description="Managing **enterprise software delivery** full-time while taking on freelance **video editing and motion graphics** projects worldwide."
          />
        </FadeUp>

        <div className="mt-12 space-y-6">
          {EXPERIENCES.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            const isFullTime = exp.type === "Full-Time";
            const domainAccentText = isFullTime ? "text-[#62C5D8]" : "text-[#E85D3F]";
            const domainHoverBorder = isFullTime
              ? "hover:border-[#62C5D8]/45"
              : "hover:border-[#E85D3F]/45";

            return (
              <FadeUp key={exp.id} delay={idx * 0.08}>
                <SpotlightCard
                  spotlightColor={
                    isFullTime
                      ? "rgba(98, 197, 216, 0.08)"
                      : "rgba(232, 93, 63, 0.08)"
                  }
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#F4F1EA]/20 bg-[#111114]"
                      : "border-[#F4F1EA]/10 bg-[#0E0E11] hover:border-[#F4F1EA]/18"
                  }`}
                >
                  <article>
                    <div className="p-6 sm:p-8 lg:p-10">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Left Column: High-Contrast Employment Badge & Company */}
                        <div className="lg:col-span-4 space-y-3">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono text-xs text-[#E85D3F] tabular-nums">
                              0{idx + 1}
                            </span>

                            <span
                              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-xs font-semibold tracking-wide ${
                                isFullTime
                                  ? "bg-[#62C5D8] text-[#071014]"
                                  : "bg-[#E85D3F] text-[#0A0A0B]"
                              }`}
                            >
                              {isFullTime ? (
                                <Briefcase className="w-3.5 h-3.5" />
                              ) : (
                                <Film className="w-3.5 h-3.5" />
                              )}
                              <span>{exp.type}</span>
                            </span>
                          </div>

                          <p className="font-mono text-xs text-[#D6D2C9] tabular-nums">
                            {exp.period}
                          </p>

                          <div>
                            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F1EA]">
                              {exp.organization}
                            </h3>
                            {exp.organizationSub && (
                              <p className="text-xs font-mono text-[#A39E95] mt-1">
                                {exp.organizationSub}
                              </p>
                            )}
                          </div>

                          <p className="inline-flex items-center gap-1.5 text-xs text-[#6E6A63]">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{exp.location}</span>
                          </p>
                        </div>

                        {/* Right Column: Role, Summary & Disciplined Horizontal Key Indicators */}
                        <div className="lg:col-span-8 space-y-6">
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <p className="font-mono text-xs text-[#6E6A63] mb-1">
                                Role
                              </p>
                              <h4 className="font-display text-xl sm:text-2xl font-medium text-[#F4F1EA]">
                                {exp.role}
                              </h4>
                            </div>

                            <button
                              type="button"
                              onClick={() => setExpandedId(isOpen ? "" : exp.id)}
                              aria-expanded={isOpen}
                              className="inline-flex items-center gap-2 rounded-lg border border-[#F4F1EA]/16 px-3.5 py-2 font-mono text-xs text-[#F4F1EA] transition-colors duration-200 hover:border-[#E85D3F] hover:text-[#E85D3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F]"
                            >
                              <span>{isOpen ? "Hide details" : "View details"}</span>
                              <ChevronDown
                                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                  isOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          </div>

                          <p className="text-sm sm:text-base text-[#A39E95] leading-relaxed">
                            <RichText text={exp.summary} />
                          </p>

                          {/* Horizontal Key Indicators: Quiet Matte Surface + Single Domain Accent */}
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                            {exp.metrics.map((metric) => {
                              const Icon = METRIC_ICONS[metric.icon];
                              return (
                                <div
                                  key={metric.label}
                                  className={`group rounded-xl border border-[#F4F1EA]/10 bg-[#16161A] px-3.5 py-3 flex items-center gap-3 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#1A1A1F] ${domainHoverBorder}`}
                                >
                                  <span
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0E0E11] border border-[#F4F1EA]/8 ${domainAccentText} transition-transform duration-200 group-hover:scale-105`}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="font-display text-lg sm:text-xl font-semibold leading-tight tracking-tight text-[#F4F1EA] tabular-nums">
                                      {metric.value}
                                    </p>
                                    <p className="text-[11px] text-[#A39E95] mt-0.5 leading-snug">
                                      {metric.label}
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Responsibilities */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, filter: "blur(5px)" }}
                          animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }}
                          exit={{ height: 0, opacity: 0, filter: "blur(5px)" }}
                          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-[#F4F1EA]/10 bg-[#0C0C0F]"
                        >
                          <div className="p-6 sm:p-8 lg:px-10 lg:py-8">
                            <p className="font-mono text-xs text-[#E85D3F] mb-5">
                              Day-to-day responsibilities &amp; contributions
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                              {exp.highlights.map((item, hIdx) => (
                                <div
                                  key={item}
                                  className="flex items-start gap-3.5 rounded-xl border border-[#F4F1EA]/8 bg-[#121216] p-4"
                                >
                                  <span className="font-mono text-xs text-[#6E6A63] mt-0.5 shrink-0 tabular-nums">
                                    {String(hIdx + 1).padStart(2, "0")}
                                  </span>
                                  <p className="text-sm text-[#A39E95] leading-relaxed">
                                    <RichText text={item} />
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
