"use client";

import React, { useState } from "react";
import { Briefcase, Code2, Globe, Pause, Play, Sliders } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/profile";
import { FadeUp, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { ToolBadgeIcon } from "@/components/ToolIcons";
import { RichText } from "@/components/RichText";

const MARQUEE_ROW_1 = [
  "Project Management",
  "SDLC",
  "Requirement Analysis",
  "UML Diagram",
  "ERD",
  "Team Coordination",
  "Project Planning",
  "SQL",
  "Front-end Development",
];

const MARQUEE_ROW_2 = [
  "Adobe After Effects",
  "Figma",
  "Sony Vegas Pro",
  "Adobe Photoshop",
  "Notion",
  "Penpot",
  "DBeaver",
  "Visual Studio Code",
  "Git",
  "HTML & CSS",
  "Canva",
];

const GROUP_ICONS: Record<
  SkillGroup["icon"],
  React.ComponentType<{ className?: string }>
> = {
  briefcase: Briefcase,
  code: Code2,
  sliders: Sliders,
  globe: Globe,
};

export function SkillsSection() {
  const [marqueePaused, setMarqueePaused] = useState(false);

  return (
    <section
      id="skills"
      className="relative py-24 md:py-28 bg-[#0A0A0B] overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <SectionHeading
            index="05"
            eyebrow="Skills & tools"
            title={
              <>
                What I work{" "}
                <span className="font-serif italic font-normal text-[#E85D3F]">
                  with
                </span>
              </>
            }
            description="Skills and software I use regularly across **software analysis, project management**, **interface design**, and **video editing**."
            rightSlot={
              <button
                type="button"
                onClick={() => setMarqueePaused((p) => !p)}
                aria-pressed={marqueePaused}
                className="inline-flex items-center gap-2 rounded-lg border border-[#F4F1EA]/14 bg-[#111114] px-3 py-1.5 font-mono text-xs text-[#A39E95] transition-colors hover:border-[#F4F1EA]/30 hover:text-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F]"
              >
                {marqueePaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Resume ticker</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause ticker</span>
                  </>
                )}
              </button>
            }
          />
        </FadeUp>
      </div>

      {/* Typography Marquee Ribbon (Pauses on Hover or Explicit Pause Control, R-39) */}
      <div
        className={`marquee-wrapper my-12 border-y border-[#F4F1EA]/[0.07] py-6 space-y-4 select-none bg-[#0D0D10]/60 ${
          marqueePaused ? "marquee-paused" : ""
        }`}
      >
        <div className="overflow-hidden">
          <div className="animate-marquee-left items-center gap-8">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-8 whitespace-nowrap"
              >
                <span className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F1EA]/85 hover:text-[#E85D3F] transition-colors">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#E85D3F]" />
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="animate-marquee-right items-center gap-8">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-8 whitespace-nowrap"
              >
                <span className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#A39E95] hover:text-[#62C5D8] transition-colors">
                  {item}
                </span>
                <span className="font-mono text-xs text-[#6E6A63]">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Four Capability Clusters */}
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.icon];
            const isTechGroup = group.id === "management" || group.id === "technical";
            const iconAccent = isTechGroup
              ? "border-[#62C5D8]/25 bg-[#0C1014] text-[#62C5D8]"
              : "border-[#E85D3F]/25 bg-[#130D0C] text-[#E85D3F]";

            return (
              <FadeUp key={group.id} delay={idx * 0.05}>
                <SpotlightCard
                  spotlightColor="rgba(244, 241, 234, 0.05)"
                  className="group h-full rounded-2xl border border-[#F4F1EA]/12 bg-[#111114] p-6 sm:p-8 hover:border-[#F4F1EA]/22 transition-colors"
                >
                  <div className="h-full flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${iconAccent}`}
                          >
                            <Icon className="w-5 h-5" />
                          </span>
                          <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F4F1EA] leading-tight">
                            {group.label}
                          </h3>
                        </div>
                        <span className="font-mono text-xs text-[#6E6A63] shrink-0 tabular-nums">
                          {group.index}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-[#A39E95] leading-relaxed">
                        <RichText text={group.description} />
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#F4F1EA]/12 bg-[#16161A] px-3 py-2 text-xs sm:text-[13px] font-medium text-[#E8E4DC] transition-[transform,border-color,color] duration-200 hover:border-[#F4F1EA]/35 hover:text-[#F4F1EA] hover:-translate-y-0.5"
                        >
                          <ToolBadgeIcon name={item} className="w-4 h-4 shrink-0" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
