"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Magnetic } from "@/components/effects/Magnetic";

/**
 * BackToTop — floating magnetic button with a live circular SVG scroll-progress
 * ring. Appears smoothly after scrolling past 380px and adapts to dark/light pages.
 */
export function BackToTop() {
  const pathname = usePathname();
  const isLightPage = pathname?.startsWith("/projects/uiux");
  const [show, setShow] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 380);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const lenisInstance = (
      window as unknown as { __lenis?: { scrollTo: (v: number) => void } }
    ).__lenis;
    if (lenisInstance) {
      lenisInstance.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.85 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-50"
        >
          <Magnetic strength={0.35}>
            <button
              type="button"
              onClick={scrollToTop}
              data-cursor="TOP"
              aria-label="Back to top"
              className={`group relative flex h-13 w-13 items-center justify-center rounded-full backdrop-blur-xl shadow-lg transition-colors duration-300 ${
                isLightPage
                  ? "bg-[#121215]/90 text-[#F3EFE7] hover:bg-[#E85D3F] hover:text-[#0A0A0C]"
                  : "bg-[#121216]/90 text-[#F4F1EA] hover:bg-[#E85D3F] hover:text-[#0A0A0C]"
              }`}
            >
              {/* Circular Scroll Progress Ring */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 52 52"
                aria-hidden="true"
              >
                <circle
                  cx="26"
                  cy="26"
                  r="23"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeWidth="1.75"
                />
                <motion.circle
                  cx="26"
                  cy="26"
                  r="23"
                  fill="none"
                  stroke="#E85D3F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ pathLength: smoothProgress }}
                  className="group-hover:stroke-[#0A0A0C] transition-colors"
                />
              </svg>
              <ArrowUp className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
