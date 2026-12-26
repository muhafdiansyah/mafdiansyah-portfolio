"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Compass,
  Film,
  Layers,
  Menu,
  X,
} from "lucide-react";
import { Magnetic } from "@/components/effects/Magnetic";

const PORTFOLIO_ITEMS = [
  {
    href: "/projects/it",
    title: "System Analysis & Project Management",
    subtitle: "Enterprise case studies · QUICK Traktor",
    tier: "primary" as const,
    icon: Compass,
    accent: "text-[#62C5D8] border-[#62C5D8]/35 bg-[#62C5D8]/12",
  },
  {
    href: "/projects/motion",
    title: "Motion Design & Video Editing",
    subtitle: "RayquazaMV · reels, pricing & commissions",
    tier: "primary" as const,
    icon: Film,
    accent: "text-[#E85D3F] border-[#E85D3F]/35 bg-[#E85D3F]/12",
  },
  {
    href: "/projects/uiux",
    title: "UI/UX Design Archive",
    subtitle: "Published Behance UI projects",
    tier: "supporting" as const,
    icon: Layers,
    accent: "text-[#A19C92] border-[#F4F1EA]/18 bg-[#F4F1EA]/6",
  },
];

const HOME_SECTIONS = [
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "education", href: "/#education", label: "Education" },
  { id: "skills", href: "/#skills", label: "Skills" },
] as const;

