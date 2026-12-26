"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  ExternalLink,
  Film,
  Play,
  Sparkles,
  Star,
  Tv,
} from "lucide-react";
import {
  COMMISSION_SERVICES,
  MOTION_STUDIO,
  MOTION_VIDEOS,
  type MotionVideoWork,
} from "@/data/motionProjects";
import { PROFILE } from "@/data/profile";
import { FadeUp, MaskedLine } from "@/components/MotionPrimitives";
import { Magnetic } from "@/components/effects/Magnetic";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

const CATEGORIES = [
  "All Works",
  "Hololive Collaboration",
  "Music Video",
  "Chorus / Group MV",
] as const;

export function MotionPortfolioClient() {
  const [featuredVideo, setFeaturedVideo] = useState<MotionVideoWork>(
    MOTION_VIDEOS[0]
  );
  const [activeCategory, setActiveCategory] = useState<string>("All Works");
  const [inlinePlayingIds, setInlinePlayingIds] = useState<Record<string, boolean>>({});
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const filteredVideos =
    activeCategory === "All Works"
      ? MOTION_VIDEOS
      : MOTION_VIDEOS.filter((v) => v.category === activeCategory);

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
      {/* Cinematic Page Hero */}
      <section className="relative border-b border-[#F4F1EA]/10 overflow-hidden pb-16 md:pb-24">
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

            <a
              href="#commissions"
              className="inline-flex items-center gap-2 rounded-full border border-[#E85D3F]/45 bg-[#E85D3F]/12 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E85D3F] hover:bg-[#E85D3F] hover:text-[#0A0A0C] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Commissions Open · RayquazaMV</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E85D3F] mb-4">
                Primary Portfolio · 02 // RayquazaMV Studio
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.04em] leading-[0.96]">
                <MaskedLine>Motion Design &amp;</MaskedLine>
                <MaskedLine delay={0.1}>
                  Video{" "}
                  <span className="font-serif italic font-normal text-[#E85D3F]">
                    Editing
                  </span>
                </MaskedLine>
              </h1>
              <p className="mt-6 max-w-2xl text-base md:text-lg text-[#A19C92] leading-relaxed">
                {MOTION_STUDIO.bio}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              {MOTION_STUDIO.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#F4F1EA]/12 bg-[#0F0E11]/90 p-4"
                >
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#F4F1EA] whitespace-nowrap">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-[#A19C92] mt-1 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* A. FEATURED WIDESCREEN SCREENING STAGE */}
      <section
        id="screening-stage"
        className="relative py-16 md:py-24 border-b border-[#F4F1EA]/10"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#E85D3F] animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E85D3F]">
                  Now Screening · Featured Reel
                </span>
              </div>
              <a
                href={featuredVideo.watchUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A19C92] hover:text-[#F4F1EA] transition-colors"
              >
                <span>Open Original on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Cinema Widescreen Frame */}
            <div className="rounded-3xl border border-[#F4F1EA]/16 bg-[#0C0B0E] overflow-hidden shadow-[0_32px_100px_-30px_rgba(232,93,63,0.28)]">
              {/* Top Cinema Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-[#100E12] border-b border-[#F4F1EA]/10 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A19C92]">
                <span>{featuredVideo.category}</span>
                <span>YOUTUBE EMBED // {featuredVideo.youtubeId}</span>
              </div>

              {/* Responsive 16:9 Live YouTube Embed */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  key={featuredVideo.youtubeId}
                  src={`${featuredVideo.embedUrl}?rel=0&modestbranding=1`}
                  title={featuredVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>

              {/* Screening Caption Bar */}
              <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0D0C10]">
                <div>
                  <p className="font-mono text-xs text-[#E5B869]">
                    {featuredVideo.artist}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA] mt-1">
                    {featuredVideo.title}
                  </h2>
                  <p className="text-sm text-[#A19C92] mt-2 max-w-2xl">
                    {featuredVideo.note}
                  </p>
                </div>

                <a
                  href={featuredVideo.watchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#F4F1EA]/20 px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#F4F1EA] hover:border-[#E85D3F] hover:text-[#E85D3F] transition-colors"
                >
                  <span>Watch on YouTube</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ASYMMETRIC VIDEO PORTFOLIO GALLERY (ALL 9 VERIFIED EMBEDS) */}
      <section className="py-16 md:py-24 border-b border-[#F4F1EA]/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#F4F1EA]/12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E85D3F] mb-3">
                  Selected Reels · 09 Verified Works
                </p>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em]">
                  Music Videos &amp;{" "}
                  <span className="font-serif italic font-normal text-[#E5B869]">
                    Collaborations
                  </span>
                </h2>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                        active
                          ? "bg-[#E85D3F] text-[#0A0A0C] font-medium"
                          : "border border-[#F4F1EA]/15 text-[#A19C92] hover:text-[#F4F1EA]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </FadeUp>

          {/* Asymmetric Editorial Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
            {filteredVideos.map((video, idx) => {
              const isPlayingInline = Boolean(inlinePlayingIds[video.id]);
              const isInStage = featuredVideo.id === video.id;
              // Asymmetric spanning rhythm on desktop: 7/5, 5/7, 6/6...
              const spanClass =
                idx % 4 === 0
                  ? "md:col-span-7"
                  : idx % 4 === 1
                    ? "md:col-span-5"
                    : idx % 4 === 2
                      ? "md:col-span-5"
                      : "md:col-span-7";

              return (
                <FadeUp key={video.id} delay={(idx % 3) * 0.06} className={spanClass}>
                  <SpotlightCard
                    spotlightColor="rgba(232, 93, 63, 0.14)"
                    className={`h-full rounded-2xl border transition-all duration-300 ${
                      isInStage
                        ? "border-[#E85D3F]/60 bg-[#120E0F]"
                        : "border-[#F4F1EA]/12 bg-[#0E0D11] hover:border-[#F4F1EA]/28"
                    }`}
                  >
                  <article className="group h-full flex flex-col justify-between">
                    {/* Video Embed or Interactive Facade */}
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
                          <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-transparent to-[#070709]/35" />

                          {/* Top Left Category Pill */}
                          <span className="absolute top-3 left-3 rounded-full bg-[#0A0A0C]/75 backdrop-blur-md border border-[#F4F1EA]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F4F1EA]">
                            {video.category}
                          </span>

                          {/* Play Inline Button */}
                          <button
                            type="button"
                            onClick={() => handleInlinePlay(video.id)}
                            data-cursor="PLAY"
                            aria-label={`Play ${video.title}`}
                            className="absolute inset-0 flex items-center justify-center focus:outline-none"
                          >
                            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F4F1EA]/50 bg-[#0A0A0C]/65 backdrop-blur-md text-[#F4F1EA] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E85D3F] group-hover:border-[#E85D3F] group-hover:text-[#0A0A0C]">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </span>
                          </button>
                        </>
                      )}
                    </div>

                    {/* Metadata & Actions */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] text-[#E5B869]">
                          {video.artist}
                        </p>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F4F1EA] mt-1 leading-snug">
                          {video.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A19C92] mt-2 leading-relaxed">
                          {video.note}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => handleLoadInStage(video)}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#E85D3F] hover:text-[#F4F1EA] transition-colors"
                        >
                          <Tv className="w-3.5 h-3.5" />
                          <span>{isInStage ? "Playing in Stage" : "Load in Theater"}</span>
                        </button>

                        <a
                          href={video.watchUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A19C92] hover:text-[#F4F1EA] transition-colors"
                        >
                          <span>YouTube</span>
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

      {/* B. FREELANCE COMMISSION STUDIO — RAYQUAZAMV */}
      <section
        id="commissions"
        className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#0C090A] via-[#0A0809] to-[#070709]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[380px] w-[820px] rounded-full bg-[#E85D3F]/14 blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          {/* Studio Identity Header */}
          <FadeUp>
            <div className="rounded-3xl border border-[#E85D3F]/28 bg-[#110D0E]/90 p-7 sm:p-10 lg:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#E85D3F]/15 border border-[#E85D3F]/40 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85D3F]">
                      <Film className="w-3.5 h-3.5" />
                      <span>Independent Creative Studio</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B869]/35 bg-[#E5B869]/10 px-3 py-1 font-mono text-[11px] text-[#E5B869]">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>5.0 Rating · 92 VGen Reviews</span>
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#F4F1EA]">
                    Commission{" "}
                    <span className="font-serif italic font-normal text-[#E85D3F]">
                      {MOTION_STUDIO.brandName}
                    </span>
                  </h2>

                  <p className="mt-4 text-base text-[#B6B1A7] leading-relaxed max-w-2xl">
                    Available for international VTubers, vocalists, musicians, and creative
                    agencies seeking bespoke Music Videos, Lyric Videos, Debut Teasers,
                    and Stream Stingers—crafted in Adobe After Effects, Sony Vegas Pro,
                    and Adobe Photoshop.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {MOTION_STUDIO.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-[#F4F1EA]/14 bg-[#0A0809] px-3 py-1.5 font-mono text-[11px] text-[#D6D2C9]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* THREE COMMISSION CONTACT CHANNELS (VGen Dominant Primary CTA) */}
                <div className="lg:col-span-5 rounded-2xl border border-[#F4F1EA]/12 bg-[#0A0809]/90 p-6 space-y-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A19C92] mb-1">
                    Official Commission Channels
                  </p>

                  {/* 1. VGen — Primary CTA (Strongest Visual Emphasis) */}
                  <Magnetic strength={0.18} className="block w-full">
                    <a
                      href={PROFILE.contacts.vgen.url}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="COMMISSION"
                      className="group w-full flex items-center justify-between rounded-2xl bg-[#E85D3F] px-6 py-4.5 text-[#0A0A0C] shadow-[0_14px_40px_-10px_rgba(232,93,63,0.65)] transition-all duration-300 hover:bg-[#F4F1EA] hover:-translate-y-0.5"
                    >
                      <div>
                        <span className="block font-display text-base sm:text-lg font-bold tracking-tight">
                          Request a Commission
                        </span>
                        <span className="block font-mono text-[10px] uppercase tracking-wider opacity-80">
                          Official Order Submission · VGen
                        </span>
                      </div>
                      <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Magnetic>

                  {/* 2. X / Twitter — Secondary Inquiry Channel */}
                  <a
                    href={PROFILE.contacts.x.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group w-full flex items-center justify-between rounded-2xl border border-[#F4F1EA]/20 bg-[#121013] px-5 py-3.5 text-[#F4F1EA] transition-all duration-300 hover:border-[#F4F1EA]/50"
                  >
                    <div>
                      <span className="block text-sm font-semibold">
                        Contact via X
                      </span>
                      <span className="block font-mono text-[10px] text-[#A19C92]">
                        Direct inquiries &amp; concept discussion · @rayquazamv
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#A19C92] group-hover:text-[#F4F1EA]" />
                  </a>

                  {/* 3. Discord — Copyable Handle + Profile */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyDiscord}
                      data-cursor="COPY"
                      className="flex-1 flex items-center justify-between rounded-2xl border border-[#F4F1EA]/15 bg-[#121013]/70 px-5 py-3.5 text-left transition-all duration-300 hover:border-[#E85D3F]/50"
                    >
                      <div>
                        <span className="block text-sm font-medium text-[#F4F1EA]">
                          Discord ·{" "}
                          <span className="font-mono text-[#E5B869]">
                            {PROFILE.contacts.discord.handle}
                          </span>
                        </span>
                        <span className="block font-mono text-[10px] text-[#A19C92]">
                          Click to copy username
                        </span>
                      </div>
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
            </div>
          </FadeUp>

          {/* Commission Service Tiers */}
          <div className="mt-14">
            <FadeUp>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E85D3F] mb-2">
                    Services &amp; Commission Tiers
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                    What we can produce together
                  </h3>
                </div>
                <p className="text-xs text-[#A19C92] max-w-md">
                  Final quotes scale with video duration, visual complexity, and deadline.
                  Check live availability and pricing tiers directly on VGen.
                </p>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {COMMISSION_SERVICES.map((service, idx) => (
                <FadeUp key={service.id} delay={idx * 0.05}>
                  <SpotlightCard
                    spotlightColor="rgba(232, 93, 63, 0.14)"
                    className="h-full rounded-2xl border border-[#F4F1EA]/12 bg-[#0F0D10] p-6 hover:border-[#E85D3F]/45 transition-colors"
                  >
                  <div className="h-full flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-xs text-[#E85D3F]">
                          {service.index}
                        </span>
                        <span className="rounded-full border border-[#F4F1EA]/12 px-2.5 py-0.5 font-mono text-[10px] text-[#A19C92]">
                          {service.turnaround}
                        </span>
                      </div>
                      <h4 className="font-display text-xl font-semibold text-[#F4F1EA]">
                        {service.name}
                      </h4>
                      <p className="mt-2.5 text-sm text-[#A19C92] leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-4 border-t border-[#F4F1EA]/10">
                      {service.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2 text-xs text-[#D6D2C9]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E85D3F] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  </SpotlightCard>
                </FadeUp>
              ))}

              {/* Order Checklist & Terms Card */}
              <FadeUp delay={0.25}>
                <div className="h-full rounded-2xl border border-[#E5B869]/28 bg-[#12100C] p-6 flex flex-col justify-between gap-5">
                  <div>
                    <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5B869] mb-4">
                      <ClipboardList className="w-4 h-4" />
                      <span>Before You Order</span>
                    </p>
                    <p className="text-xs text-[#A19C92] mb-3">
                      To receive an accurate quote, prepare these four details:
                    </p>
                    <ul className="space-y-2 mb-5">
                      {MOTION_STUDIO.orderChecklist.map((item, i) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs text-[#F4F1EA]"
                        >
                          <span className="font-mono text-[#E5B869]">0{i + 1}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#F4F1EA]/10 space-y-1.5">
                    {MOTION_STUDIO.workflowNotes.slice(0, 3).map((note) => (
                      <p key={note} className="text-[11px] text-[#A19C92] leading-relaxed">
                        · {note}
                      </p>
                    ))}
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
