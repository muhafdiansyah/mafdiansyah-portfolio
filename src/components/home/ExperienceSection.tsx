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
  Sparkles,
  Star,
  Wrench,
  Zap,
} from "lucide-react";
import { EXPERIENCES, type MetricHighlight } from "@/data/profile";
import { FadeUp, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

const METRIC_ICONS: Record<MetricHighlight["icon"], React.ComponentType<{ className?: string }>> = {
  zap: Zap,
  layers: Layers,
  sparkles: Sparkles,
  wrench: Wrench,
  smartphone: Smartphone,
  shield: ShieldCheck,
  film: Film,
  eye: Eye,
  star: Star,
  globe: Globe,
  clock: Clock,
};

const METRIC_STYLES: Record<
  MetricHighlight["accent"],
  { border: string; bg: string; iconBg: string; value: string }
> = {
  cyan: {
    border: "border-[#62C5D8]/30 hover:border-[#62C5D8]/80",
    bg: "bg-gradient-to-br from-[#62C5D8]/12 via-[#0C1217] to-[#0A0A0C]",
    iconBg: "bg-[#62C5D8]/18 text-[#62C5D8]",
    value: "text-[#7CE0F3]",
  },
  ember: {
    border: "border-[#E85D3F]/35 hover:border-[#E85D3F]/85",
    bg: "bg-gradient-to-br from-[#E85D3F]/14 via-[#160D0C] to-[#0A0A0C]",
    iconBg: "bg-[#E85D3F]/20 text-[#FF7B5E]",
    value: "text-[#FF856B]",
  },
  gold: {
    border: "border-[#E5B869]/35 hover:border-[#E5B869]/85",
    bg: "bg-gradient-to-br from-[#E5B869]/14 via-[#16120B] to-[#0A0A0C]",
    iconBg: "bg-[#E5B869]/20 text-[#F2CA80]",
    value: "text-[#F4CE86]",
  },
  emerald: {
    border: "border-emerald-400/35 hover:border-emerald-400/85",
    bg: "bg-gradient-to-br from-emerald-400/14 via-[#0B1511] to-[#0A0A0C]",
    iconBg: "bg-emerald-400/20 text-emerald-300",
    value: "text-emerald-300",
  },
  violet: {
    border: "border-violet-400/35 hover:border-violet-400/85",
    bg: "bg-gradient-to-br from-violet-400/14 via-[#120E19] to-[#0A0A0C]",
    iconBg: "bg-violet-400/20 text-violet-300",
    value: "text-violet-300",
  },
};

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
            eyebrow="Work Experience"
            title={
              <>
                Where I&apos;ve been{" "}
                <span className="font-serif italic font-normal text-[#E85D3F]">
                  working
                </span>
              </>
            }
            description="Managing internal enterprise software delivery full-time while taking on freelance video editing and motion graphics projects worldwide."
          />
        </FadeUp>

        <div className="mt-12 md:mt-16 space-y-6">
          {EXPERIENCES.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            const isFullTime = exp.type === "Full-Time";

            return (
              <FadeUp key={exp.id} delay={idx * 0.1}>
                <SpotlightCard
                  spotlightColor={
                    isFullTime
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
                    <div className="p-6 sm:p-8 lg:p-10">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Left Column: Noticeable Full-Time / Freelance Badge & Company */}
                        <div className="lg:col-span-4 space-y-3.5">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono text-xs text-[#E85D3F]">
                              0{idx + 1}
                            </span>

                            {/* High-contrast, prominent Full-Time / Freelance badge */}
                            <span
                              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] border shadow-sm ${
                                isFullTime
                                  ? "border-[#62C5D8]/60 bg-[#62C5D8]/20 text-[#8AE6F7] shadow-[0_0_24px_-6px_rgba(98,197,216,0.55)]"
                                  : "border-[#E5B869]/65 bg-[#E5B869]/20 text-[#FAD68F] shadow-[0_0_24px_-6px_rgba(229,184,105,0.55)]"
                              }`}
                            >
                              {isFullTime ? (
                                <Briefcase className="w-3.5 h-3.5" />
                              ) : (
                                <Sparkles className="w-3.5 h-3.5" />
                              )}
                              <span>{exp.type}</span>
                            </span>
                          </div>

                          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D6D2C9]">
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

                          <p className="inline-flex items-center gap-1.5 text-xs text-[#8E8A82]">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{exp.location}</span>
                          </p>
                        </div>

                        {/* Right Column: Role, Summary, Colorful Key Indicator Cards */}
                        <div className="lg:col-span-8 space-y-6">
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E8A82] mb-1">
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
                              className="inline-flex items-center gap-2 rounded-full border border-[#F4F1EA]/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F1EA] hover:border-[#E85D3F] hover:text-[#E85D3F] transition-colors"
                            >
                              <span>{isOpen ? "Hide Details" : "View Details"}</span>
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

                          {/* Vivid Icon-Backed Key Indicator Grid with Hover Animations */}
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                            {exp.metrics.map((metric) => {
                              const Icon = METRIC_ICONS[metric.icon];
                              const style = METRIC_STYLES[metric.accent];
                              return (
                                <motion.div
                                  key={metric.label}
                                  whileHover={{ y: -3, scale: 1.015 }}
                                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                                  className={`group rounded-xl border ${style.border} ${style.bg} px-3.5 py-3 flex items-center gap-3 transition-colors`}
                                >
                                  <span
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${style.iconBg} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <p
                                      className={`font-display text-lg sm:text-xl font-bold leading-tight tracking-tight ${style.value}`}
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
                      </div>
                    </div>

                    {/* Expandable Responsibilities Drawer */}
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
                              Day-to-Day Responsibilities &amp; Contributions
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                              {exp.highlights.map((item, hIdx) => (
                                <div
                                  key={item}
                                  className="flex items-start gap-3.5 rounded-xl border border-[#F4F1EA]/8 bg-[#121216]/75 p-4"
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
