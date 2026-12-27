"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BrandLogo } from "@/components/BrandLogo";
import {
  BehanceIcon,
  InstagramIcon,
  LinkedInIcon,
  VGenIcon,
  WhatsAppIcon,
  XTwitterIcon,
} from "@/components/BrandIcons";

export function Footer() {
  const pathname = usePathname();
  const isLightPage = pathname?.startsWith("/projects/uiux");

  const channels = [
    { ...PROFILE.contacts.linkedin, Icon: LinkedInIcon },
    { ...PROFILE.contacts.whatsapp, Icon: WhatsAppIcon },
    { ...PROFILE.contacts.instagram, Icon: InstagramIcon },
    { ...PROFILE.contacts.vgen, Icon: VGenIcon },
    { ...PROFILE.contacts.x, Icon: XTwitterIcon },
    { ...PROFILE.contacts.behance, Icon: BehanceIcon },
  ];

  return (
    <footer
      className={`border-t transition-colors ${
        isLightPage
          ? "bg-[#ECE7DD] border-[#121215]/12 text-[#121215]"
          : "bg-[#0A0A0B] border-[#F4F1EA]/[0.07] text-[#F4F1EA]"
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-12 pb-28 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-current/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                  isLightPage
                    ? "border-[#121215]/14 bg-[#FAF8F3]"
                    : "border-[#F4F1EA]/14 bg-[#111114]"
                }`}
              >
                <BrandLogo className="w-6 h-6" tone={isLightPage ? "light" : "dark"} />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E85D3F]">
                  Personal Portfolio
                </p>
                <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight leading-tight">
                  {PROFILE.name}
                </p>
              </div>
            </div>
            <p
              className={`mt-2 text-sm max-w-sm leading-relaxed ${
                isLightPage ? "text-[#5A564E]" : "text-[#A39E95]"
              }`}
            >
              System Analysis &amp; Project Management, Motion Design &amp; Video Editing
              (RayquazaMV), and UI/UX Design in Yogyakarta, Indonesia.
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
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
              {channels.map(({ label, url, Icon }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#E85D3F] transition-colors"
                >
                  <Icon className="w-4 h-4 opacity-75 shrink-0" />
                  <span>{label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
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
          <span>Systems · Motion · UI/UX</span>
        </div>
      </div>
    </footer>
  );
}
