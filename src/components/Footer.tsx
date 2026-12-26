"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const pathname = usePathname();
  const isLightPage = pathname?.startsWith("/projects/uiux");

  return (
    <footer
      className={`border-t transition-colors ${
        isLightPage
          ? "bg-[#ECE7DD] border-[#121215]/12 text-[#121215]"
          : "bg-[#070709] border-[#F4F1EA]/10 text-[#F4F1EA]"
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-current/10">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E85D3F] mb-3">
              Personal Digital Monograph
            </p>
            <p className="font-display text-2xl font-semibold tracking-tight">
              {PROFILE.name}
            </p>
            <p
              className={`mt-2 text-sm max-w-sm leading-relaxed ${
                isLightPage ? "text-[#5A564E]" : "text-[#A19C92]"
              }`}
            >
              System Analysis &amp; Project Management, Motion Design &amp; Video Editing
              (RayquazaMV), and UI/UX Design — Yogyakarta, Indonesia.
            </p>
          </div>

          <div className="md:col-span-3">
            <p
              className={`font-mono text-[11px] uppercase tracking-[0.2em] mb-4 ${
                isLightPage ? "text-[#5A564E]" : "text-[#A19C92]"
              }`}
            >
              Portfolios
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#E85D3F] transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/it"
                  className="hover:text-[#E85D3F] transition-colors"
                >
                  System Analysis &amp; Project Management
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/motion"
                  className="hover:text-[#E85D3F] transition-colors"
                >
                  Motion Design &amp; Video Editing
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/uiux"
                  className="hover:text-[#E85D3F] transition-colors"
                >
                  UI/UX Design
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p
              className={`font-mono text-[11px] uppercase tracking-[0.2em] mb-4 ${
                isLightPage ? "text-[#5A564E]" : "text-[#A19C92]"
              }`}
            >
              Channels
            </p>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {[
                PROFILE.contacts.linkedin,
                PROFILE.contacts.whatsapp,
                PROFILE.contacts.instagram,
                PROFILE.contacts.vgen,
                PROFILE.contacts.x,
                PROFILE.contacts.behance,
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#E85D3F] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] tracking-wider uppercase ${
            isLightPage ? "text-[#5A564E]" : "text-[#69655E]"
          }`}
        >
          <span>© {new Date().getFullYear()} Muhammad Afdiansyah</span>
          <span>Systems · Motion · Interface</span>
        </div>
      </div>
    </footer>
  );
}
