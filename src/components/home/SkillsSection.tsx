"use client";

import React, { useState } from "react";
import { SKILL_GROUPS } from "@/data/profile";
import { FadeUp, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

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

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const visibleGroups =
    activeGroup === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeGroup);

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
                Verified craft &amp;{" "}
                <span className="font-serif italic font-normal text-[#E85D3F]">
                  production stack
                </span>
              </>
            }
            description="Capabilities and daily software drawn directly from my CV—bridging enterprise analysis, interface prototyping, and motion production."
            rightSlot={
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveGroup("all")}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    activeGroup === "all"
                      ? "bg-[#F4F1EA] text-[#0A0A0C]"
                      : "border border-[#F4F1EA]/15 text-[#A19C92] hover:text-[#F4F1EA]"
                  }`}
                >
                  All
                </button>
                {SKILL_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActiveGroup(g.id)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                      activeGroup === g.id
                        ? "bg-[#E85D3F] text-[#0A0A0C]"
                        : "border border-[#F4F1EA]/15 text-[#A19C92] hover:text-[#F4F1EA]"
                    }`}
                  >
                    {g.index}
                  </button>
                ))}
              </div>
            }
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

      {/* Editorial Capability Clusters */}
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div
          className={`grid grid-cols-1 ${
            visibleGroups.length === 1 ? "md:grid-cols-1" : "md:grid-cols-2"
          } gap-6`}
        >
          {visibleGroups.map((group, idx) => (
            <FadeUp key={group.id} delay={idx * 0.06}>
              <SpotlightCard
                spotlightColor="rgba(232, 93, 63, 0.12)"
                className="h-full rounded-2xl border border-[#F4F1EA]/12 bg-[#121216] p-6 sm:p-8 hover:border-[#F4F1EA]/25 transition-colors"
              >
              <div className="h-full flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="font-mono text-xs text-[#E85D3F]">
                      {group.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#69655E]">
                      {group.items.length} Entries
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
                      className="rounded-lg border border-[#F4F1EA]/14 bg-[#0A0A0C]/80 px-3.5 py-2 text-xs sm:text-[13px] font-medium text-[#E8E4DC] transition-all duration-200 hover:border-[#E85D3F]/60 hover:text-[#F4F1EA] hover:-translate-y-0.5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
