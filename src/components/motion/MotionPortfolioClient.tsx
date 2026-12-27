"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  Eye,
  Film,
  Globe,
  Play,
  ShieldAlert,
  Star,
} from "lucide-react";
import {
  COMMISSION_SERVICES,
  FEATURED_REEL,
  MOTION_STUDIO,
  MOTION_VIDEOS,
} from "@/data/motionProjects";
import { PROFILE } from "@/data/profile";
import { FadeUp, MaskedLine } from "@/components/MotionPrimitives";
import { Magnetic } from "@/components/effects/Magnetic";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { RoughHighlight } from "@/components/effects/RoughHighlight";
import { LottieAccent } from "@/components/effects/LottieAccent";
import { REEL_WAVE_LOTTIE } from "@/data/lottieAnimations";
import { DiscordIcon, VGenIcon, XTwitterIcon } from "@/components/BrandIcons";
import { RichText } from "@/components/RichText";

const STAT_ICONS = {
  film: Film,
  eye: Eye,
  star: Star,
  globe: Globe,
};

export function MotionPortfolioClient() {
  const featuredVideo = FEATURED_REEL;
  const [inlinePlayingIds, setInlinePlayingIds] = useState<Record<string, boolean>>({});
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const handleInlinePlay = (id: string) => {
    setInlinePlayingIds((prev) => ({ ...prev, [id]: true }));
  };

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
    <div className="min-h-screen bg-[#08080A] text-[#F4F1EA] pt-24 md:pt-28">
      {/* Clean Matte Cinema Hero */}
      <section className="border-b border-[#F4F1EA]/10 pb-14 md:pb-18">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#A39E95] hover:text-[#E85D3F] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to overview</span>
            </Link>

            {/* High-Contrast Commission Information Button (No Conic Slop or Ping) */}
            <Magnetic strength={0.22}>
              <a
                href="#commissions"
                data-cursor="PRICING & TOS"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#E85D3F] px-5 py-2.5 font-mono text-xs font-semibold text-[#0A0A0B] transition-colors duration-200 hover:bg-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
              >
                <span className="h-2 w-2 rounded-full bg-[#0A0A0B]" />
                <span>Commission Information</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#E85D3F] mb-3">
                Main portfolio · 02 · RayquazaMV
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-[3.9rem] font-bold tracking-[-0.04em] leading-[0.96]">
                <MaskedLine>Motion Design &amp;</MaskedLine>
                <MaskedLine delay={0.1}>
                  Video{" "}
                  <span className="font-serif italic font-normal text-[#E85D3F]">
                    Editing
                  </span>
                </MaskedLine>
              </h1>
              <p className="mt-5 max-w-2xl text-sm sm:text-base text-[#A39E95] leading-relaxed">
                <RichText text={MOTION_STUDIO.bio} />
              </p>
            </div>

            {/* Horizontal Disciplined Key Indicators */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
              {MOTION_STUDIO.stats.map((stat) => {
                const Icon = STAT_ICONS[stat.icon];
                return (
                  <div
                    key={stat.label}
                    className="group rounded-xl border border-[#F4F1EA]/10 bg-[#121114] px-3.5 py-3 flex items-center gap-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#E85D3F]/50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A090B] border border-[#F4F1EA]/8 text-[#E85D3F]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-lg sm:text-xl font-semibold leading-tight whitespace-nowrap text-[#F4F1EA] tabular-nums">
                        {stat.value}
                      </p>
                      <p className="text-[11px] text-[#A39E95] mt-0.5 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* A. COMPACT FEATURED REEL */}
      <section
        id="screening-stage"
        className="py-12 md:py-16 border-b border-[#F4F1EA]/10"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="font-mono text-xs text-[#E85D3F]">
                Featured reel
              </span>
              <a
                href={featuredVideo.watchUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A39E95] hover:text-[#F4F1EA] transition-colors"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="glass-panel rounded-2xl border border-[#F4F1EA]/14 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 relative aspect-video w-full bg-black">
                <iframe
                  key={featuredVideo.youtubeId}
                  src={`${featuredVideo.embedUrl}?rel=0&modestbranding=1`}
                  title={featuredVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5 bg-[#121115]">
                <div>
                  <span className="font-mono text-xs text-[#E85D3F]">
                    Featured highlight
                  </span>
                  <p className="font-mono text-xs text-[#A39E95] mt-3">
                    {featuredVideo.artist}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F1EA] mt-1 leading-snug">
                    {featuredVideo.title}
                  </h2>
                  <p className="text-sm text-[#A39E95] mt-2.5 leading-relaxed">
                    <RichText text={featuredVideo.note} />
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#6E6A63]">
                    YouTube · {featuredVideo.youtubeId}
                  </span>
                  <a
                    href={featuredVideo.watchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#F4F1EA]/18 px-3.5 py-2 text-xs font-mono text-[#F4F1EA] hover:border-[#E85D3F] hover:text-[#E85D3F] transition-colors"
                  >
                    <span>Watch on YouTube</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* COMPACT 3-COLUMN VIDEO GALLERY */}
      <section className="py-12 md:py-16 border-b border-[#F4F1EA]/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#F4F1EA]/12">
              <div>
                <p className="font-mono text-xs text-[#E85D3F] mb-2">
                  Selected works
                </p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.03em]">
                  Music Videos &amp;{" "}
                  <span className="font-serif italic font-normal text-[#F4F1EA]">
                    Edits
                  </span>
                </h2>
              </div>
              <p className="text-xs text-[#A39E95]">
                Click play on any card to watch inline, or open the original video on YouTube.
              </p>
            </div>
          </FadeUp>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MOTION_VIDEOS.map((video, idx) => {
              const isPlayingInline = Boolean(inlinePlayingIds[video.id]);

              return (
                <FadeUp key={video.id} delay={(idx % 3) * 0.04}>
                  <SpotlightCard
                    spotlightColor="rgba(232, 93, 63, 0.08)"
                    className="h-full rounded-2xl border border-[#F4F1EA]/10 bg-[#100F13] hover:border-[#F4F1EA]/25 transition-colors duration-200"
                  >
                    <article className="group h-full flex flex-col justify-between">
                      <div className="relative aspect-video w-full bg-black overflow-hidden">
                        {isPlayingInline ? (
                          <iframe
                            src={`${video.embedUrl}?autoplay=1&rel=0&modestbranding=1`}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full border-0"
                          />
                        ) : (
                          <>
                            <img
                              src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                              alt={video.title}
                              width={480}
                              height={360}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 brightness-90 group-hover:brightness-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/75 via-transparent to-transparent" />

                            <button
                              type="button"
                              onClick={() => handleInlinePlay(video.id)}
                              data-cursor="PLAY"
                              aria-label={`Play ${video.title}`}
                              className="absolute inset-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E85D3F]"
                            >
                              <span className="glass-chip flex h-12 w-12 items-center justify-center rounded-full border border-[#F4F1EA]/50 text-[#F4F1EA] transition-colors duration-200 group-hover:bg-[#E85D3F] group-hover:border-[#E85D3F] group-hover:text-[#0A0A0B]">
                                <Play className="w-4 h-4 fill-current ml-0.5" />
                              </span>
                            </button>
                          </>
                        )}
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <p className="font-mono text-[11px] text-[#A39E95] truncate">
                            {video.artist}
                          </p>
                          <h3 className="font-display text-base font-semibold text-[#F4F1EA] mt-0.5 leading-snug line-clamp-2">
                            {video.title}
                          </h3>
                          <p className="text-xs text-[#A39E95] mt-1.5 leading-relaxed line-clamp-2">
                            {video.note}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-[#F4F1EA]/10 flex items-center justify-end">
                          <a
                            href={video.watchUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A39E95] hover:text-[#E85D3F] transition-colors"
                          >
                            <span>Watch on YouTube</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* B. COMMISSION STUDIO: PRICING, SAMPLES, TOS & BOOKING */}
      <section
        id="commissions"
        className="py-20 md:py-28 bg-[#0C0A0B]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-12">
          {/* Studio Header + Official Booking Channels */}
          <FadeUp>
            <div className="rounded-2xl border border-[#E85D3F]/35 bg-[#120E0F] p-7 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs">
                    <span className="inline-flex items-center gap-2 text-[#E85D3F] font-semibold">
                      <LottieAccent animationData={REEL_WAVE_LOTTIE} className="w-6 h-6" />
                      <span>Commission Information · RayquazaMV</span>
                    </span>
                    <span className="text-[#F4F1EA]/20">·</span>
                    <span className="inline-flex items-center gap-1 text-[#F4F1EA] tabular-nums">
                      <Star className="w-3.5 h-3.5 text-[#E85D3F] fill-current" />
                      5.0 · 100+ VGen reviews
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#F4F1EA]">
                    Let&apos;s edit your next{" "}
                    <RoughHighlight type="highlight" color="rgba(232, 93, 63, 0.34)" padding={[1, 8]} delay={260}>
                      <span className="font-serif italic font-normal text-[#F4F1EA]">
                        music video
                      </span>
                    </RoughHighlight>
                  </h2>

                  <p className="mt-4 text-sm sm:text-base text-[#A39E95] leading-relaxed max-w-2xl">
                    I take commissions for{" "}
                    <strong className="font-semibold text-[#F4F1EA]">
                      AMV edits, Music Videos, Lyric Videos, Debut and Promotional Teasers, Stingers, and Showreels
                    </strong>
                    . Browse the{" "}
                    <strong className="font-semibold text-[#F4F1EA]">
                      rates, turnaround times, and Terms of Service
                    </strong>{" "}
                    below, then submit a request on{" "}
                    <strong className="font-semibold text-[#F4F1EA]">
                      VGen
                    </strong>{" "}
                    or reach out directly to discuss your song.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {MOTION_STUDIO.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-[#F4F1EA]/12 bg-[#0B090A] px-3 py-1.5 font-mono text-xs text-[#D6D2C9]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* THREE COMMISSION CHANNELS WITH BRAND ICONS */}
                <div className="lg:col-span-5 rounded-2xl border border-[#F4F1EA]/12 bg-[#0B090A] p-5 sm:p-6 space-y-3">
                  <p className="font-mono text-xs text-[#A39E95] mb-1">
                    How to book a slot
                  </p>

                  {/* 1. VGen (Primary CTA) */}
                  <Magnetic strength={0.18} className="block w-full">
                    <a
                      href={PROFILE.contacts.vgen.url}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="COMMISSION"
                      className="group w-full flex items-center justify-between rounded-xl bg-[#E85D3F] px-5 py-4 text-[#0A0A0B] transition-colors duration-200 hover:bg-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
                    >
                      <span className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A0A0B]/15">
                          <VGenIcon className="w-5 h-5" />
                        </span>
                        <span>
                          <span className="block font-display text-base sm:text-lg font-bold tracking-tight">
                            Request a Commission
                          </span>
                          <span className="block font-mono text-[11px] opacity-80">
                            Official order submission on VGen
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Magnetic>

                  {/* 2. X / Twitter */}
                  <a
                    href={PROFILE.contacts.x.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group w-full flex items-center justify-between rounded-xl border border-[#F4F1EA]/16 bg-[#131012] px-5 py-3.5 text-[#F4F1EA] transition-colors duration-200 hover:border-[#F4F1EA]/45"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1D191B] text-[#F4F1EA]">
                        <XTwitterIcon className="w-4 h-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">
                          Contact via X
                        </span>
                        <span className="block font-mono text-[11px] text-[#A39E95]">
                          Questions &amp; quotes · @rayquazamv
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#A39E95] group-hover:text-[#F4F1EA]" />
                  </a>

                  {/* 3. Discord */}
                  <button
                    type="button"
                    onClick={handleCopyDiscord}
                    data-cursor="COPY"
                    className="group w-full flex items-center justify-between rounded-xl border border-[#F4F1EA]/14 bg-[#131012] px-5 py-3.5 text-left transition-colors duration-200 hover:border-[#F4F1EA]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1D191B] text-[#D6D2C9]">
                        <DiscordIcon className="w-4 h-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-[#F4F1EA]">
                          Discord ·{" "}
                          <span className="font-mono text-[#E85D3F]">
                            {PROFILE.contacts.discord.handle}
                          </span>
                        </span>
                        <span className="block font-mono text-[11px] text-[#A39E95]">
                          Click to copy username
                        </span>
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#A39E95]">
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
          </FadeUp>

          {/* SERVICES, RATES, TURNAROUND & YOUTUBE SAMPLE LINKS */}
          <div>
            <FadeUp>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                <div>
                  <p className="font-mono text-xs text-[#E85D3F] mb-2">
                    Services, price ranges &amp; samples
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#F4F1EA]">
                    Commission Tiers
                  </h3>
                </div>
                <div className="text-xs text-[#A39E95] max-w-md space-y-0.5">
                  {MOTION_STUDIO.pricingNotes.map((n) => (
                    <p key={n}>· {n}</p>
                  ))}
                </div>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {COMMISSION_SERVICES.map((service, idx) => {
                const isFlagship = Boolean(service.featured);
                return (
                  <FadeUp key={service.id} delay={idx * 0.04}>
                    <SpotlightCard
                      spotlightColor={
                        isFlagship
                          ? "rgba(232, 93, 63, 0.1)"
                          : "rgba(244, 241, 234, 0.05)"
                      }
                      className={`h-full rounded-2xl border p-6 transition-colors duration-200 ${
                        isFlagship
                          ? "border-[#E85D3F]/55 bg-[#161010]"
                          : "border-[#F4F1EA]/12 bg-[#110F12] hover:border-[#F4F1EA]/28"
                      }`}
                    >
                      <div className="h-full flex flex-col justify-between gap-5">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="font-mono text-xs text-[#6E6A63] tabular-nums">
                              Tier {service.index}
                            </span>
                            {isFlagship && (
                              <span className="rounded-md bg-[#E85D3F] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0A0A0B]">
                                Full production
                              </span>
                            )}
                          </div>

                          <h4 className="font-display text-xl sm:text-2xl font-bold text-[#F4F1EA]">
                            {service.name}
                          </h4>

                          {/* Prominent Price Range */}
                          <p
                            className={`mt-2 font-display text-2xl font-bold tracking-tight tabular-nums ${
                              isFlagship ? "text-[#E85D3F]" : "text-[#F4F1EA]"
                            }`}
                          >
                            {service.priceRange}
                          </p>

                          {/* Prominent Standard Turnaround Days */}
                          <div className="mt-3">
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F4F1EA]/16 bg-[#1A181C] px-3 py-1.5 font-mono text-xs font-semibold text-[#F4F1EA] tabular-nums">
                              <Clock className="w-3.5 h-3.5 text-[#E85D3F]" />
                              <span>{service.turnaround}</span>
                            </span>
                          </div>

                          <p className="mt-3.5 text-sm text-[#A39E95] leading-relaxed">
                            <RichText text={service.summary} />
                          </p>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-[#F4F1EA]/10">
                          <ul className="space-y-2">
                            {service.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs sm:text-[13px] text-[#B8B3AA] leading-relaxed"
                              >
                                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#E85D3F]" />
                                <span>
                                  <RichText text={item} />
                                </span>
                              </li>
                            ))}
                          </ul>

                          {/* Unmistakable Portfolio Sample / Quote Link */}
                          {service.portfolioUrl ? (
                            <a
                              href={service.portfolioUrl}
                              target="_blank"
                              rel="noreferrer"
                              data-cursor="YOUTUBE"
                              className={`group w-full inline-flex items-center justify-between gap-2 rounded-xl border px-4 py-3 font-mono text-xs font-semibold transition-colors duration-200 ${
                                isFlagship
                                  ? "border-[#E85D3F] bg-[#E85D3F] text-[#0A0A0B] hover:bg-[#F4F1EA] hover:border-[#F4F1EA]"
                                  : "border-[#E85D3F]/50 bg-[#E85D3F]/12 text-[#F4F1EA] hover:bg-[#E85D3F] hover:text-[#0A0A0B] hover:border-[#E85D3F]"
                              }`}
                            >
                              <span className="inline-flex items-center gap-2.5">
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span className="underline underline-offset-4 decoration-current/50 group-hover:decoration-current">
                                  View Tier Samples (YouTube)
                                </span>
                              </span>
                              <ExternalLink className="w-4 h-4 shrink-0" />
                            </a>
                          ) : (
                            <a
                              href={PROFILE.contacts.vgen.url}
                              target="_blank"
                              rel="noreferrer"
                              data-cursor="VGEN"
                              className="group w-full inline-flex items-center justify-between gap-2 rounded-xl border border-[#F4F1EA]/25 bg-[#1B181B] px-4 py-3 font-mono text-xs font-semibold text-[#F4F1EA] transition-colors duration-200 hover:bg-[#F4F1EA] hover:text-[#0A0A0B]"
                            >
                              <span className="inline-flex items-center gap-2.5">
                                <VGenIcon className="w-4 h-4" />
                                <span className="underline underline-offset-4 decoration-current/50 group-hover:decoration-current">
                                  Ask for Custom Quote on VGen
                                </span>
                              </span>
                              <ExternalLink className="w-4 h-4 shrink-0" />
                            </a>
                          )}
                        </div>
                      </div>
                    </SpotlightCard>
                  </FadeUp>
                );
              })}

              {/* What to Send for a Quote */}
              <FadeUp delay={0.2}>
                <SpotlightCard
                  spotlightColor="rgba(244, 241, 234, 0.05)"
                  className="h-full rounded-2xl border border-[#F4F1EA]/16 bg-[#131113] p-6"
                >
                  <div className="h-full flex flex-col justify-between gap-5">
                    <div>
                      <p className="inline-flex items-center gap-2 font-mono text-xs text-[#E85D3F] mb-3">
                        <ClipboardList className="w-4 h-4" />
                        <span>What to send for a quote</span>
                      </p>
                      <h4 className="font-display text-xl font-bold text-[#F4F1EA]">
                        Order Checklist
                      </h4>
                      <p className="text-xs text-[#A39E95] mt-1.5 leading-relaxed">
                        Send these details so I can estimate pricing and turnaround accurately:
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {MOTION_STUDIO.orderChecklist.map((item, i) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#F4F1EA]"
                          >
                            <span className="font-mono text-[#E85D3F] font-semibold tabular-nums">
                              0{i + 1}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={PROFILE.contacts.vgen.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4F1EA] px-4 py-3 font-mono text-xs font-semibold text-[#0A0A0B] hover:bg-[#E85D3F] transition-colors"
                    >
                      <span>Start Request on VGen</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </SpotlightCard>
              </FadeUp>
            </div>
          </div>

          {/* TERMS OF SERVICE & PAYMENT SYSTEM */}
          <FadeUp>
            <div className="rounded-2xl border border-[#F4F1EA]/12 bg-[#110F11] p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#F4F1EA]/10">
                <div>
                  <p className="inline-flex items-center gap-2 font-mono text-xs text-[#E85D3F] mb-2">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Terms of Service &amp; Payment</span>
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                    How Commissions Work
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#A39E95]">
                  Please read before placing an order
                </span>
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOTION_STUDIO.tosRules.map((rule, idx) => (
                  <div
                    key={rule.title}
                    className="rounded-xl border border-[#F4F1EA]/10 bg-[#0B090A] p-5"
                  >
                    <p className="font-mono text-xs text-[#E85D3F] mb-1.5 tabular-nums">
                      0{idx + 1}
                    </p>
                    <h4 className="font-display text-base font-semibold text-[#F4F1EA]">
                      {rule.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-[#A39E95] leading-relaxed">
                      <RichText text={rule.detail} />
                    </p>
                  </div>
                ))}
              </div>

              {/* Payment System */}
              <div className="mt-6 rounded-xl border border-[#F4F1EA]/14 bg-[#161416] p-5 sm:p-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7">
                    <p className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F1EA] mb-2">
                      <CreditCard className="w-4 h-4 text-[#E85D3F]" />
                      <span>Payment system</span>
                    </p>
                    <p className="text-sm text-[#A39E95] leading-relaxed">
                      <RichText text={MOTION_STUDIO.paymentSystem.milestone} />
                    </p>
                  </div>
                  <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                    {MOTION_STUDIO.paymentSystem.methods.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-[#F4F1EA]/10 bg-[#0C0A0C] px-4 py-2.5 flex items-center justify-between gap-2"
                      >
                        <span className="font-mono text-xs text-[#E85D3F]">
                          {m.label}
                        </span>
                        <span className="text-xs font-medium text-[#F4F1EA] text-right">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
