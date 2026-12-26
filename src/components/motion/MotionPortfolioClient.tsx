"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
  Sparkles,
  Star,
  Tv,
} from "lucide-react";
import {
  COMMISSION_SERVICES,
  MOTION_STUDIO,
  MOTION_VIDEOS,
  type CommissionService,
  type MotionVideoWork,
} from "@/data/motionProjects";
import { PROFILE } from "@/data/profile";
import { FadeUp, MaskedLine } from "@/components/MotionPrimitives";
import { Magnetic } from "@/components/effects/Magnetic";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { DiscordIcon, VGenIcon, XTwitterIcon } from "@/components/BrandIcons";

const STAT_ICONS = {
  film: Film,
  eye: Eye,
  star: Star,
  globe: Globe,
};

const STAT_STYLES = {
  ember: {
    border: "border-[#E85D3F]/40 hover:border-[#E85D3F]/85",
    bg: "bg-gradient-to-br from-[#E85D3F]/15 via-[#150C0B] to-[#0A090B]",
    iconBg: "bg-[#E85D3F]/20 text-[#FF856B]",
    value: "text-[#FF856B]",
  },
  gold: {
    border: "border-[#E5B869]/40 hover:border-[#E5B869]/85",
    bg: "bg-gradient-to-br from-[#E5B869]/15 via-[#16120A] to-[#0A090B]",
    iconBg: "bg-[#E5B869]/20 text-[#FAD68F]",
    value: "text-[#FAD68F]",
  },
  emerald: {
    border: "border-emerald-400/40 hover:border-emerald-400/85",
    bg: "bg-gradient-to-br from-emerald-400/15 via-[#0B1510] to-[#0A090B]",
    iconBg: "bg-emerald-400/20 text-emerald-300",
    value: "text-emerald-300",
  },
  cyan: {
    border: "border-[#62C5D8]/40 hover:border-[#62C5D8]/85",
    bg: "bg-gradient-to-br from-[#62C5D8]/15 via-[#0B1317] to-[#0A090B]",
    iconBg: "bg-[#62C5D8]/20 text-[#7CE0F3]",
    value: "text-[#7CE0F3]",
  },
};

const TIER_ACCENTS: Record<
  CommissionService["accent"],
  {
    border: string;
    price: string;
    turnaround: string;
    spotlight: string;
    check: string;
    sampleBtn: string;
  }
