"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, MessageCircle, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FadeUp } from "@/components/MotionPrimitives";
import { Magnetic } from "@/components/effects/Magnetic";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

export function ContactSection() {
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.discord.handle);
      setCopiedDiscord(true);
      setTimeout(() => setCopiedDiscord(false), 2200);
    } catch {
      setCopiedDiscord(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-36 overflow-hidden bg-[#0A0A0C]"
    >
      {/* Dramatic subtle radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-120px] left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-[#E85D3F]/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#E85D3F]">
              06
            </span>
            <span className="h-px w-8 bg-[#F4F1EA]/25" />
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#A19C92]">
              Contact &amp; Collaboration
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.98] text-[#F4F1EA] max-w-4xl">
            Let&apos;s architect something{" "}
            <span className="font-serif italic font-normal text-[#E85D3F]">
              lasting
            </span>
            —or cut something{" "}
            <span className="font-serif italic font-normal text-[#F4F1EA]">
              unforgettable.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base md:text-lg text-[#A19C92] leading-relaxed">
            Open for IT System Analysis &amp; Project Management discussions, cross-functional
            digital initiatives, and international Motion Design &amp; Video Editing
            commissions.
          </p>
        </FadeUp>

        {/* Two-Column Channel Architecture */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Professional & Direct Channels */}
          <FadeUp delay={0.08} className="lg:col-span-7">
            <SpotlightCard
              spotlightColor="rgba(98, 197, 216, 0.12)"
              className="h-full rounded-3xl border border-[#F4F1EA]/12 bg-[#111115] p-6 sm:p-8"
            >
            <div className="h-full flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#62C5D8] mb-5">
                  Professional &amp; Direct
                </p>

                <div className="divide-y divide-[#F4F1EA]/10">
                  {[
                    {
                      label: PROFILE.contacts.linkedin.label,
                      value: PROFILE.contacts.linkedin.handle,
                      sub: "Professional profile & career updates",
                      href: PROFILE.contacts.linkedin.url,
                    },
                    {
                      label: PROFILE.contacts.whatsapp.label,
                      value: PROFILE.contacts.whatsapp.handle,
                      sub: "Direct conversation & project inquiries",
                      href: PROFILE.contacts.whatsapp.url,
                    },
                    {
                      label: PROFILE.contacts.instagram.label,
                      value: PROFILE.contacts.instagram.handle,
                      sub: "Personal & creative highlights",
                      href: PROFILE.contacts.instagram.url,
                    },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group py-5 first:pt-2 last:pb-2 flex items-center justify-between gap-4 transition-colors"
                    >
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#69655E]">
                          {item.label}
                        </p>
                        <p className="font-display text-xl sm:text-2xl font-semibold text-[#F4F1EA] group-hover:text-[#E85D3F] transition-colors mt-0.5">
                          {item.value}
                        </p>
                        <p className="text-xs text-[#A19C92] mt-0.5">{item.sub}</p>
                      </div>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F4F1EA]/15 text-[#F4F1EA] transition-all duration-300 group-hover:border-[#E85D3F] group-hover:bg-[#E85D3F] group-hover:text-[#0A0A0C]">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#F4F1EA]/10 flex items-center justify-between text-xs text-[#A19C92]">
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-[#62C5D8]" />
                  <span>Based in Yogyakarta, Indonesia (WIB / UTC+7)</span>
                </span>
              </div>
            </div>
            </SpotlightCard>
          </FadeUp>

          {/* Freelance Motion Commission Channels (RayquazaMV) */}
          <FadeUp delay={0.14} className="lg:col-span-5">
            <SpotlightCard
              spotlightColor="rgba(232, 93, 63, 0.16)"
              className="h-full rounded-3xl border border-[#E85D3F]/30 bg-gradient-to-b from-[#171110] to-[#111115] p-6 sm:p-8"
            >
            <div className="h-full flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#E85D3F]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Motion Commissions · RayquazaMV</span>
                  </span>
                  <span className="rounded-full bg-[#E85D3F]/15 border border-[#E85D3F]/35 px-2.5 py-0.5 font-mono text-[10px] text-[#E85D3F]">
                    5.0★ VGen
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#F4F1EA]">
                  Commission a Music Video or Debut Teaser
                </h3>
                <p className="mt-2 text-sm text-[#A19C92] leading-relaxed">
                  Submit official commission orders through VGen, or reach out directly on
                  X and Discord to discuss concepts, references, and timelines.
                </p>

                <div className="mt-6 space-y-3">
                  <Magnetic strength={0.16} className="block w-full">
                    <a
                      href={PROFILE.contacts.vgen.url}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="VGEN"
                      className="group w-full inline-flex items-center justify-between rounded-2xl bg-[#E85D3F] px-5 py-4 text-sm font-semibold text-[#0A0A0C] transition-all duration-300 hover:bg-[#F4F1EA]"
                    >
                      <span>Request a Commission on VGen</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Magnetic>

                  <a
                    href={PROFILE.contacts.x.url}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="X / DM"
                    className="group w-full inline-flex items-center justify-between rounded-2xl border border-[#F4F1EA]/18 bg-[#0A0A0C]/60 px-5 py-3.5 text-sm font-medium text-[#F4F1EA] transition-all duration-300 hover:border-[#F4F1EA]/45"
                  >
                    <span>Contact via X ({PROFILE.contacts.x.handle})</span>
                    <ArrowUpRight className="w-4 h-4 text-[#A19C92] group-hover:text-[#F4F1EA]" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyDiscord}
                    data-cursor="COPY"
                    className="group w-full inline-flex items-center justify-between rounded-2xl border border-[#F4F1EA]/15 bg-[#0A0A0C]/40 px-5 py-3.5 text-sm font-medium text-[#D6D2C9] transition-all duration-300 hover:border-[#E85D3F]/50 hover:text-[#F4F1EA]"
                  >
                    <span>
                      Discord:{" "}
                      <span className="font-mono text-[#F4F1EA]">
                        {PROFILE.contacts.discord.handle}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A19C92] group-hover:text-[#E85D3F]">
                      {copiedDiscord ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
            </SpotlightCard>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
