"use client";

import React from "react";
import { Briefcase, Code2, Globe, Sliders } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/profile";
import { FadeUp, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { ToolBadgeIcon } from "@/components/ToolIcons";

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

const GROUP_ICONS: Record<SkillGroup["icon"], React.ComponentType<{ className?: string }>> = {
  briefcase: Briefcase,
  code: Code2,
  sliders: Sliders,
  globe: Globe,
};

const GROUP_ACCENTS: Record<
  SkillGroup["accent"],
  { iconWrap: string; spotlight: string; index: string }
> = {
  cyan: {
    iconWrap: "border-[#62C5D8]/40 bg-[#62C5D8]/15 text-[#7CE0F3]",
    spotlight: "rgba(98, 197, 216, 0.12)",
    index: "text-[#7CE0F3]",
  },
  ember: {
    iconWrap: "border-[#E85D3F]/40 bg-[#E85D3F]/15 text-[#FF856B]",
    spotlight: "rgba(232, 93, 63, 0.13)",
    index: "text-[#FF856B]",
  },
  gold: {
    iconWrap: "border-[#E5B869]/40 bg-[#E5B869]/15 text-[#FAD68F]",
    spotlight: "rgba(229, 184, 105, 0.12)",
    index: "text-[#FAD68F]",
  },
  emerald: {
    iconWrap: "border-emerald-400/40 bg-emerald-400/15 text-emerald-300",
    spotlight: "rgba(52, 211, 153, 0.12)",
    index: "text-emerald-300",
  },
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 border-b border-[#F4F1EA]/10 bg-[#0D0D10] overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <SectionHeading
            index="05"
            eyebrow="Skills & Tools"
            title={
              <>
                What I work{" "}
                <span className="font-serif italic font-normal text-[#E85D3F]">
                  with
                </span>
              </>
            }
            description="Skills and software I use regularly across software analysis, project management, interface design, and video editing."
          />
        </FadeUp>
      </div>

      {/* Kinetic Typography Marquee Ribbon */}
      <div className="marquee-wrapper my-12 md:my-14 border-y border-[#F4F1EA]/10 py-6 space-y-4 select-none bg-[#0A0A0C]/60">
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
                <span className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#A19C92] hover:text-[#62C5D8] transition-colors">
                  {item}
                </span>
                <span className="font-mono text-xs text-[#69655E]">//</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Four Capability Clusters with Category Icons (No Filters) */}
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.icon];
            const accent = GROUP_ACCENTS[group.accent];

            return (
              <FadeUp key={group.id} delay={idx * 0.06}>
                <SpotlightCard
                  spotlightColor={accent.spotlight}
                  className="group h-full rounded-2xl border border-[#F4F1EA]/12 bg-[#121216] p-6 sm:p-8 hover:border-[#F4F1EA]/25 transition-colors"
                >
                  <div className="h-full flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accent.iconWrap} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                          >
                            <Icon className="w-5 h-5" />
                          </span>
                          <span className={`font-mono text-xs ${accent.index}`}>
                            {group.index}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#69655E]">
                          {group.items.length} Items
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F4F1EA]">
                        {group.label}
                      </h3>
                      <p className="mt-2 text-sm text-[#A19C92] leading-relaxed">
                        {group.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#F4F1EA]/14 bg-[#0A0A0C]/85 px-3 py-2 text-xs sm:text-[13px] font-medium text-[#E8E4DC] transition-all duration-200 hover:border-[#E85D3F]/60 hover:text-[#F4F1EA] hover:-translate-y-0.5"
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
