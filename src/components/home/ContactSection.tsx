"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, MapPin, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FadeUp } from "@/components/MotionPrimitives";
import { Magnetic } from "@/components/effects/Magnetic";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import {
  DiscordIcon,
  InstagramIcon,
  LinkedInIcon,
  VGenIcon,
  WhatsAppIcon,
  XTwitterIcon,
} from "@/components/BrandIcons";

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

  const directChannels = [
    {
      label: PROFILE.contacts.linkedin.label,
      value: PROFILE.contacts.linkedin.handle,
      sub: "Career updates & professional network",
      href: PROFILE.contacts.linkedin.url,
      Icon: LinkedInIcon,
      iconClass: "bg-[#0A66C2]/18 text-[#5FA8F5] border-[#0A66C2]/40",
    },
    {
      label: PROFILE.contacts.whatsapp.label,
      value: PROFILE.contacts.whatsapp.handle,
      sub: "Fastest way to chat about IT or design projects",
      href: PROFILE.contacts.whatsapp.url,
      Icon: WhatsAppIcon,
      iconClass: "bg-emerald-500/18 text-emerald-300 border-emerald-500/40",
    },
    {
      label: PROFILE.contacts.instagram.label,
      value: PROFILE.contacts.instagram.handle,
      sub: "Personal updates & creative snapshots",
      href: PROFILE.contacts.instagram.url,
      Icon: InstagramIcon,
      iconClass: "bg-pink-500/18 text-pink-300 border-pink-500/40",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 overflow-hidden bg-[#0A0A0C]"
    >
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
              Contact
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.0] text-[#F4F1EA] max-w-4xl">
            Have a project or video in mind?{" "}
            <span className="font-serif italic font-normal text-[#E85D3F]">
              Let&apos;s talk.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base md:text-lg text-[#A19C92] leading-relaxed">
            Whether you want to talk about IT system analysis, software project
            management, or book a music video commission, reach out on whichever
            platform feels easiest.
          </p>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Professional & Direct Channels with Brand Icons */}
          <FadeUp delay={0.08} className="lg:col-span-7">
            <SpotlightCard
              spotlightColor="rgba(98, 197, 216, 0.12)"
              className="h-full rounded-3xl border border-[#F4F1EA]/12 bg-[#111115] p-6 sm:p-8"
            >
              <div className="h-full flex flex-col justify-between gap-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CE0F3] mb-5">
                    Professional &amp; Direct
                  </p>

                  <div className="divide-y divide-[#F4F1EA]/10">
                    {directChannels.map(({ label, value, sub, href, Icon, iconClass }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="group py-4.5 first:pt-2 last:pb-2 flex items-center justify-between gap-4 transition-colors"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <span
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${iconClass} transition-transform duration-300 group-hover:scale-110`}
                          >
                            <Icon className="w-5 h-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E8A82]">
                              {label}
                            </p>
                            <p className="font-display text-lg sm:text-2xl font-semibold text-[#F4F1EA] group-hover:text-[#E85D3F] transition-colors truncate">
                              {value}
                            </p>
                            <p className="text-xs text-[#A19C92] mt-0.5">{sub}</p>
                          </div>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F4F1EA]/15 text-[#F4F1EA] transition-all duration-300 group-hover:border-[#E85D3F] group-hover:bg-[#E85D3F] group-hover:text-[#0A0A0C]">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F4F1EA]/10 flex items-center justify-between text-xs text-[#A19C92]">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#7CE0F3]" />
                    <span>Based in Yogyakarta, Indonesia (WIB / UTC+7)</span>
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </FadeUp>

          {/* Freelance Motion Commission Channels (RayquazaMV) with Brand Icons */}
          <FadeUp delay={0.14} className="lg:col-span-5">
            <SpotlightCard
              spotlightColor="rgba(232, 93, 63, 0.16)"
              className="h-full rounded-3xl border border-[#E85D3F]/35 bg-gradient-to-b from-[#171110] to-[#111115] p-6 sm:p-8"
            >
              <div className="h-full flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF856B]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Video Commissions · RayquazaMV</span>
                    </span>
                    <span className="rounded-full bg-emerald-400/15 border border-emerald-400/35 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                      5.0★ · 100+ Reviews
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#F4F1EA]">
                    Looking for a Music Video or Debut Teaser?
                  </h3>
                  <p className="mt-2 text-sm text-[#A19C92] leading-relaxed">
                    Place an official order through VGen, or message me on X or Discord
                    first to chat about your idea, timeline, and budget.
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
                        <span className="inline-flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0A0C]/15">
                            <VGenIcon className="w-4 h-4" />
                          </span>
                          <span>Request a Commission on VGen</span>
                        </span>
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
                      <span className="inline-flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F4F1EA]/10 text-[#F4F1EA]">
                          <XTwitterIcon className="w-4 h-4" />
                        </span>
                        <span>Contact via X ({PROFILE.contacts.x.handle})</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#A19C92] group-hover:text-[#F4F1EA]" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDiscord}
                      data-cursor="COPY"
                      className="group w-full inline-flex items-center justify-between rounded-2xl border border-[#F4F1EA]/15 bg-[#0A0A0C]/40 px-5 py-3.5 text-sm font-medium text-[#D6D2C9] transition-all duration-300 hover:border-[#5865F2]/60 hover:text-[#F4F1EA]"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5865F2]/20 text-[#8D97FF]">
                          <DiscordIcon className="w-4 h-4" />
                        </span>
                        <span>
                          Discord:{" "}
                          <span className="font-mono text-[#F4F1EA]">
                            {PROFILE.contacts.discord.handle}
                          </span>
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