> = {
  cyan: {
    border: "border-[#62C5D8]/28 hover:border-[#62C5D8]/70",
    price: "text-[#7CE0F3]",
    turnaround: "border-[#62C5D8]/40 bg-[#62C5D8]/14 text-[#8AE6F7]",
    spotlight: "rgba(98, 197, 216, 0.14)",
    check: "text-[#7CE0F3]",
    sampleBtn:
      "border-[#62C5D8]/55 bg-[#62C5D8]/16 text-[#A3EFFC] hover:bg-[#62C5D8] hover:text-[#071014] hover:border-[#62C5D8] shadow-[0_6px_22px_-8px_rgba(98,197,216,0.55)]",
  },
  gold: {
    border: "border-[#E5B869]/32 hover:border-[#E5B869]/75",
    price: "text-[#FAD68F]",
    turnaround: "border-[#E5B869]/45 bg-[#E5B869]/14 text-[#FAD68F]",
    spotlight: "rgba(229, 184, 105, 0.14)",
    check: "text-[#FAD68F]",
    sampleBtn:
      "border-[#E5B869]/60 bg-[#E5B869]/16 text-[#FDE3AE] hover:bg-[#E5B869] hover:text-[#0A0A0C] hover:border-[#E5B869] shadow-[0_6px_22px_-8px_rgba(229,184,105,0.55)]",
  },
  ember: {
    border: "border-[#E85D3F]/50 hover:border-[#E85D3F]/90 shadow-[0_16px_50px_-22px_rgba(232,93,63,0.45)]",
    price: "text-[#FF856B]",
    turnaround: "border-[#E85D3F]/50 bg-[#E85D3F]/18 text-[#FF9B85]",
    spotlight: "rgba(232, 93, 63, 0.18)",
    check: "text-[#FF856B]",
    sampleBtn:
      "border-[#E85D3F]/70 bg-[#E85D3F]/22 text-[#FFB19F] hover:bg-[#E85D3F] hover:text-[#0A0A0C] hover:border-[#E85D3F] shadow-[0_8px_24px_-8px_rgba(232,93,63,0.65)]",
  },
  violet: {
    border: "border-violet-400/32 hover:border-violet-400/75",
    price: "text-violet-300",
    turnaround: "border-violet-400/45 bg-violet-400/14 text-violet-200",
    spotlight: "rgba(167, 139, 250, 0.14)",
    check: "text-violet-300",
    sampleBtn:
      "border-violet-400/60 bg-violet-400/18 text-violet-200 hover:bg-violet-400 hover:text-[#0A0A0C] hover:border-violet-400 shadow-[0_6px_22px_-8px_rgba(167,139,250,0.55)]",
  },
  emerald: {
    border: "border-emerald-400/32 hover:border-emerald-400/75",
    price: "text-emerald-300",
    turnaround: "border-emerald-400/45 bg-emerald-400/14 text-emerald-200",
    spotlight: "rgba(52, 211, 153, 0.14)",
    check: "text-emerald-300",
    sampleBtn:
      "border-emerald-400/60 bg-emerald-400/18 text-emerald-200 hover:bg-emerald-400 hover:text-[#0A0A0C] hover:border-emerald-400 shadow-[0_6px_22px_-8px_rgba(52,211,153,0.55)]",
  },
};