type NavKey = "overview" | "portfolios" | "experience" | "education" | "skills";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState<NavKey>("overview");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isHomePage = pathname === "/";
  const isLightPage = pathname?.startsWith("/projects/uiux");
  const isProjectsRoute = pathname?.startsWith("/projects/");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  // Scroll-spy for active navigation pill on the homepage (viewport-relative)
  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      setScrolled(window.scrollY > 24);
      if (!isHomePage) return;

      const threshold = Math.min(260, window.innerHeight * 0.32);
      const sections: { key: NavKey; el: HTMLElement | null }[] = [
        { key: "experience", el: document.getElementById("experience") },
        { key: "education", el: document.getElementById("education") },
        { key: "portfolios", el: document.getElementById("projects") },
        { key: "skills", el: document.getElementById("skills") },
        { key: "skills", el: document.getElementById("contact") },
      ];

      let current: NavKey = "overview";
      for (const s of sections) {
        if (s.el && s.el.getBoundingClientRect().top <= threshold) {
          current = s.key;
        }
      }
      setActiveHomeSection(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHomePage]);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const currentPill: NavKey = isProjectsRoute
    ? "portfolios"
    : isHomePage
      ? activeHomeSection
      : "overview";

  const isRouteActive = (href: string) => pathname?.startsWith(href);

  const renderPillBg = () => (
    <motion.span
      layoutId="activeNavPill"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      className={`absolute inset-0 rounded-full ${
        isLightPage ? "bg-[#121215]" : "bg-[#F4F1EA]"
      }`}
    />
  );

  const pillTextClass = (active: boolean) =>
    active
      ? isLightPage
        ? "text-[#F3EFE7]"
        : "text-[#0A0A0C]"
      : isLightPage
        ? "text-[#5A564E] hover:text-[#121215]"
        : "text-[#A19C92] hover:text-[#F4F1EA]";

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? isLightPage
              ? "bg-[#F3EFE7]/92 backdrop-blur-xl border-b border-[#121215]/10 shadow-[0_8px_32px_rgba(18,18,21,0.06)]"
              : "bg-[#0A0A0C]/88 backdrop-blur-xl border-b border-[#F4F1EA]/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 h-18 flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Muhammad Afdiansyah — Home"
          >
            <span
              className={`relative flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs font-medium tracking-tight transition-all duration-300 group-hover:scale-105 ${
                isLightPage
                  ? "border-[#121215]/25 text-[#121215] group-hover:bg-[#121215] group-hover:text-[#F3EFE7]"
                  : "border-[#F4F1EA]/25 text-[#F4F1EA] group-hover:bg-[#E85D3F] group-hover:border-[#E85D3F] group-hover:text-[#0A0A0C]"
              }`}
            >
              MA
            </span>
            <div className="hidden sm:flex flex-col leading-none">
              <span
                className={`font-display text-sm font-semibold tracking-tight ${
                  isLightPage ? "text-[#121215]" : "text-[#F4F1EA]"
                }`}
              >
                Muhammad Afdiansyah
              </span>
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.18em] mt-1 ${
                  isLightPage ? "text-[#5A564E]" : "text-[#A19C92]"
                }`}
              >
                Yogyakarta · ID
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Live Scroll-Spy & Portfolios Dropdown */}
          <nav
            aria-label="Primary"
            className={`hidden md:flex items-center gap-1 rounded-full border p-1 ${
              isLightPage
                ? "border-[#121215]/12 bg-[#FAF8F3]/85"
                : "border-[#F4F1EA]/12 bg-[#111115]/80"
            } backdrop-blur-md`}
          >
            <Link
              href="/"
              onClick={() => {
                if (isHomePage) {
                  const lenis = (
                    window as unknown as { __lenis?: { scrollTo: (v: number) => void } }
                  ).__lenis;
                  if (lenis) lenis.scrollTo(0);
                  else window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-300 ${pillTextClass(
                currentPill === "overview"
              )}`}
            >
              {currentPill === "overview" && renderPillBg()}
              <span className="relative z-10">Overview</span>
            </Link>

            {HOME_SECTIONS.slice(0, 2).map((item) => {
              const active = currentPill === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-300 ${pillTextClass(
                    active
                  )}`}
                >
                  {active && renderPillBg()}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}

            {/* Portfolios Dropdown Trigger */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                className={`relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-300 ${pillTextClass(
                  currentPill === "portfolios"
                )}`}
              >
                {currentPill === "portfolios" && renderPillBg()}
                <span className="relative z-10">Portfolios</span>
                <ChevronDown
                  className={`relative z-10 w-3.5 h-3.5 transition-transform duration-300 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[360px]"
                  >
                    <div
                      className={`rounded-2xl border p-2.5 shadow-2xl backdrop-blur-2xl ${
                        isLightPage
                          ? "border-[#121215]/14 bg-[#FAF8F3]/98 text-[#121215]"
                          : "border-[#F4F1EA]/15 bg-[#101014]/98 text-[#F4F1EA]"
                      }`}
                    >
                      <div className="px-3 pt-1.5 pb-2 flex items-center justify-between">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                            isLightPage ? "text-[#5A564E]" : "text-[#A19C92]"
                          }`}
                        >
                          Select Portfolio
                        </span>
                        <span className="font-mono text-[10px] text-[#E85D3F]">
                          2 Main · 1 Supporting
                        </span>
                      </div>

                      <div className="space-y-1">
                        {PORTFOLIO_ITEMS.map((item) => {
                          const Icon = item.icon;
                          const active = isRouteActive(item.href);
                          const isSupporting = item.tier === "supporting";

                          return (
                            <React.Fragment key={item.href}>
                              {isSupporting && (
                                <div
                                  className={`my-2 border-t ${
                                    isLightPage
                                      ? "border-[#121215]/10"
                                      : "border-[#F4F1EA]/10"
                                  }`}
                                />
                              )}
                              <Link
                                href={item.href}
                                role="menuitem"
                                className={`group flex items-start gap-3 rounded-xl p-3 transition-all duration-200 ${
                                  active
                                    ? isLightPage
                                      ? "bg-[#121215]/8"
                                      : "bg-[#F4F1EA]/10"
                                    : isLightPage
                                      ? "hover:bg-[#121215]/5"
                                      : "hover:bg-[#F4F1EA]/6"
                                }`}
                              >
                                <span
                                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                                    isSupporting && isLightPage
                                      ? "text-[#5A564E] border-[#121215]/15 bg-[#121215]/5"
                                      : item.accent
                                  }`}
                                >
                                  <Icon className="w-4 h-4" />
                                </span>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2">
                                    <span
                                      className={`text-xs font-semibold leading-snug ${
                                        isSupporting ? "opacity-85" : ""
                                      }`}
                                    >
                                      {item.title}
                                    </span>
                                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-40 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E85D3F]" />
                                  </div>
                                  <p
                                    className={`text-[11px] mt-0.5 leading-snug ${
                                      isLightPage
                                        ? "text-[#5A564E]"
                                        : "text-[#A19C92]"
                                    }`}
                                  >
                                    {item.subtitle}
                                  </p>
                                </div>
                              </Link>
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Skills anchor */}
            {HOME_SECTIONS.slice(2).map((item) => {
              const active = currentPill === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-300 ${pillTextClass(
                    active
                  )}`}
                >
                  {active && renderPillBg()}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Magnetic CTA & Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <Magnetic strength={0.28} className="hidden sm:inline-block">
              <Link
                href="/#contact"
                data-cursor="HELLO"
                className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-300 ${
                  isLightPage
                    ? "bg-[#121215] text-[#F3EFE7] hover:bg-[#E85D3F] hover:text-[#0A0A0C]"
                    : "border border-[#F4F1EA]/22 text-[#F4F1EA] hover:border-[#E85D3F] hover:bg-[#E85D3F] hover:text-[#0A0A0C]"
                }`}
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                isLightPage
                  ? "border-[#121215]/20 text-[#121215]"
                  : "border-[#F4F1EA]/20 text-[#F4F1EA]"
              }`}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Live Scroll Reading Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="origin-left h-[2px] w-full bg-gradient-to-r from-[#62C5D8] via-[#E85D3F] to-[#E5B869]"
        />
      </header>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0A0A0C]/98 backdrop-blur-2xl pt-24 px-6 pb-10 flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <nav className="flex flex-col divide-y divide-[#F4F1EA]/10">
              {[
                { href: "/", label: "Overview" },
                { href: "/projects/it", label: "System Analysis & Project Management" },
                { href: "/projects/motion", label: "Motion Design & Video Editing" },
                { href: "/projects/uiux", label: "UI/UX Design" },
              ].map((item, idx) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="py-5 flex items-baseline justify-between group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#E85D3F]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-xl font-semibold tracking-tight ${
                          active ? "text-[#E85D3F]" : "text-[#F4F1EA]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#A19C92] shrink-0" />
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-[#F4F1EA]/12 pt-6 flex flex-col gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19C92]">
                Direct Channels
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <a
                  href="https://wa.me/6281277701712"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#F4F1EA] underline underline-offset-4 decoration-[#E85D3F]"
                >
                  WhatsApp
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-afdiansyah-841798196/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#F4F1EA] underline underline-offset-4 decoration-[#F4F1EA]/30"
                >
                  LinkedIn
                </a>
                <a
                  href="https://vgen.co/rayquazamv"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#F4F1EA] underline underline-offset-4 decoration-[#F4F1EA]/30"
                >
                  VGen
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
