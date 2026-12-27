import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { BackToTop } from "@/components/effects/BackToTop";
import { PageTransition } from "@/components/effects/PageTransition";

export const metadata: Metadata = {
  title: {
    default: "Muhammad Afdiansyah | System Analysis, Project Management & Motion Design",
    template: "%s | Muhammad Afdiansyah",
  },
  description:
    "Personal portfolio of Muhammad Afdiansyah: IT System Analyst & Project Manager, Motion Designer & Video Editor (RayquazaMV), and UI/UX Designer based in Yogyakarta, Indonesia.",
  keywords: [
    "Muhammad Afdiansyah",
    "System Analyst",
    "IT Project Manager",
    "Motion Designer",
    "Video Editor",
    "RayquazaMV",
    "UI/UX Designer",
    "Yogyakarta",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Syne:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#E85D3F] selection:text-[#0A0A0C]">
        <SmoothScroll />
        <CustomCursor />
        <div className="film-grain" aria-hidden="true" />
        <Navbar />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
