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
  Home,
  Layers,
  MessageSquare,
} from "lucide-react";
import { Magnetic } from "@/components/effects/Magnetic";
import { BrandLogo } from "@/components/BrandLogo";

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

type NavKey =
  | "overview"
  | "portfolios"
  | "experience"
  | "education"
  | "skills"
  | "contact";

export function Navbar() {
  const pathname = usePathname();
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

  // Viewport-relative scroll-spy for desktop floating pill & mobile bottom tab bar
  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      if (!isHomePage) return;

      const threshold = Math.min(260, window.innerHeight * 0.34);
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;

      if (nearBottom) {
        setActiveHomeSection("contact");
        return;
      }

      const sections: { key: NavKey; el: HTMLElement | null }[] = [
        { key: "experience", el: document.getElementById("experience") },
        { key: "education", el: document.getElementById("education") },
        { key: "portfolios", el: document.getElementById("projects") },
        { key: "skills", el: document.getElementById("skills") },
        { key: "contact", el: document.getElementById("contact") },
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
      ? activeHomeSection === "contact"
        ? "skills"
        : activeHomeSection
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
        : "text-[#0A0A0B]"
      : isLightPage
        ? "text-[#5A564E] hover:text-[#121215]"
        : "text-[#A39E95] hover:text-[#F4F1EA]";

  const scrollToTopIfHome = () => {
    if (isHomePage) {
      const lenis = (
        window as unknown as { __lenis?: { scrollTo: (v: number) => void } }
      ).__lenis;
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Mobile Bottom Tab Bar items (min 48px touch targets per R-03)
  const mobileTabs = [
    {
      key: "home",
      href: "/",
      label: "Home",
      icon: Home,
      active: isHomePage && activeHomeSection !== "contact",
      accent: "ember" as const,
      onClick: scrollToTopIfHome,
    },
    {
      key: "it",
      href: "/projects/it",
      label: "Systems",
      icon: Compass,
      active: pathname?.startsWith("/projects/it") ?? false,
      accent: "cyan" as const,
    },
    {
      key: "motion",
      href: "/projects/motion",
      label: "Motion",
      icon: Film,
      active: pathname?.startsWith("/projects/motion") ?? false,
      accent: "ember" as const,
    },
    {
      key: "uiux",
      href: "/projects/uiux",
      label: "UI/UX",
      icon: Layers,
      active: pathname?.startsWith("/projects/uiux") ?? false,
      accent: "dark" as const,
    },
    {
      key: "contact",
      href: "/#contact",
      label: "Contact",
      icon: MessageSquare,
      active: isHomePage && activeHomeSection === "contact",
      accent: "ember" as const,
    },
  ];

  return (
    <>
      {/* Global Top Viewport Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[2px] bg-transparent"
      >
        <motion.div
          style={{ scaleX }}
          className="origin-left h-full w-full bg-[#E85D3F]"
        />
      </div>

      {/* DESKTOP: Detached Frosted Glass Floating Pill Navbar */}
      <header className="hidden md:flex fixed top-4 inset-x-0 z-50 justify-center px-5 pointer-events-none">
        <div
          className={`pointer-events-auto flex items-center gap-1.5 rounded-full px-2.5 py-1.5 transition-colors duration-300 ${
            isLightPage
              ? "glass-nav-light text-[#121215]"
              : "glass-nav-dark text-[#F4F1EA]"
          }`}
        >
          {/* Brand Monogram Pill */}
          <Link
            href="/"
            onClick={scrollToTopIfHome}
            className="group flex items-center gap-2.5 rounded-full pl-1 pr-2.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F]"
            aria-label="Muhammad Afdiansyah, Home"
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-200 ${
                isLightPage
                  ? "border-[#121215]/16 bg-[#F3EFE7] group-hover:border-[#E85D3F]/60"
                  : "border-[#F4F1EA]/16 bg-[#0A0A0B] group-hover:border-[#E85D3F]/70"
              }`}
            >
              <BrandLogo className="w-5 h-5" tone={isLightPage ? "light" : "dark"} />
            </span>
            <span className="hidden xl:inline font-display text-xs font-semibold tracking-tight">
              Afdiansyah
            </span>
          </Link>

          <span
            aria-hidden="true"
            className={`h-4 w-px ${isLightPage ? "bg-[#121215]/12" : "bg-[#F4F1EA]/12"}`}
          />

          {/* Center Floating Nav Pills */}
          <nav aria-label="Primary" className="flex items-center gap-0.5">
            <Link
              href="/"
              onClick={scrollToTopIfHome}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F] ${pillTextClass(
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
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F] ${pillTextClass(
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
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F] ${pillTextClass(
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
                    initial={{ opacity: 0, y: 10, scale: 0.97, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: 8, scale: 0.97, filter: "blur(6px)" }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3.5 w-[360px]"
                  >
                    <div
                      className={`rounded-2xl p-2.5 ${
                        isLightPage
                          ? "glass-dropdown-light text-[#121215]"
                          : "glass-dropdown-dark text-[#F4F1EA]"
                      }`}
                    >
                      <div className="px-3 pt-1.5 pb-2 flex items-center justify-between">
                        <span
                          className={`font-mono text-[11px] ${
                            isLightPage ? "text-[#5A564E]" : "text-[#A39E95]"
                          }`}
                        >
                          Select portfolio
                        </span>
                        <span className="font-mono text-[11px] text-[#E85D3F]">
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
                                className={`group flex items-start gap-3 rounded-xl p-3 transition-colors duration-200 ${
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
                                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-40 transition-transform duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E85D3F]" />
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

            {HOME_SECTIONS.slice(2).map((item) => {
              const active = currentPill === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F] ${pillTextClass(
                    active
                  )}`}
                >
                  {active && renderPillBg()}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <span
            aria-hidden="true"
            className={`h-4 w-px ${isLightPage ? "bg-[#121215]/12" : "bg-[#F4F1EA]/12"}`}
          />

          {/* Magnetic CTA Pill */}
          <Magnetic strength={0.25}>
            <Link
              href="/#contact"
              data-cursor="HELLO"
              className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F] ${
                isLightPage
                  ? "bg-[#121215] text-[#F3EFE7] hover:bg-[#E85D3F] hover:text-[#0A0A0B]"
                  : "bg-[#E85D3F] text-[#0A0A0B] hover:bg-[#F4F1EA]"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Magnetic>
        </div>
      </header>

      {/* MOBILE: Compact Frosted Glass Top Identity Pill */}
      <header className="flex md:hidden fixed top-3 inset-x-3 z-50 items-center justify-between gap-2 pointer-events-none">
        <Link
          href="/"
          onClick={scrollToTopIfHome}
          className={`pointer-events-auto inline-flex items-center gap-2 rounded-full px-2.5 py-1.5 ${
            isLightPage
              ? "glass-nav-light text-[#121215]"
              : "glass-nav-dark text-[#F4F1EA]"
          }`}
          aria-label="Muhammad Afdiansyah, Home"
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full border ${
              isLightPage
                ? "border-[#121215]/16 bg-[#F3EFE7]"
                : "border-[#F4F1EA]/16 bg-[#0A0A0B]"
            }`}
          >
            <BrandLogo className="w-4 h-4" tone={isLightPage ? "light" : "dark"} />
          </span>
          <span className="font-display text-xs font-semibold tracking-tight pr-1">
            Afdiansyah
          </span>
        </Link>

        <Link
          href="/#contact"
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-[#E85D3F] px-3.5 py-2 font-mono text-[11px] font-semibold text-[#0A0A0B] shadow-lg"
        >
          <span>Talk</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </header>

      {/* MOBILE: Fixed Frosted Glass Bottom Tab Bar (Thumb-Friendly >=48px Targets) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-3 inset-x-3 z-50 pb-[env(safe-area-inset-bottom)]"
      >
        <div
          className={`mx-auto max-w-md rounded-2xl p-1.5 grid grid-cols-5 gap-1 ${
            isLightPage ? "glass-nav-light" : "glass-nav-dark"
          }`}
        >
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const activeBg =
              tab.accent === "cyan"
                ? "bg-[#62C5D8] text-[#071014]"
                : tab.accent === "dark" && isLightPage
                  ? "bg-[#121215] text-[#F3EFE7]"
                  : "bg-[#E85D3F] text-[#0A0A0B]";

            const inactiveText = isLightPage
              ? "text-[#5A564E] hover:text-[#121215]"
              : "text-[#A39E95] hover:text-[#F4F1EA]";

            return (
              <Link
                key={tab.key}
                href={tab.href}
                onClick={tab.onClick}
                aria-current={tab.active ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 rounded-xl min-h-[48px] px-1 py-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D3F] ${
                  tab.active ? activeBg : inactiveText
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="font-mono text-[10px] font-medium leading-none tracking-tight">
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
