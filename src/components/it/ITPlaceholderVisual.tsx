"use client";

import React from "react";
import { Maximize2 } from "lucide-react";
import type { ITPlaceholderSlot, PlaceholderDiagramKind } from "@/data/itProjects";

/**
 * PLACEHOLDER ASSET COMPONENT: SYSTEM ANALYSIS & PM CASE STUDIES
 * Compact clickable thumbnail that opens a full-screen lightbox overlay.
 * To swap with a real screenshot, set `imageSrc` in `src/data/itProjects.ts`.
 */

export function BlueprintSchematic({ kind }: { kind: PlaceholderDiagramKind }) {
  switch (kind) {
    case "design-system-matrix":
      return (
        <svg viewBox="0 0 560 280" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="24" y="24" width="244" height="232" rx="10" stroke="#62C5D8" strokeOpacity="0.45" fill="#62C5D8" fillOpacity="0.05" />
          <text x="40" y="48" fill="#7CE0F3" fontSize="10" fontFamily="monospace">WEB UI · 130+ VARIANTS</text>
          <rect x="40" y="64" width="96" height="32" rx="6" stroke="#F4F1EA" strokeOpacity="0.28" fill="#F4F1EA" fillOpacity="0.04" />
          <rect x="148" y="64" width="104" height="32" rx="6" stroke="#E85D3F" strokeOpacity="0.55" fill="#E85D3F" fillOpacity="0.12" />
          <rect x="40" y="108" width="212" height="58" rx="6" stroke="#F4F1EA" strokeOpacity="0.2" strokeDasharray="4 4" />
          <line x1="56" y1="128" x2="176" y2="128" stroke="#F4F1EA" strokeOpacity="0.35" strokeWidth="2" />
          <line x1="56" y1="146" x2="220" y2="146" stroke="#62C5D8" strokeOpacity="0.45" strokeWidth="2" />
          <rect x="40" y="180" width="64" height="56" rx="6" stroke="#F4F1EA" strokeOpacity="0.2" />
          <rect x="114" y="180" width="64" height="56" rx="6" stroke="#F4F1EA" strokeOpacity="0.2" />
          <rect x="188" y="180" width="64" height="56" rx="6" stroke="#62C5D8" strokeOpacity="0.45" />

          <rect x="292" y="24" width="244" height="232" rx="10" stroke="#F4F1EA" strokeOpacity="0.25" fill="#F4F1EA" fillOpacity="0.02" />
          <text x="308" y="48" fill="#A19C92" fontSize="10" fontFamily="monospace">ANDROID UI · 70 VARIANTS</text>
          <rect x="364" y="68" width="100" height="172" rx="14" stroke="#62C5D8" strokeOpacity="0.55" fill="#090D11" />
          <rect x="378" y="88" width="72" height="22" rx="4" fill="#62C5D8" fillOpacity="0.18" />
          <rect x="378" y="120" width="72" height="44" rx="6" stroke="#F4F1EA" strokeOpacity="0.24" />
          <rect x="378" y="174" width="72" height="20" rx="4" fill="#E85D3F" fillOpacity="0.24" />
          <rect x="378" y="204" width="44" height="16" rx="4" fill="#F4F1EA" fillOpacity="0.12" />
        </svg>
      );

    case "erp-overview":
    case "ticket-dashboard":
    case "lhk-workflow":
      return (
        <svg viewBox="0 0 560 280" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="24" y="20" width="512" height="240" rx="12" stroke="#62C5D8" strokeOpacity="0.4" fill="#090D11" />
          <line x1="24" y1="52" x2="536" y2="52" stroke="#F4F1EA" strokeOpacity="0.12" />
          <circle cx="44" cy="36" r="4" fill="#E85D3F" fillOpacity="0.7" />
          <circle cx="58" cy="36" r="4" fill="#E5B869" fillOpacity="0.55" />
          <circle cx="72" cy="36" r="4" fill="#62C5D8" fillOpacity="0.55" />
          <rect x="430" y="29" width="88" height="14" rx="4" fill="#F4F1EA" fillOpacity="0.08" />
          <line x1="126" y1="52" x2="126" y2="260" stroke="#F4F1EA" strokeOpacity="0.1" />
          <rect x="40" y="70" width="70" height="12" rx="3" fill="#62C5D8" fillOpacity="0.3" />
          <rect x="40" y="94" width="58" height="10" rx="3" fill="#F4F1EA" fillOpacity="0.12" />
          <rect x="40" y="114" width="64" height="10" rx="3" fill="#F4F1EA" fillOpacity="0.12" />
          <rect x="40" y="134" width="52" height="10" rx="3" fill="#F4F1EA" fillOpacity="0.12" />
          <rect x="146" y="70" width="116" height="54" rx="8" stroke="#62C5D8" strokeOpacity="0.4" fill="#62C5D8" fillOpacity="0.08" />
          <rect x="274" y="70" width="116" height="54" rx="8" stroke="#F4F1EA" strokeOpacity="0.18" />
          <rect x="402" y="70" width="116" height="54" rx="8" stroke="#E85D3F" strokeOpacity="0.4" fill="#E85D3F" fillOpacity="0.08" />
          <rect x="146" y="140" width="372" height="102" rx="8" stroke="#F4F1EA" strokeOpacity="0.15" strokeDasharray="4 4" />
          <line x1="164" y1="168" x2="498" y2="168" stroke="#F4F1EA" strokeOpacity="0.14" />
          <line x1="164" y1="194" x2="498" y2="194" stroke="#F4F1EA" strokeOpacity="0.1" />
          <line x1="164" y1="220" x2="498" y2="220" stroke="#F4F1EA" strokeOpacity="0.1" />
          <rect x="164" y="152" width="90" height="8" rx="2" fill="#62C5D8" fillOpacity="0.45" />
          <rect x="164" y="178" width="140" height="8" rx="2" fill="#F4F1EA" fillOpacity="0.2" />
          <rect x="164" y="204" width="110" height="8" rx="2" fill="#F4F1EA" fillOpacity="0.2" />
        </svg>
      );

    case "mobile-screens":
      return (
        <svg viewBox="0 0 560 280" fill="none" className="w-full h-full" aria-hidden="true">
          {[80, 224, 368].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y="26"
                width="112"
                height="228"
                rx="18"
                stroke={idx === 1 ? "#62C5D8" : "#F4F1EA"}
                strokeOpacity={idx === 1 ? 0.65 : 0.25}
                fill="#090D11"
              />
              <rect x={x + 36} y="36" width="40" height="5" rx="2.5" fill="#F4F1EA" fillOpacity="0.2" />
              <rect x={x + 14} y="56" width="84" height="36" rx="6" fill={idx === 1 ? "#62C5D8" : "#F4F1EA"} fillOpacity={idx === 1 ? 0.16 : 0.08} />
              <rect x={x + 14} y="104" width="84" height="54" rx="6" stroke="#F4F1EA" strokeOpacity="0.18" />
              <rect x={x + 14} y="170" width="84" height="24" rx="5" fill="#E85D3F" fillOpacity={idx === 0 ? 0.24 : 0.1} />
              <text x={x + 16} y="238" fill="#A19C92" fontSize="9" fontFamily="monospace">
                {idx === 0 ? "01 LOGIN" : idx === 1 ? "02 HOME" : "03 PROFILE"}
              </text>
            </g>
          ))}
        </svg>
      );

    case "ai-pipeline":
    case "approval-pdf-flow":
    case "device-session-flow":
    case "erd-workflow":
    case "auth-notifications":
      return (
        <svg viewBox="0 0 560 280" fill="none" className="w-full h-full" aria-hidden="true">
          <path d="M138 140 H198 M352 140 H412 M275 84 V108 M275 172 V198" stroke="#62C5D8" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="5 4" />
          <rect x="28" y="108" width="110" height="64" rx="10" stroke="#F4F1EA" strokeOpacity="0.3" fill="#F4F1EA" fillOpacity="0.04" />
          <text x="44" y="136" fill="#A19C92" fontSize="9" fontFamily="monospace">INPUT</text>
          <text x="44" y="154" fill="#F4F1EA" fontSize="11" fontWeight="600">Spec / Trigger</text>

          <rect x="198" y="108" width="154" height="64" rx="10" stroke="#62C5D8" strokeOpacity="0.65" fill="#62C5D8" fillOpacity="0.09" />
          <text x="216" y="136" fill="#7CE0F3" fontSize="9" fontFamily="monospace">ENGINE // LOGIC</text>
          <text x="216" y="154" fill="#F4F1EA" fontSize="11" fontWeight="600">System Workflow</text>

          <rect x="412" y="108" width="120" height="64" rx="10" stroke="#E85D3F" strokeOpacity="0.6" fill="#E85D3F" fillOpacity="0.1" />
          <text x="428" y="136" fill="#FF856B" fontSize="9" fontFamily="monospace">OUTPUT</text>
          <text x="428" y="154" fill="#F4F1EA" fontSize="11" fontWeight="600">Verified Build</text>

          <rect x="198" y="28" width="154" height="52" rx="8" stroke="#F4F1EA" strokeOpacity="0.18" strokeDasharray="4 4" />
          <text x="220" y="58" fill="#A19C92" fontSize="10" fontFamily="monospace">ACCESS &amp; RULES</text>

          <rect x="198" y="200" width="154" height="52" rx="8" stroke="#F4F1EA" strokeOpacity="0.18" strokeDasharray="4 4" />
          <text x="224" y="230" fill="#A19C92" fontSize="10" fontFamily="monospace">QA / AUDIT LOG</text>
        </svg>
      );

    case "kaizen-sitemap":
    case "mobile-modules":
    case "screen-inventory":
      return (
        <svg viewBox="0 0 560 280" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="190" y="24" width="180" height="44" rx="8" stroke="#62C5D8" strokeOpacity="0.65" fill="#62C5D8" fillOpacity="0.1" />
          <text x="226" y="50" fill="#F4F1EA" fontSize="11" fontFamily="monospace">ARCHITECTURE ROOT</text>
          <path d="M280 68 V100 M92 100 H468 M92 100 V126 M218 100 V126 M342 100 V126 M468 100 V126" stroke="#62C5D8" strokeOpacity="0.4" strokeWidth="1.25" />
          {[36, 162, 286, 412].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="126" width="112" height="54" rx="8" stroke="#F4F1EA" strokeOpacity="0.25" fill="#090D11" />
              <text x={x + 14} y="148" fill="#7CE0F3" fontSize="9" fontFamily="monospace">MOD 0{idx + 1}</text>
              <line x1={x + 14} y1="162" x2={x + 92} y2="162" stroke="#F4F1EA" strokeOpacity="0.22" strokeWidth="2" />
              <rect x={x + 10} y="196" width="92" height="48" rx="6" stroke="#F4F1EA" strokeOpacity="0.14" strokeDasharray="3 3" />
            </g>
          ))}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 560 280" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="32" y="28" width="236" height="224" rx="10" stroke="#62C5D8" strokeOpacity="0.4" fill="#090D11" />
          <rect x="52" y="50" width="120" height="14" rx="3" fill="#62C5D8" fillOpacity="0.3" />
          <rect x="52" y="78" width="196" height="8" rx="2" fill="#F4F1EA" fillOpacity="0.18" />
          <rect x="52" y="96" width="170" height="8" rx="2" fill="#F4F1EA" fillOpacity="0.12" />
          <rect x="52" y="122" width="196" height="108" rx="8" stroke="#F4F1EA" strokeOpacity="0.18" strokeDasharray="4 4" />

          <rect x="292" y="28" width="236" height="104" rx="10" stroke="#E85D3F" strokeOpacity="0.42" fill="#E85D3F" fillOpacity="0.06" />
          <text x="312" y="58" fill="#FF856B" fontSize="10" fontFamily="monospace">DELIVERABLE SPEC</text>
          <rect x="312" y="74" width="176" height="10" rx="3" fill="#F4F1EA" fillOpacity="0.2" />
          <rect x="312" y="94" width="136" height="10" rx="3" fill="#F4F1EA" fillOpacity="0.12" />

          <rect x="292" y="148" width="236" height="104" rx="10" stroke="#F4F1EA" strokeOpacity="0.2" fill="#F4F1EA" fillOpacity="0.03" />
          <text x="312" y="178" fill="#A19C92" fontSize="10" fontFamily="monospace">VALIDATION // UAT</text>
          <rect x="312" y="194" width="196" height="10" rx="3" fill="#62C5D8" fillOpacity="0.24" />
          <rect x="312" y="214" width="144" height="10" rx="3" fill="#F4F1EA" fillOpacity="0.14" />
        </svg>
      );
  }
}

