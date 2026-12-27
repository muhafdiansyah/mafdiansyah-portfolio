import React from "react";

interface BrandLogoProps {
  className?: string;
  tone?: "dark" | "light";
}

/**
 * Custom MA interlocking monogram vectorized from the owner's brand mark,
 * harmonized with DESIGN.md tokens:
 * - Ember (#E85D3F) & warm bevel (#FF785A) for the M
 * - Warm Ivory (#F4F1EA) on dark surfaces / Charcoal (#121215) on light surfaces for the A
 * - Technical Cyan (#62C5D8) for the right chromatic edge
 */
export function BrandLogo({ className = "w-7 h-7", tone = "dark" }: BrandLogoProps) {
  const mainInk = tone === "light" ? "#121215" : "#F4F1EA";
  const ember = "#E85D3F";
  const emberHighlight = "#FF785A";
  const cyan = "#62C5D8";

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* M right pillar behind A */}
      <path d="M61 44V84H49.2V75.5L61 48.5V44Z" fill={ember} />

      {/* M main body (left pillar + V + top-right diagonal cut) */}
      <path
        d="M7 18H21L34.5 43L48 18H61.5L49.2 41.5V33.5L34.5 64.5L16.5 31.5V66L7 84V18Z"
        fill={ember}
      />

      {/* M left pillar lower-right cut highlight */}
      <path d="M16.5 37L19.5 41.5V84H7L16.5 66V37Z" fill={mainInk} />

      {/* M inner-right V bevel */}
      <path d="M34.5 64.5L51.5 29.5V37L37.2 64.5H34.5Z" fill={emberHighlight} />

      {/* A outer-left ember bevel */}
      <path d="M62.4 24.5L40.4 64.5H43.4L63.8 27.2L62.4 24.5Z" fill={emberHighlight} />

      {/* A inner-left triangle ember accent */}
      <path d="M64.2 39.5L54.6 58.5H57.3L65.4 42.3L64.2 39.5Z" fill={emberHighlight} />

      {/* A outer-right cyan chromatic rim */}
      <path d="M65.8 18H68.4L94.5 84H91.8L65.8 18Z" fill={cyan} />

      {/* A foreground letterform with triangular cutout */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M65.8 18L30.8 84H44.2L50.2 70H74.2L79.8 84H92.2L65.8 18ZM64.2 39.5L54.6 58.5H71.8L64.2 39.5Z"
        fill={mainInk}
      />
    </svg>
  );
}