export function MotionPortfolioClient() {
  const [featuredVideo, setFeaturedVideo] = useState<MotionVideoWork>(
    MOTION_VIDEOS[0]
  );
  const [inlinePlayingIds, setInlinePlayingIds] = useState<Record<string, boolean>>({});
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const handleInlinePlay = (id: string) => {
    setInlinePlayingIds((prev) => ({ ...prev, [id]: true }));
  };

  const handleLoadInStage = (video: MotionVideoWork) => {
    setFeaturedVideo(video);
    const stageEl = document.getElementById("screening-stage");
    if (stageEl) {
      stageEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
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
    <div className="min-h-screen bg-[#070709] text-[#F4F1EA] pt-24 md:pt-28">
      {/* Hero with Animated "Commission Information" CTA */}
      <section className="relative border-b border-[#F4F1EA]/10 overflow-hidden pb-14 md:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-[12%] h-[420px] w-[420px] rounded-full bg-[#E85D3F]/18 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-[8%] h-[340px] w-[340px] rounded-full bg-[#E5B869]/12 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A19C92] hover:text-[#E85D3F] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </Link>

            {/* Highly Noticeable Animated "Commission Information" Button */}
            <Magnetic strength={0.22}>
              <a
                href="#commissions"
                data-cursor="PRICING & TOS"
                className="group relative inline-flex items-center gap-2.5 rounded-full p-[1.5px] overflow-hidden shadow-[0_0_32px_-4px_rgba(232,93,63,0.65)]"
              >
                {/* Animated Rotating Gradient Border Ring */}
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute inset-[-120%] bg-[conic-gradient(from_0deg,#E85D3F,#FAD68F,#62C5D8,#E85D3F)]"
                />
                {/* Inner Pill */}
                <span className="relative z-10 inline-flex items-center gap-2.5 rounded-full bg-[#130C0B] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#F4F1EA] group-hover:bg-[#E85D3F] group-hover:text-[#0A0A0C] transition-colors">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF856B] opacity-80" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E85D3F] group-hover:bg-[#0A0A0C]" />
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#FAD68F] group-hover:text-[#0A0A0C]" />
                  <span>Commission Information</span>
                  <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
                </span>
              </a>
            </Magnetic>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF856B] mb-3">
                Main Portfolio · 02 // RayquazaMV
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
              <p className="mt-5 max-w-2xl text-sm sm:text-base text-[#B6B1A7] leading-relaxed">
                {MOTION_STUDIO.bio}
              </p>
            </div>

            {/* Colorful Icon-Backed Key Indicators */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
              {MOTION_STUDIO.stats.map((stat) => {
                const Icon = STAT_ICONS[stat.icon];
                const style = STAT_STYLES[stat.accent];
                return (
                  <motion.div
                    key={stat.label}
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
                        className={`font-display text-lg sm:text-xl font-bold leading-tight whitespace-nowrap ${style.value}`}
                      >
                        {stat.value}
                      </p>
                      <p className="text-[11px] text-[#C8C3B8] mt-0.5 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* A. COMPACT FEATURED REEL STAGE (Balanced 2-Column Split) */}
      <section
        id="screening-stage"
        className="relative py-12 md:py-16 border-b border-[#F4F1EA]/10"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#E85D3F] animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF856B]">
                  Featured Reel
                </span>
              </div>
              <a
                href={featuredVideo.watchUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A19C92] hover:text-[#F4F1EA] transition-colors"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Compact Side-by-Side Featured Player */}
            <div className="rounded-2xl border border-[#F4F1EA]/15 bg-[#0C0B0E] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_24px_70px_-30px_rgba(232,93,63,0.28)]">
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

              <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5 bg-[#0E0D11]">
                <div>
                  <span className="inline-block rounded-full border border-[#E5B869]/35 bg-[#E5B869]/12 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#FAD68F]">
                    Now Playing
                  </span>
                  <p className="font-mono text-xs text-[#E5B869] mt-3">
                    {featuredVideo.artist}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F1EA] mt-1 leading-snug">
                    {featuredVideo.title}
                  </h2>
                  <p className="text-sm text-[#A19C92] mt-2.5 leading-relaxed">
                    {featuredVideo.note}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[10px] text-[#69655E]">
                    ID: {featuredVideo.youtubeId}
                  </span>
                  <a
                    href={featuredVideo.watchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F4F1EA]/20 px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#F4F1EA] hover:border-[#E85D3F] hover:text-[#E85D3F] transition-colors"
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

      {/* COMPACT 3-COLUMN VIDEO GALLERY (NO FILTERS) */}
      <section className="py-12 md:py-16 border-b border-[#F4F1EA]/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#F4F1EA]/12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF856B] mb-2">
                  Selected Works · 09 Videos
                </p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.03em]">
                  Music Videos &amp;{" "}
                  <span className="font-serif italic font-normal text-[#FAD68F]">
                    Edits
                  </span>
                </h2>
              </div>
              <p className="text-xs text-[#A19C92]">
                Click play on any card, or load it into the featured player above.
              </p>
            </div>
          </FadeUp>

          {/* Compact 3-Column Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MOTION_VIDEOS.map((video, idx) => {
              const isPlayingInline = Boolean(inlinePlayingIds[video.id]);
              const isInStage = featuredVideo.id === video.id;

              return (
                <FadeUp key={video.id} delay={(idx % 3) * 0.05}>
                  <SpotlightCard
                    spotlightColor="rgba(232, 93, 63, 0.14)"
                    className={`h-full rounded-2xl border transition-all duration-300 ${
                      isInStage
                        ? "border-[#E85D3F]/65 bg-[#120E0F]"
                        : "border-[#F4F1EA]/12 bg-[#0E0D11] hover:border-[#F4F1EA]/28"
                    }`}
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
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-90 group-hover:brightness-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-[#070709]/25" />

                            <button
                              type="button"
                              onClick={() => handleInlinePlay(video.id)}
                              data-cursor="PLAY"
                              aria-label={`Play ${video.title}`}
                              className="absolute inset-0 flex items-center justify-center focus:outline-none"
                            >
                              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F4F1EA]/50 bg-[#0A0A0C]/65 backdrop-blur-md text-[#F4F1EA] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E85D3F] group-hover:border-[#E85D3F] group-hover:text-[#0A0A0C]">
                                <Play className="w-4 h-4 fill-current ml-0.5" />
                              </span>
                            </button>
                          </>
                        )}
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <p className="font-mono text-[10px] text-[#E5B869] truncate">
                            {video.artist}
                          </p>
                          <h3 className="font-display text-base font-semibold text-[#F4F1EA] mt-0.5 leading-snug line-clamp-2">
                            {video.title}
                          </h3>
                          <p className="text-xs text-[#A19C92] mt-1.5 leading-relaxed line-clamp-2">
                            {video.note}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-[#F4F1EA]/10 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => handleLoadInStage(video)}
                            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#FF856B] hover:text-[#F4F1EA] transition-colors"
                          >
                            <Tv className="w-3 h-3" />
                            <span>{isInStage ? "In Stage" : "Load Featured"}</span>
                          </button>

                          <a
                            href={video.watchUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[10px] text-[#A19C92] hover:text-[#F4F1EA] transition-colors"
                          >
                            <span>YouTube</span>
                            <ArrowUpRight className="w-3 h-3" />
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

      {/* B. FLAGSHIP COMMISSION STUDIO — PRICING, SAMPLES, TOS & CONTACT */}
      <section
        id="commissions"
        className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-[#110B0A] via-[#0B090A] to-[#070709]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-[880px] rounded-full bg-[#E85D3F]/18 blur-[150px]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-12">
          {/* Studio Banner + Official Contact Channels */}
          <FadeUp>
            <div className="relative rounded-3xl border border-[#E85D3F]/45 bg-[#120D0D]/95 p-7 sm:p-10 lg:p-12 shadow-[0_28px_90px_-30px_rgba(232,93,63,0.35)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#E85D3F]/20 border border-[#E85D3F]/50 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF9B85]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Commission Information · RayquazaMV</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-400/15 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>5.0★ · 100+ VGen Reviews</span>
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#F4F1EA]">
                    Let&apos;s edit your next{" "}
                    <span className="font-serif italic font-normal text-[#E85D3F]">
                      music video
                    </span>
                  </h2>

                  <p className="mt-4 text-sm sm:text-base text-[#C8C3B8] leading-relaxed max-w-2xl">
                    I take commissions for AMV edits, Music Videos, Lyric Videos, Debut &amp;
                    Promotional Teasers, Stingers, and Showreels. Browse the rates,
                    turnaround times, and Terms of Service below — then submit a request on
                    VGen or reach out directly to discuss your song.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {MOTION_STUDIO.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-[#F4F1EA]/15 bg-[#0A0809] px-3 py-1.5 font-mono text-[11px] text-[#E8E4DC]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* THREE COMMISSION CHANNELS WITH BRAND ICONS */}
                <div className="lg:col-span-5 rounded-2xl border border-[#F4F1EA]/14 bg-[#0A0809]/92 p-5 sm:p-6 space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A19C92] mb-1">
                    How to Book a Slot
                  </p>

                  {/* 1. VGen — Primary CTA */}
                  <Magnetic strength={0.18} className="block w-full">
                    <a
                      href={PROFILE.contacts.vgen.url}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="COMMISSION"
                      className="group w-full flex items-center justify-between rounded-2xl bg-[#E85D3F] px-5 py-4 text-[#0A0A0C] shadow-[0_14px_40px_-10px_rgba(232,93,63,0.7)] transition-all duration-300 hover:bg-[#F4F1EA] hover:-translate-y-0.5"
                    >
                      <span className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A0A0C]/15">
                          <VGenIcon className="w-5 h-5" />
                        </span>
                        <span>
                          <span className="block font-display text-base sm:text-lg font-bold tracking-tight">
                            Request a Commission
                          </span>
                          <span className="block font-mono text-[10px] uppercase tracking-wider opacity-80">
                            Official Order Submission · VGen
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
                    className="group w-full flex items-center justify-between rounded-2xl border border-[#F4F1EA]/20 bg-[#131013] px-5 py-3.5 text-[#F4F1EA] transition-all duration-300 hover:border-[#F4F1EA]/55"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F1EA]/10 text-[#F4F1EA]">
                        <XTwitterIcon className="w-4 h-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">
                          Contact via X
                        </span>
                        <span className="block font-mono text-[10px] text-[#A19C92]">
                          Questions &amp; quotes · @rayquazamv
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#A19C92] group-hover:text-[#F4F1EA]" />
                  </a>

                  {/* 3. Discord */}
                  <button
                    type="button"
                    onClick={handleCopyDiscord}
                    data-cursor="COPY"
                    className="group w-full flex items-center justify-between rounded-2xl border border-[#F4F1EA]/15 bg-[#131013]/75 px-5 py-3.5 text-left transition-all duration-300 hover:border-[#5865F2]/60"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5865F2]/20 text-[#8D97FF]">
                        <DiscordIcon className="w-4 h-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-[#F4F1EA]">
                          Discord ·{" "}
                          <span className="font-mono text-[#FAD68F]">
                            {PROFILE.contacts.discord.handle}
                          </span>
                        </span>
                        <span className="block font-mono text-[10px] text-[#A19C92]">
                          Click to copy username
                        </span>
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A19C92]">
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

          {/* SERVICES, PRICE RANGES, HIGHLIGHTED STANDARD DAYS & PORTFOLIO LINKS */}
          <div>
            <FadeUp>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF856B] mb-2">
                    Services, Price Ranges &amp; Samples
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#F4F1EA]">
                    Commission Tiers
                  </h3>
                </div>
                <div className="text-xs text-[#A19C92] max-w-md space-y-0.5">
                  {MOTION_STUDIO.pricingNotes.map((n) => (
                    <p key={n}>· {n}</p>
                  ))}
                </div>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {COMMISSION_SERVICES.map((service, idx) => {
                const style = TIER_ACCENTS[service.accent];
                return (
                  <FadeUp key={service.id} delay={idx * 0.05}>
                    <SpotlightCard
                      spotlightColor={style.spotlight}
                      className={`h-full rounded-2xl border ${style.border} bg-[#100D10] p-6 transition-all duration-300`}
                    >
                      <div className="h-full flex flex-col justify-between gap-5">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="font-mono text-xs text-[#8E8A82]">
                              TIER {service.index}
                            </span>
                            {service.featured && (
                              <span className="rounded-full bg-[#E85D3F] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0A0A0C]">
                                Full Production
                              </span>
                            )}
                          </div>

                          <h4 className="font-display text-xl sm:text-2xl font-bold text-[#F4F1EA]">
                            {service.name}
                          </h4>

                          {/* Prominent Price Range */}
                          <p
                            className={`mt-2 font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight ${style.price}`}
                          >
                            {service.priceRange}
                          </p>

                          {/* Highlighted Standard Turnaround Days Badge */}
                          <div className="mt-3">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${style.turnaround}`}
                            >
                              <Clock className="w-3.5 h-3.5" />
                              <span>{service.turnaround}</span>
                            </span>
                          </div>

                          <p className="mt-3.5 text-sm text-[#B6B1A7] leading-relaxed">
                            {service.summary}
                          </p>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-[#F4F1EA]/10">
                          {/* Differentiator-only checklist */}
                          <ul className="space-y-2">
                            {service.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs sm:text-[13px] text-[#E8E4DC] leading-relaxed"
                              >
                                <CheckCircle2
                                  className={`w-4 h-4 shrink-0 mt-0.5 ${style.check}`}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Portfolio Sample Link (from Carrd "Click here") */}
                          {service.portfolioUrl ? (
                            <a
                              href={service.portfolioUrl}
                              target="_blank"
                              rel="noreferrer"
                              data-cursor="YOUTUBE"
                              className={`group w-full inline-flex items-center justify-between gap-2 rounded-xl border px-4 py-3 font-mono text-xs font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${style.sampleBtn}`}
                            >
                              <span className="inline-flex items-center gap-2.5">
                                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-current/15">
                                  <Play className="w-3 h-3 fill-current ml-0.5" />
                                </span>
                                <span className="underline underline-offset-4 decoration-current/45 group-hover:decoration-current">
                                  View Tier Samples (YouTube)
                                </span>
                              </span>
                              <ExternalLink className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                          ) : (
                            <a
                              href={PROFILE.contacts.vgen.url}
                              target="_blank"
                              rel="noreferrer"
                              data-cursor="VGEN"
                              className={`group w-full inline-flex items-center justify-between gap-2 rounded-xl border px-4 py-3 font-mono text-xs font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${style.sampleBtn}`}
                            >
                              <span className="inline-flex items-center gap-2.5">
                                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-current/15">
                                  <VGenIcon className="w-3.5 h-3.5" />
                                </span>
                                <span className="underline underline-offset-4 decoration-current/45 group-hover:decoration-current">
                                  Ask for Custom Quote on VGen
                                </span>
                              </span>
                              <ExternalLink className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </SpotlightCard>
                  </FadeUp>
                );
              })}

              {/* What to Prepare Before Ordering Card */}
              <FadeUp delay={0.25}>
                <SpotlightCard
                  spotlightColor="rgba(229, 184, 105, 0.14)"
                  className="h-full rounded-2xl border border-[#E5B869]/35 bg-[#14110B] p-6"
                >
                  <div className="h-full flex flex-col justify-between gap-5">
                    <div>
                      <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FAD68F] mb-3">
                        <ClipboardList className="w-4 h-4" />
                        <span>What to Send for a Quote</span>
                      </p>
                      <h4 className="font-display text-xl font-bold text-[#F4F1EA]">
                        Order Checklist
                      </h4>
                      <p className="text-xs text-[#A19C92] mt-1.5 leading-relaxed">
                        Send these details so I can estimate pricing and turnaround accurately:
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {MOTION_STUDIO.orderChecklist.map((item, i) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#F4F1EA]"
                          >
                            <span className="font-mono text-[#FAD68F] font-semibold">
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
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FAD68F] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0A0A0C] hover:bg-[#F4F1EA] transition-colors"
                    >
                      <span>Start Request on VGen</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </SpotlightCard>
              </FadeUp>
            </div>
          </div>

          {/* FULL TERMS OF SERVICE & PAYMENT SYSTEM (from rayquazamv.carrd.co/#tos) */}
          <FadeUp>
            <div className="rounded-3xl border border-[#F4F1EA]/14 bg-[#0F0C0E] p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#F4F1EA]/10">
                <div>
                  <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF856B] mb-2">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Terms of Service &amp; Payment</span>
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                    How Commissions Work
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#A19C92]">
                  Please read before placing an order
                </span>
              </div>

              {/* 6 ToS Rules Grid */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOTION_STUDIO.tosRules.map((rule, idx) => (
                  <div
                    key={rule.title}
                    className="rounded-2xl border border-[#F4F1EA]/10 bg-[#0A0809]/90 p-5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF856B] mb-1.5">
                      Rule 0{idx + 1}
                    </p>
                    <h4 className="font-display text-base font-semibold text-[#F4F1EA]">
                      {rule.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-[#B6B1A7] leading-relaxed">
                      {rule.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Payment System Highlight Box */}
              <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-400/10 via-[#0C1210] to-[#0A0809] p-5 sm:p-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7">
                    <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-emerald-300 mb-2">
                      <CreditCard className="w-4 h-4" />
                      <span>Payment System</span>
                    </p>
                    <p className="text-sm text-[#E8E4DC] leading-relaxed">
                      {MOTION_STUDIO.paymentSystem.milestone}
                    </p>
                  </div>
                  <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                    {MOTION_STUDIO.paymentSystem.methods.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-[#F4F1EA]/12 bg-[#0A0A0C]/80 px-4 py-2.5 flex items-center justify-between gap-2"
                      >
                        <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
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