interface ITPlaceholderThumbProps {
  placeholder: ITPlaceholderSlot;
  projectIndex: string;
  onOpen: () => void;
}

export function ITPlaceholderThumb({
  placeholder,
  projectIndex,
  onOpen,
}: ITPlaceholderThumbProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      data-placeholder-asset={!placeholder.imageSrc ? "true" : "false"}
      data-cursor="PREVIEW"
      className="group text-left rounded-xl border border-[#62C5D8]/20 bg-[#0A0E13] overflow-hidden flex flex-col transition-[transform,border-color] duration-200 hover:border-[#62C5D8]/65 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62C5D8]"
    >
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-[#F4F1EA]/8 bg-[#080B0F] font-mono text-[10px]">
        <span className="text-[#62C5D8] truncate tabular-nums">
          {projectIndex} · {placeholder.slot}
        </span>
        <Maximize2 className="w-3 h-3 text-[#6E6A63] group-hover:text-[#62C5D8] transition-colors shrink-0" />
      </div>

      <div className="relative aspect-[16/10] w-full bg-tech-grid overflow-hidden">
        {placeholder.imageSrc ? (
          <img
            src={placeholder.imageSrc}
            alt={placeholder.label}
            width={640}
            height={400}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 p-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <BlueprintSchematic kind={placeholder.diagramKind} />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-[#070A0E]/0 group-hover:bg-[#070A0E]/20 transition-colors flex items-end justify-end p-2">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded-md bg-[#0A0A0B]/92 border border-[#62C5D8]/35 px-2 py-0.5 font-mono text-[10px] text-[#62C5D8]">
            Click to enlarge
          </span>
        </div>
      </div>

      <div className="px-3 py-2 border-t border-[#F4F1EA]/8 bg-[#0B0F15] w-full">
        <p className="text-[11px] font-medium text-[#F4F1EA] truncate">
          {placeholder.label}
        </p>
      </div>
    </button>
  );
}
