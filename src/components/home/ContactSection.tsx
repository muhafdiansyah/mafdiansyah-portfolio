"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FadeUp } from "@/components/MotionPrimitives";
import { Magnetic } from "@/components/effects/Magnetic";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { RoughHighlight } from "@/components/effects/RoughHighlight";
import { LottieAccent } from "@/components/effects/LottieAccent";
import { REEL_WAVE_LOTTIE } from "@/data/lottieAnimations";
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
    },
    {
      label: PROFILE.contacts.whatsapp.label,
      value: PROFILE.contacts.whatsapp.handle,
      sub: "Fastest way to chat about IT or design projects",
      href: PROFILE.contacts.whatsapp.url,
      Icon: WhatsAppIcon,
    },
    {
      label: PROFILE.contacts.instagram.label,
      value: PROFILE.contacts.instagram.handle,
      sub: "Personal updates & creative snapshots",
      href: PROFILE.contacts.instagram.url,
      Icon: InstagramIcon,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-[#0A0A0B]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <div className="flex items-center gap-3 mb-5">
            <span className="font-mono text-xs text-[#E85D3F] tabular-nums">
              06
            </span>
            <span className="h-px w-8 bg-[#F4F1EA]/20" />
            <span className="font-mono text-xs text-[#A39E95]">Contact</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.0] text-[#F4F1EA] max-w-4xl">
            Have a project or video in mind?{" "}
            <RoughHighlight type="underline" color="#E85D3F" strokeWidth={2.2} delay={240}>
              <span className="font-serif italic font-normal text-[#E85D3F]">
                Let&apos;s talk
              </span>
            </RoughHighlight>
          </h2>

          <p className="mt-5 max-w-2xl text-base md:text-lg text-[#A39E95] leading-relaxed">
            Whether you want to talk about{" "}
            <strong className="font-semibold text-[#F4F1EA]">
              IT system analysis
            </strong>
            ,{" "}
            <strong className="font-semibold text-[#F4F1EA]">
              software project management
            </strong>
            , or book a{" "}
            <strong className="font-semibold text-[#F4F1EA]">
              music video commission
            </strong>
            , reach out on whichever platform feels easiest.
          </p>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Professional & Direct Channels */}
          <FadeUp delay={0.06} className="lg:col-span-7">
            <SpotlightCard
              spotlightColor="rgba(244, 241, 234, 0.05)"
              className="h-full rounded-2xl border border-[#F4F1EA]/12 bg-[#111114] p-6 sm:p-8"
            >
              <div className="h-full flex flex-col justify-between gap-6">
                <div>
                  <p className="font-mono text-xs text-[#62C5D8] mb-5">
                    Professional &amp; direct
                  </p>

                  <div className="divide-y divide-[#F4F1EA]/10">
                    {directChannels.map(({ label, value, sub, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="group py-4.5 first:pt-2 last:pb-2 flex items-center justify-between gap-4 transition-colors"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F4F1EA]/12 bg-[#16161A] text-[#D6D2C9] transition-colors duration-200 group-hover:border-[#E85D3F]/50 group-hover:text-[#E85D3F]">
                            <Icon className="w-5 h-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-mono text-[11px] text-[#6E6A63]">
                              {label}
                            </p>
                            <p className="font-display text-lg sm:text-2xl font-semibold text-[#F4F1EA] group-hover:text-[#E85D3F] transition-colors truncate tabular-nums">
                              {value}
                            </p>
                            <p className="text-xs text-[#A39E95] mt-0.5">{sub}</p>
                          </div>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F4F1EA]/14 text-[#F4F1EA] transition-colors duration-200 group-hover:border-[#E85D3F] group-hover:bg-[#E85D3F] group-hover:text-[#0A0A0B]">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F4F1EA]/10 flex items-center justify-between text-xs text-[#A39E95]">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#62C5D8]" />
                    <span>Based in Yogyakarta, Indonesia (WIB / UTC+7)</span>
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </FadeUp>

          {/* Freelance Motion Commission Channels (RayquazaMV) */}
          <FadeUp delay={0.12} className="lg:col-span-5">
            <SpotlightCard
              spotlightColor="rgba(232, 93, 63, 0.08)"
              className="h-full rounded-2xl border border-[#E85D3F]/30 bg-[#141010] p-6 sm:p-8"
            >
              <div className="h-full flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#E85D3F]">
                      <LottieAccent animationData={REEL_WAVE_LOTTIE} className="w-5 h-5" />
                      <span>Video commissions · RayquazaMV</span>
                    </span>
                    <span className="font-mono text-xs text-[#D6D2C9] tabular-nums">
                      5.0★ · 100+ reviews
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#F4F1EA]">
                    Looking for a Music Video or Debut Teaser?
                  </h3>
                  <p className="mt-2 text-sm text-[#A39E95] leading-relaxed">
                    Place an{" "}
                    <strong className="font-semibold text-[#F4F1EA]">
                      official order through VGen
                    </strong>
                    , or message me on{" "}
                    <strong className="font-semibold text-[#F4F1EA]">
                      X or Discord
                    </strong>{" "}
                    first to chat about your idea, timeline, and budget.
                  </p>

                  <div className="mt-6 space-y-3">
                    <Magnetic strength={0.16} className="block w-full">
                      <a
                        href={PROFILE.contacts.vgen.url}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="VGEN"
                        className="group w-full inline-flex items-center justify-between rounded-xl bg-[#E85D3F] px-5 py-4 text-sm font-semibold text-[#0A0A0B] transition-colors duration-200 hover:bg-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
                      >
                        <span className="inline-flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0A0B]/15">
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
                      className="group w-full inline-flex items-center justify-between rounded-xl border border-[#F4F1EA]/16 bg-[#0E0B0B] px-5 py-3.5 text-sm font-medium text-[#F4F1EA] transition-colors duration-200 hover:border-[#F4F1EA]/40"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A1616] text-[#F4F1EA]">
                          <XTwitterIcon className="w-4 h-4" />
                        </span>
                        <span>Contact via X ({PROFILE.contacts.x.handle})</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#A39E95] group-hover:text-[#F4F1EA]" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDiscord}
                      data-cursor="COPY"
                      className="group w-full inline-flex items-center justify-between rounded-xl border border-[#F4F1EA]/14 bg-[#0E0B0B] px-5 py-3.5 text-sm font-medium text-[#D6D2C9] transition-colors duration-200 hover:border-[#F4F1EA]/35 hover:text-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F]"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A1616] text-[#D6D2C9]">
                          <DiscordIcon className="w-4 h-4" />
                        </span>
                        <span>
                          Discord:{" "}
                          <span className="font-mono text-[#F4F1EA]">
                            {PROFILE.contacts.discord.handle}
                          </span>
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A39E95] group-hover:text-[#E85D3F]">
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
